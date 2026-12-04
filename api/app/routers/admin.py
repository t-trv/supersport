from io import BytesIO
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, UploadFile
from fastapi.responses import StreamingResponse
from openpyxl import Workbook
from sqlalchemy import func, select, update
from sqlalchemy.orm import Session, joinedload, selectinload

from app.db import get_db
from app.deps import admin_only, current_user
from app.models import Category, User, Order, OrderItem, Post, Product, Promotion, Review, Subscriber
from app.storage import sniff_image, upload_bytes
from app.schemas import AdminUserOut, CategoryAdminOut, CategoryIn, RoleIn, OrderOut, PostIn, PostOut, ProductDetailOut, ProductIn, PromotionIn, PromotionOut

router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[Depends(admin_only)])


def get_or_404(db: Session, model, id: int):
    obj = db.get(model, id)
    if not obj:
        raise HTTPException(404, "Không tìm thấy")
    return obj


# ---- upload ảnh (MinIO)
MAX_IMAGE_BYTES = 5 * 1024 * 1024


@router.post("/upload")
def upload_image(file: UploadFile, folder: str = "products"):
    if folder not in ("products", "posts"):
        raise HTTPException(400, "folder phải là products hoặc posts")
    data = file.file.read(MAX_IMAGE_BYTES + 1)
    if len(data) > MAX_IMAGE_BYTES:
        raise HTTPException(413, "Ảnh tối đa 5MB")
    kind = sniff_image(data)
    if not kind:
        raise HTTPException(400, "Chỉ nhận ảnh JPG, PNG hoặc WebP")
    content_type, ext = kind
    return {"url": upload_bytes(data, f"{folder}/{uuid4().hex}{ext}", content_type)}


# ---- products
@router.get("/products", response_model=list[ProductDetailOut])
def list_products(db: Session = Depends(get_db)):
    stmt = select(Product).options(joinedload(Product.category), joinedload(Product.promotion)).order_by(Product.id.desc())
    return db.scalars(stmt).all()


@router.post("/products", response_model=ProductDetailOut, status_code=201)
def create_product(data: ProductIn, db: Session = Depends(get_db)):
    p = Product(**data.model_dump())
    db.add(p)
    db.commit()
    return p


@router.put("/products/{id}", response_model=ProductDetailOut)
def update_product(id: int, data: ProductIn, db: Session = Depends(get_db)):
    p = get_or_404(db, Product, id)
    for k, v in data.model_dump().items():
        setattr(p, k, v)
    db.commit()
    return p


@router.delete("/products/{id}", status_code=204)
def delete_product(id: int, db: Session = Depends(get_db)):
    get_or_404(db, Product, id).is_active = False  # ẩn thay vì xoá để giữ lịch sử đơn
    db.commit()


# ---- reviews (kiểm duyệt)
@router.delete("/reviews/{id}", status_code=204)
def delete_review(id: int, db: Session = Depends(get_db)):
    db.delete(get_or_404(db, Review, id))
    db.commit()


# ---- promotions
@router.get("/promotions", response_model=list[PromotionOut])
def list_promotions(db: Session = Depends(get_db)):
    return db.scalars(select(Promotion).order_by(Promotion.id.desc())).all()


@router.post("/promotions", response_model=PromotionOut, status_code=201)
def create_promotion(data: PromotionIn, db: Session = Depends(get_db)):
    p = Promotion(**data.model_dump())
    db.add(p)
    db.commit()
    return p


@router.put("/promotions/{id}", response_model=PromotionOut)
def update_promotion(id: int, data: PromotionIn, db: Session = Depends(get_db)):
    p = get_or_404(db, Promotion, id)
    for k, v in data.model_dump().items():
        setattr(p, k, v)
    db.commit()
    return p


@router.delete("/promotions/{id}", status_code=204)
def delete_promotion(id: int, db: Session = Depends(get_db)):
    p = get_or_404(db, Promotion, id)
    db.execute(update(Product).where(Product.promotion_id == id).values(promotion_id=None))  # gỡ khỏi sản phẩm đang dùng
    db.delete(p)
    db.commit()


# ---- danh mục
def _category_out(db: Session, c: Category) -> dict:
    n = db.scalar(select(func.count(Product.id)).where(Product.category_id == c.id))
    return {"id": c.id, "name": c.name, "slug": c.slug, "product_count": n}


def _slug_taken(db: Session, slug: str, except_id: int | None = None) -> bool:
    stmt = select(Category.id).where(Category.slug == slug)
    if except_id:
        stmt = stmt.where(Category.id != except_id)
    return db.scalar(stmt) is not None


@router.get("/categories", response_model=list[CategoryAdminOut])
def list_categories(db: Session = Depends(get_db)):
    return [_category_out(db, c) for c in db.scalars(select(Category).order_by(Category.name))]


@router.post("/categories", response_model=CategoryAdminOut, status_code=201)
def create_category(data: CategoryIn, db: Session = Depends(get_db)):
    if _slug_taken(db, data.slug):
        raise HTTPException(409, "Slug đã tồn tại")
    c = Category(**data.model_dump())
    db.add(c)
    db.commit()
    return _category_out(db, c)


