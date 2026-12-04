# Hệ thống website Cocoon

Tài liệu giới thiệu tổng quan hệ thống website trưng bày và bán sản phẩm Cocoon: mục tiêu, công nghệ, tính năng, quy trình vận hành và kết quả bàn giao.

Website vận hành tại: https://cocoon.maox.io.vn

---

## 1. Mục tiêu dự án

Xây dựng website **trưng bày và bán sản phẩm** mỹ phẩm Cocoon, giúp thương hiệu đưa sản phẩm đến khách hàng trực tuyến và quản lý việc bán hàng trên một nền tảng thống nhất.

| Đối tượng | Giá trị mang lại |
|-----------|------------------|
| Khách hàng | Xem và tìm sản phẩm, đọc bài viết, thêm vào giỏ hàng, đặt hàng nhanh chóng, theo dõi và huỷ đơn khi cần |
| Đơn vị vận hành | Đăng và cập nhật sản phẩm, tạo chương trình khuyến mãi, đăng bài viết, duyệt đơn, xuất đơn hàng ra Excel, xem báo cáo doanh thu |

**Phạm vi giai đoạn đầu**
- Sản phẩm và danh mục, khuyến mãi, bài viết tin tức.
- Giỏ hàng, đặt hàng, thanh toán khi nhận hàng (COD).
- Tài khoản khách hàng: đăng ký, đăng nhập, lịch sử đơn hàng, đánh giá sản phẩm.
- Trang quản trị phân quyền theo vai trò.
- Giao diện tối giản, hiển thị tốt trên máy tính, máy tính bảng và điện thoại.

---

## 2. Công nghệ sử dụng

| Thành phần | Công nghệ |
|------------|-----------|
| Giao diện web | React 18, Vite, Tailwind CSS, React Router |
| Máy chủ ứng dụng (API) | Python, FastAPI |
| Cơ sở dữ liệu | PostgreSQL, quản lý phiên bản cấu trúc bằng Alembic |
| Lưu trữ hình ảnh | MinIO (tương thích S3) |
| Xác thực và phân quyền | JWT, mật khẩu mã hoá bcrypt, phân quyền theo vai trò |
| Xuất báo cáo | File Excel (.xlsx) |
| Kiểm thử tự động | pytest, 35 kịch bản kiểm thử cho xác thực, phân quyền, đặt hàng, khuyến mãi, đánh giá |
| Đóng gói và vận hành | Docker Compose, Nginx, chứng chỉ HTTPS Let's Encrypt |

### Kiến trúc tổng quan

```
Khách hàng ──HTTPS──▶ Cổng Nginx (cocoon.maox.io.vn)
                        ├─ /        ─▶ Website (React)
                        ├─ /api/    ─▶ API (FastAPI) ─▶ PostgreSQL
                        └─ /media/  ─▶ Kho hình ảnh (MinIO)
```

- Toàn bộ hệ thống chạy trên một tên miền duy nhất.
- Các dịch vụ bên trong (cơ sở dữ liệu, kho ảnh, API) không mở cổng trực tiếp ra Internet, mọi truy cập đi qua cổng Nginx có mã hoá HTTPS.

---

## 3. Tính năng

### 3.1 Dành cho khách hàng

**Không cần đăng nhập**
- Trang chủ giới thiệu thương hiệu, sản phẩm nổi bật, bài viết và chứng nhận.
- Danh sách sản phẩm, lọc theo danh mục, tìm kiếm theo tên.
- Trang **Khuyến mãi** gom các sản phẩm đang được giảm giá.
- Chi tiết sản phẩm: nhiều hình ảnh, giá gốc và giá sau giảm, mô tả, thành phần, cách sử dụng, đối tượng phù hợp, đánh giá của khách hàng, số lượt mua.
- Bài viết tin tức và chia sẻ kiến thức làm đẹp.
- Giỏ hàng được lưu trên trình duyệt, không mất khi tải lại trang.
- Đăng ký nhận thông tin khuyến mãi qua email.

**Sau khi đăng nhập**
- Đăng ký tài khoản bằng email và mật khẩu.
- Đặt hàng: nhập họ tên, số điện thoại, địa chỉ, ghi chú; thanh toán khi nhận hàng.
- Xem lịch sử đơn hàng và trạng thái từng đơn, huỷ đơn khi đơn chưa được duyệt.
- Đánh giá sản phẩm (mỗi khách một đánh giá cho mỗi sản phẩm).
- Biểu tượng tài khoản trên thanh đầu trang: hiển thị biểu tượng người dùng khi chưa đăng nhập, hiển thị ảnh đại diện chữ cái đầu khi đã đăng nhập.

