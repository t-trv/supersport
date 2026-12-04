from datetime import datetime
from typing import Annotated

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ORM(BaseModel):
    model_config = ConfigDict(from_attributes=True)


# ---- auth
class RegisterIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=72)
    full_name: str = Field(min_length=1, max_length=120)


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class UserOut(ORM):
    id: int
    email: str
    full_name: str
    role: str


class TokenOut(BaseModel):
    access_token: str
    user: UserOut


# ---- catalog
class CategoryOut(ORM):
    id: int
    name: str
    slug: str


class CategoryIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    slug: str = Field(min_length=1, max_length=160, pattern=r"^[a-z0-9]+(-[a-z0-9]+)*$")


class CategoryAdminOut(CategoryOut):
    product_count: int


class AdminUserOut(UserOut):
    created_at: datetime
    order_count: int


class RoleIn(BaseModel):
    role: str = Field(pattern=r"^(user|admin)$")


class PromotionIn(BaseModel):
    name: str
    discount_percent: float = Field(ge=1, le=90)
    start_at: datetime
    end_at: datetime


class PromotionOut(ORM, PromotionIn):
    id: int


class ProductDetails(BaseModel):
    """Nội dung trang chi tiết (lưu JSONB). Mọi trường đều tuỳ chọn."""
    tags: list[Annotated[str, Field(max_length=60)]] = Field(default_factory=list, max_length=12)  # "Mùa giải 2026/27"...
    story: str = Field(default="", max_length=8000)  # mô tả dài, ngắt đoạn bằng dòng trống
    features: list[Annotated[str, Field(max_length=300)]] = Field(default_factory=list, max_length=10)  # Điểm nổi bật
    material: str = Field(default="", max_length=300)  # Chất liệu
    season: str = Field(default="", max_length=100)  # Mùa giải
    fit: str = Field(default="", max_length=100)  # Form dáng
    care: str = Field(default="", max_length=500)  # Hướng dẫn giặt
    origin: str = Field(default="", max_length=100)  # Xuất xứ


class ProductIn(BaseModel):
    name: str
    slug: str
    description: str = ""
    brand: str = Field(default="", max_length=60)
    gender: str = Field(default="", max_length=20)
    color: str = Field(default="", max_length=30)
    sport: str = Field(default="", max_length=30)
    team: str = Field(default="", max_length=80)
    season: str = Field(default="", max_length=20)
    material: str = Field(default="", max_length=60)
    sizes: list[Annotated[str, Field(max_length=20)]] = Field(default_factory=list, max_length=12)
    price: int = Field(ge=0)
    image_url: str = ""
    images: list[str] = Field(default_factory=list, max_length=8)  # ảnh phụ
    details: ProductDetails = Field(default_factory=ProductDetails)
    category_id: int | None = None
    promotion_id: int | None = None
    is_active: bool = True


class ProductOut(ORM):
    """Dùng cho danh sách / thẻ sản phẩm (không kèm nội dung chi tiết)."""
    id: int
    name: str
    slug: str
    description: str
    brand: str
    gender: str
    color: str
    sport: str
    team: str
    season: str
    material: str
    sizes: list[str]
    price: int
    sale_price: int
    sold_count: int
    image_url: str
    is_active: bool
    category: CategoryOut | None
    promotion: PromotionOut | None


class ProductDetailOut(ProductOut):
    images: list[str]
    details: ProductDetails


# ---- reviews
class ReviewIn(BaseModel):
    rating: int = Field(ge=1, le=5)
    comment: str = Field(default="", max_length=1000)
    fit: str = Field(default="", max_length=40)


class ReviewOut(BaseModel):
    id: int
    author: str
    fit: str
    rating: int
    comment: str
    created_at: datetime


class ReviewsOut(BaseModel):
    average: float
    count: int
    distribution: dict[int, int]  # {5: n, 4: n, ...}
    items: list[ReviewOut]


class PostIn(BaseModel):
    title: str
    slug: str
    summary: str = ""
    content: str = ""
    image_url: str = ""


class PostOut(ORM, PostIn):
    id: int
    created_at: datetime


class SubscribeIn(BaseModel):
    email: EmailStr


# ---- orders
class OrderItemIn(BaseModel):
    product_id: int
    size: str = Field(default="", max_length=20)
    quantity: int = Field(ge=1, le=99)


class OrderIn(BaseModel):
    full_name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=8, max_length=20)
    address: str = Field(min_length=5, max_length=500)
    note: str = Field(default="", max_length=500)
    items: list[OrderItemIn] = Field(min_length=1)


class OrderItemOut(ORM):
    product_id: int | None
    image_url: str
    name: str
    size: str
    price: int
    quantity: int


class OrderOut(ORM):
    id: int
    user_id: int
    full_name: str
    phone: str
    address: str
    note: str
    subtotal: int
    shipping_fee: int
    total: int
    status: str
    created_at: datetime
    items: list[OrderItemOut]