@router.put("/categories/{id}", response_model=CategoryAdminOut)
def update_category(id: int, data: CategoryIn, db: Session = Depends(get_db)):
    c = get_or_404(db, Category, id)
    if _slug_taken(db, data.slug, id):
        raise HTTPException(409, "Slug đã tồn tại")
    c.name, c.slug = data.name, data.slug
    db.commit()
    return _category_out(db, c)


@router.delete("/categories/{id}", status_code=204)
def delete_category(id: int, db: Session = Depends(get_db)):
    c = get_or_404(db, Category, id)
    if db.scalar(select(func.count(Product.id)).where(Product.category_id == id)):
        raise HTTPException(409, "Danh mục còn sản phẩm, hãy chuyển sản phẩm sang danh mục khác trước")
    db.delete(c)
    db.commit()


# ---- người dùng
def _user_out(db: Session, u: User) -> dict:
    n = db.scalar(select(func.count(Order.id)).where(Order.user_id == u.id))
    return {"id": u.id, "email": u.email, "full_name": u.full_name, "role": u.role, "created_at": u.created_at, "order_count": n}


@router.get("/users", response_model=list[AdminUserOut])
def list_users(db: Session = Depends(get_db)):
    return [_user_out(db, u) for u in db.scalars(select(User).order_by(User.id.desc()))]


@router.put("/users/{id}/role", response_model=AdminUserOut)
def set_user_role(id: int, data: RoleIn, db: Session = Depends(get_db), me: User = Depends(current_user)):
    u = get_or_404(db, User, id)
    if u.id == me.id:
        raise HTTPException(400, "Không thể đổi quyền của chính mình")
    u.role = data.role
    db.commit()
    return _user_out(db, u)


# ---- email đăng ký nhận tin
@router.get("/subscribers")
def list_subscribers(db: Session = Depends(get_db)):
    rows = db.scalars(select(Subscriber).order_by(Subscriber.id.desc())).all()
    return [{"id": s.id, "email": s.email, "created_at": s.created_at} for s in rows]


# ---- posts
@router.post("/posts", response_model=PostOut, status_code=201)
def create_post(data: PostIn, db: Session = Depends(get_db)):
    p = Post(**data.model_dump())
    db.add(p)
    db.commit()
    return p


@router.put("/posts/{id}", response_model=PostOut)
def update_post(id: int, data: PostIn, db: Session = Depends(get_db)):
    p = get_or_404(db, Post, id)
    for k, v in data.model_dump().items():
        setattr(p, k, v)
    db.commit()
    return p


@router.delete("/posts/{id}", status_code=204)
def delete_post(id: int, db: Session = Depends(get_db)):
    db.delete(get_or_404(db, Post, id))
    db.commit()


# ---- orders
def _orders(db: Session, status: str | None):
    stmt = select(Order).options(selectinload(Order.items).selectinload(OrderItem.product)).order_by(Order.id.desc())
    if status:
        stmt = stmt.where(Order.status == status)
    return db.scalars(stmt).all()


@router.get("/orders", response_model=list[OrderOut])
def list_orders(status: str | None = None, db: Session = Depends(get_db)):
    return _orders(db, status)


@router.post("/orders/{id}/{action}", response_model=OrderOut)
def change_order(id: int, action: str, db: Session = Depends(get_db)):
    if action not in ("approve", "cancel"):
        raise HTTPException(404)
    order = get_or_404(db, Order, id)
    if order.status != "pending":
        raise HTTPException(400, "Chỉ xử lý được đơn đang chờ duyệt")
    order.status = "approved" if action == "approve" else "cancelled"
    if action == "approve":  # đơn được duyệt mới tính là lượt mua
        for item in order.items:
            if item.product_id:
                db.execute(update(Product).where(Product.id == item.product_id).values(sold_count=Product.sold_count + item.quantity))
    db.commit()
    return order


@router.get("/orders-export")
def export_orders(status: str | None = None, db: Session = Depends(get_db)):
    wb = Workbook()
    ws = wb.active
    ws.title = "Đơn hàng"
    ws.append(["Mã đơn", "Ngày tạo", "Khách hàng", "SĐT", "Địa chỉ", "Sản phẩm", "Tạm tính", "Phí ship", "Tổng", "Trạng thái"])
    for o in _orders(db, status):
        lines = "; ".join(f"{i.name}{f' ({i.size})' if i.size else ''} x{i.quantity}" for i in o.items)
        ws.append([o.id, o.created_at.strftime("%Y-%m-%d %H:%M"), o.full_name, o.phone, o.address,
                   lines, o.subtotal, o.shipping_fee, o.total, o.status])
    buf = BytesIO()
    wb.save(buf)
    buf.seek(0)
    return StreamingResponse(
        buf,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": 'attachment; filename="orders.xlsx"'},
    )


# ---- report
@router.get("/report")
def report(db: Session = Depends(get_db)):
    by_status = dict(db.execute(select(Order.status, func.count()).group_by(Order.status)).all())
    revenue = db.scalar(select(func.coalesce(func.sum(Order.total), 0)).where(Order.status == "approved"))
    daily = db.execute(
        select(func.date(Order.created_at), func.count(), func.sum(Order.total))
        .where(Order.status == "approved").group_by(func.date(Order.created_at)).order_by(func.date(Order.created_at).desc()).limit(30)
    ).all()
    return {
        "orders_by_status": by_status,
        "revenue": revenue,
        "daily": [{"date": str(d), "orders": n, "revenue": r} for d, n, r in daily],
    }