### 3.2 Dành cho quản trị viên

| Mục | Chức năng |
|-----|-----------|
| Đơn hàng | Xem toàn bộ đơn, lọc theo trạng thái, duyệt hoặc huỷ đơn, xuất danh sách ra Excel |
| Sản phẩm | Thêm, sửa, xoá sản phẩm; tải ảnh lên trực tiếp; nhập thông tin chi tiết; gắn khuyến mãi; gỡ đánh giá không phù hợp |
| Khuyến mãi | Tạo chương trình với phần trăm giảm và thời gian áp dụng |
| Bài viết | Soạn, chỉnh sửa, xoá bài viết, kèm ảnh bìa |
| Nhận tin | Danh sách email khách hàng đăng ký nhận thông tin |
| Báo cáo | Doanh thu, số đơn theo trạng thái, doanh thu theo ngày trong 30 ngày gần nhất |

### 3.3 Quy tắc bán hàng

- **Khuyến mãi**: giá giảm chỉ áp dụng trong khoảng thời gian của chương trình và tự động trở về giá gốc khi hết hạn. Giá sau giảm được làm tròn đến nghìn đồng.
- **Phí giao hàng**: miễn phí cho đơn từ 99.000đ, đơn dưới mức này tính 30.000đ. Mức này có thể điều chỉnh bằng cấu hình.
- **Giá đơn hàng**: hệ thống tự tính lại giá tại thời điểm đặt hàng và lưu lại tên, giá từng sản phẩm trong đơn, nên đơn cũ không bị ảnh hưởng khi giá sản phẩm thay đổi sau này.
- **Lượt mua** và **doanh thu** chỉ được ghi nhận khi quản trị viên duyệt đơn.
- Sản phẩm đã ngừng bán không thể đặt hàng.

### 3.4 Bảo mật và phân quyền

- Hai vai trò: **khách hàng** và **quản trị viên**. Khách đăng ký trên website luôn là khách hàng; tài khoản quản trị do đơn vị vận hành cấp.
- Mọi chức năng quản trị đều được kiểm tra quyền tại máy chủ, không chỉ ẩn trên giao diện.
- Mật khẩu được mã hoá, phiên đăng nhập dùng token có thời hạn.
- Tự động tạm khoá đăng nhập khi nhập sai quá 5 lần trong 5 phút.
- Chỉ cổng HTTPS được mở ra Internet.

### 3.5 Dữ liệu hệ thống quản lý

| Dữ liệu | Thông tin chính |
|---------|-----------------|
| Người dùng | Email, họ tên, vai trò |
| Danh mục | Tên danh mục |
| Sản phẩm | Tên, giá, ảnh, thư viện ảnh, mô tả và thông tin chi tiết, danh mục, khuyến mãi, lượt mua, trạng thái bán |
| Khuyến mãi | Tên, phần trăm giảm, thời gian áp dụng |
| Đánh giá | Số sao, nhận xét, loại da |
| Bài viết | Tiêu đề, tóm tắt, nội dung, ảnh bìa |
| Đơn hàng | Thông tin nhận hàng, các sản phẩm, tạm tính, phí giao hàng, tổng tiền, trạng thái |
| Đăng ký nhận tin | Email |

---

## 4. Quy trình hoạt động

### 4.1 Quy trình mua hàng

```
Xem sản phẩm ─▶ Thêm vào giỏ ─▶ Giỏ hàng ─▶ Thanh toán ─▶ Đặt hàng
                                                │
                              chưa đăng nhập: chuyển đến trang đăng nhập,
                              đăng nhập xong quay lại bước thanh toán
```

Sau khi đặt hàng, đơn ở trạng thái **Chờ duyệt** và hiển thị trong mục "Đơn hàng của tôi".

### 4.2 Vòng đời đơn hàng

```
                 khách huỷ hoặc quản trị viên huỷ
  Chờ duyệt ─────────────────────────────────────▶ Đã huỷ
      │
      │ quản trị viên duyệt (ghi nhận lượt mua và doanh thu)
      ▼
  Đã duyệt
```

Chỉ đơn ở trạng thái **Chờ duyệt** mới có thể duyệt hoặc huỷ. Đơn đã duyệt hoặc đã huỷ được giữ nguyên.

### 4.3 Đăng ký và đăng nhập

```
Đăng ký / Đăng nhập ─▶ Hệ thống cấp phiên đăng nhập
   ─▶ Mỗi thao tác cần đăng nhập đều được kiểm tra phiên và vai trò
   ─▶ Chưa đăng nhập: yêu cầu đăng nhập | Không đủ quyền: từ chối truy cập
```

### 4.4 Quản trị nội dung và đơn hàng

```
Quản trị viên đăng nhập ─▶ Trang Quản trị
   ├─ Sản phẩm:   tải ảnh, nhập thông tin ─▶ hiển thị trên website
   ├─ Khuyến mãi: tạo chương trình ─▶ gắn vào sản phẩm ─▶ khách thấy giá giảm trong thời gian áp dụng
   ├─ Bài viết:   soạn nội dung ─▶ hiển thị tại mục Bài viết
   └─ Đơn hàng:   xem đơn mới ─▶ duyệt hoặc huỷ ─▶ xuất Excel ─▶ xem báo cáo doanh thu
```

---

## 5. Kết quả dự án

Website đã được triển khai và đang hoạt động tại https://cocoon.maox.io.vn với:
- 32 sản phẩm có hình ảnh, 5 bài viết, tài khoản quản trị sẵn sàng sử dụng.
- Đầy đủ tính năng ở mục 3, từ trải nghiệm mua hàng đến quản trị đơn hàng và báo cáo.
- Kết nối HTTPS an toàn, giao diện hiển thị tốt trên điện thoại.
- 35 kịch bản kiểm thử tự động đều đạt.

### Giao diện dành cho khách hàng

**Trang chủ**
![Trang chủ](img/01-trang-chu.png)

**Danh sách sản phẩm**
![Danh sách sản phẩm](img/02-san-pham.png)

**Khuyến mãi**
![Khuyến mãi](img/03-khuyen-mai.png)

**Chi tiết sản phẩm**
![Chi tiết sản phẩm](img/04-chi-tiet-san-pham.png)

**Bài viết**
![Bài viết](img/05-bai-viet.png)

**Chi tiết bài viết**
![Chi tiết bài viết](img/06-chi-tiet-bai-viet.png)

**Đăng nhập**
![Đăng nhập](img/07-dang-nhap.png)

**Giỏ hàng**
![Giỏ hàng](img/08-gio-hang.png)

**Thanh toán**
![Thanh toán](img/09-thanh-toan.png)

**Tài khoản**
![Tài khoản](img/10-tai-khoan.png)

**Đơn hàng của tôi**
![Đơn hàng của tôi](img/11-don-hang-cua-toi.png)

### Giao diện quản trị

**Đơn hàng**
![Quản trị - Đơn hàng](img/12-admin-don-hang.png)

**Sản phẩm**
![Quản trị - Sản phẩm](img/13-admin-san-pham.png)

**Khuyến mãi**
![Quản trị - Khuyến mãi](img/14-admin-khuyen-mai.png)

**Bài viết**
![Quản trị - Bài viết](img/15-admin-bai-viet.png)

**Báo cáo**
![Quản trị - Báo cáo](img/16-admin-bao-cao.png)

*Các màn hình Đơn hàng, Báo cáo và Đơn hàng của tôi hiển thị trống vì hệ thống chưa phát sinh đơn hàng thực tế.*

### Giao diện trên điện thoại

| Trang chủ | Sản phẩm |
|-----------|----------|
| ![Điện thoại - Trang chủ](img/17-mobile-trang-chu.png) | ![Điện thoại - Sản phẩm](img/18-mobile-san-pham.png) |

---

## 6. Định hướng phát triển

Hệ thống được xây dựng có thể mở rộng. Các hạng mục có thể triển khai ở giai đoạn tiếp theo:
- Thanh toán trực tuyến (ví điện tử, thẻ, chuyển khoản tự động đối soát).
- Xác thực OTP và khôi phục mật khẩu qua email.
- Quản lý tồn kho và mã giảm giá theo đơn hàng.
- Tích hợp đơn vị vận chuyển và thông báo trạng thái đơn qua email hoặc tin nhắn.
