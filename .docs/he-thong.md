# Hệ thống website KICKOFF

Tài liệu giới thiệu tổng quan hệ thống website bán đồ bóng đá KICKOFF: mục tiêu, công nghệ, tính năng, các luồng vận hành, cách triển khai và hình ảnh giao diện.

Website vận hành tại: https://sports.maox.io.vn

---

## 1. Mục tiêu dự án

Xây dựng website **trưng bày và bán đồ bóng đá** (áo đấu câu lạc bộ, áo đội tuyển, quần, giày, đồ thủ môn, bóng, phụ kiện), giao diện bám theo supersports.com.vn, để đưa sản phẩm đến khách hàng trực tuyến và quản lý bán hàng trên một nền tảng thống nhất.

| Đối tượng | Giá trị mang lại |
|-----------|------------------|
| Khách hàng | Xem và tìm sản phẩm theo môn thể thao, thương hiệu, giới tính; chọn size, thêm vào giỏ, đặt hàng nhanh; theo dõi và huỷ đơn khi cần |
| Đơn vị vận hành | Đăng và cập nhật sản phẩm, danh mục, khuyến mãi, bài viết; quản lý người dùng; duyệt đơn; xuất đơn ra Excel; xem báo cáo doanh thu |

**Phạm vi MVP**
- Sản phẩm, danh mục, bộ sưu tập, khuyến mãi, bài viết tin tức.
- Giỏ hàng, đặt hàng, thanh toán khi nhận hàng (COD).
- Tài khoản khách hàng: đăng ký, đăng nhập, lịch sử đơn hàng, đánh giá sản phẩm.
- Trang quản trị phân quyền theo vai trò.
- Giao diện tối giản, hiển thị tốt trên máy tính, máy tính bảng và điện thoại.

---

## 2. Công nghệ sử dụng

| Thành phần | Công nghệ |
|------------|-----------|
| Giao diện web | React 18, Vite, Tailwind CSS 4, React Router, lucide-react |
| Máy chủ ứng dụng (API) | Python, FastAPI, Pydantic |
| Cơ sở dữ liệu | PostgreSQL, SQLAlchemy 2, quản lý phiên bản cấu trúc bằng Alembic (7 bản migration) |
| Lưu trữ hình ảnh | MinIO (tương thích S3) |
| Xác thực và phân quyền | JWT, mật khẩu mã hoá bcrypt, phân quyền theo vai trò |
| Xuất báo cáo | File Excel (.xlsx) |
| Kiểm thử tự động | pytest, 40 kịch bản cho xác thực, phân quyền, đặt hàng, danh mục, người dùng, khuyến mãi, đánh giá |
| Đóng gói và vận hành | Docker Compose, Nginx (cổng dùng chung), HTTPS Let's Encrypt |

### Kiến trúc tổng quan

![Kiến trúc hệ thống](img/flow-kien-truc.png)

- Toàn bộ hệ thống chạy trên một tên miền duy nhất, `sports.maox.io.vn`.
- Cổng Nginx là điểm vào duy nhất: `/` về website, `/api/` về API, `/media/` về kho ảnh (chỉ cho đọc).
- Cơ sở dữ liệu, kho ảnh và API không mở cổng ra Internet, chỉ giao tiếp trong mạng Docker nội bộ.

---

## 3. Tính năng

### 3.1 Dành cho khách hàng

**Không cần đăng nhập**
- Trang chủ: banner chuyển động (bóng đá, tập luyện, thời trang), logo câu lạc bộ, bộ sưu tập áo đấu, danh mục nổi bật, banner giày.
- Menu lớn (mega menu) theo Môn thể thao, Thương hiệu, Nam, Nữ, Ưu đãi, Xu hướng; mục Môn thể thao hiển thị ảnh minh hoạ từng môn.
- Trang **Môn thể thao**: lưới 10 môn, môn chưa có hàng hiển thị nhãn "Sắp ra mắt".
- Danh sách sản phẩm và bộ sưu tập, có bộ lọc (giới tính, thương hiệu, loại sản phẩm, kích thước...), sắp xếp, tìm kiếm theo tên. Bộ lọc nằm trên đường dẫn nên có thể chia sẻ link.
- Trang **Ưu đãi** gom các sản phẩm đang giảm giá.
- Chi tiết sản phẩm: nhiều ảnh, giá gốc và giá sau giảm, chọn size, mô tả, điểm nổi bật, chất liệu, đánh giá, số lượt mua.
- Bài viết tin tức và hướng dẫn (chọn size, giặt bảo quản...).
- Giỏ hàng lưu trên trình duyệt, không mất khi tải lại trang.
- Đăng ký nhận ưu đãi qua email.

**Sau khi đăng nhập**
- Đặt hàng: nhập họ tên, số điện thoại, địa chỉ, ghi chú; thanh toán khi nhận hàng.
- Xem lịch sử đơn hàng, trạng thái từng đơn; huỷ đơn khi còn "Chờ duyệt".
- Đánh giá sản phẩm (mỗi khách một đánh giá cho mỗi sản phẩm).

### 3.2 Dành cho quản trị viên

Trang `/admin` có 8 tab:

| Tab | Chức năng |
|-----|-----------|
| Đơn hàng | Xem toàn bộ đơn, lọc theo trạng thái, duyệt hoặc huỷ, xuất danh sách ra Excel |
| Sản phẩm | Thêm, sửa, xoá; tải ảnh trực tiếp; nhập thông tin chi tiết; gắn khuyến mãi; gỡ đánh giá không phù hợp |
| Danh mục | Thêm, sửa, xoá; tự sinh slug từ tên; không xoá được danh mục còn sản phẩm |
| Người dùng | Xem danh sách, số đơn của từng người, đổi vai trò user và admin (không đổi được vai trò của chính mình) |
| Khuyến mãi | Tạo chương trình với phần trăm giảm và thời gian áp dụng |
| Bài viết | Soạn, chỉnh sửa, xoá bài viết, kèm ảnh bìa |
| Nhận tin | Danh sách email khách đăng ký nhận ưu đãi |
| Báo cáo | Doanh thu, số đơn theo trạng thái, doanh thu theo ngày trong 30 ngày gần nhất |

### 3.3 Quy tắc bán hàng

- **Khuyến mãi**: giá giảm chỉ áp dụng trong khoảng thời gian của chương trình, tự trở về giá gốc khi hết hạn. Giá sau giảm làm tròn đến nghìn đồng.
- **Phí giao hàng**: miễn phí cho đơn từ 500.000đ, đơn dưới mức này tính 30.000đ. Cả hai mức chỉnh được bằng cấu hình.
- **Size**: sản phẩm có size thì bắt buộc chọn size hợp lệ; sản phẩm không có size (bóng, khung thành...) không nhận size. Máy chủ kiểm tra lại, không chỉ giao diện.
- **Giá đơn hàng**: hệ thống tính lại giá khi đặt hàng và lưu tên, giá từng sản phẩm trong đơn, nên đơn cũ không đổi khi giá sản phẩm thay đổi sau này.
- **Lượt mua** và **doanh thu** chỉ ghi nhận khi quản trị viên duyệt đơn.
- Sản phẩm đã ngừng bán không đặt hàng được.

### 3.4 Bảo mật và phân quyền

- Hai vai trò: **user** và **admin**. Khách đăng ký trên website luôn là user; admin do đơn vị vận hành cấp.
- Mọi chức năng quản trị đều kiểm tra quyền tại máy chủ, không chỉ ẩn trên giao diện.
- Mật khẩu được mã hoá, phiên đăng nhập dùng token có thời hạn 7 ngày.
- Tự động tạm khoá đăng nhập khi nhập sai quá 5 lần trong 5 phút.
- Kho ảnh chỉ cho đọc công khai; ghi ảnh chỉ qua API với tài khoản admin.
- Chỉ cổng HTTPS được mở ra Internet.

---

## 4. Dữ liệu hệ thống quản lý

| Dữ liệu | Thông tin chính |
|---------|-----------------|
| Người dùng | Email, họ tên, vai trò, ngày tạo |
| Danh mục | Tên, slug |
| Sản phẩm | Tên, giá, thương hiệu, giới tính, màu, môn thể thao, đội, mùa giải, chất liệu, size, ảnh và thư viện ảnh, thông tin chi tiết, danh mục, khuyến mãi, lượt mua, trạng thái bán |
| Khuyến mãi | Tên, phần trăm giảm, thời gian áp dụng |
| Đánh giá | Số sao, nhận xét, độ vừa vặn |
| Bài viết | Tiêu đề, tóm tắt, nội dung, ảnh bìa |
| Đơn hàng | Thông tin nhận hàng, các sản phẩm (tên, size, giá, số lượng), tạm tính, phí giao hàng, tổng tiền, trạng thái |
| Đăng ký nhận tin | Email |

---

## 5. Các luồng hoạt động

### 5.1 Luồng mua hàng

![Luồng mua hàng](img/flow-mua-hang.png)

Sau khi đặt hàng, đơn ở trạng thái **Chờ duyệt** và hiển thị trong mục "Đơn hàng của tôi". Khách chưa đăng nhập được chuyển sang trang đăng nhập, đăng nhập xong quay lại bước thanh toán.

### 5.2 Vòng đời đơn hàng

![Vòng đời đơn hàng](img/flow-don-hang.png)

Chỉ đơn ở trạng thái **Chờ duyệt** mới duyệt hoặc huỷ được. Đơn đã duyệt hoặc đã huỷ được giữ nguyên.

### 5.3 Đăng ký, đăng nhập và phân quyền

![Luồng đăng nhập và phân quyền](img/flow-phan-quyen.png)

### 5.4 Quản trị nội dung và đơn hàng

![Luồng quản trị](img/flow-quan-tri.png)

---

## 6. Triển khai và vận hành

- **Máy chủ**: VPS chạy Docker; một container Nginx (`maox_gateway`) làm cổng chung cho nhiều website, mỗi tên miền là một khối cấu hình riêng.
- **Thư mục trên VPS**: các dự án nằm trong `/root/products/` (cocoon, supersports, maox-auth, maox-auth-demo, maox-fpt-clb). Riêng `maox-gateway` ở `/root/maox-gateway` vì cổng Nginx và việc gia hạn chứng chỉ đang tham chiếu đường dẫn này.
- **Dự án này**: `/root/products/supersports`, gồm 4 container `supersports_web`, `supersports_api`, `supersports_pg`, `supersports_minio`, nối vào mạng chung `maox-internal`. Cấu hình cổng nằm ở `deploy/supersports.maox.conf`.
- **Chứng chỉ HTTPS**: Let's Encrypt cho `sports.maox.io.vn`, cấp bằng certbot (webroot).
- **Cập nhật phiên bản mới**: kéo mã mới bằng git, dựng lại container, chạy `python seed.py` khi cần thêm dữ liệu mẫu. Lệnh cụ thể ở [deploy.md](deploy.md).
- **Tài khoản và kiểm thử**: xem [test-accounts.md](test-accounts.md). Test tự động: `docker compose run --rm api sh -c "pip install -q -r requirements-dev.txt && pytest"`.

---

## 7. Kết quả và giao diện

Website đã được triển khai và đang hoạt động tại https://sports.maox.io.vn với:
- 20 sản phẩm có ảnh thật (giày, áo, quần, đồ thủ môn, bóng, tất, phụ kiện) cùng bài viết hướng dẫn.
- Đầy đủ tính năng ở mục 3, từ trải nghiệm mua hàng đến quản trị đơn hàng, danh mục, người dùng và báo cáo.
- Kết nối HTTPS an toàn, giao diện hiển thị tốt trên điện thoại.
- 40 kịch bản kiểm thử tự động đều đạt.

*Các ảnh dưới đây chụp từ môi trường chạy thử, có sẵn vài đơn hàng mẫu và hai tài khoản thử nên các màn hình Đơn hàng, Người dùng, Báo cáo có số liệu.*

### Giao diện dành cho khách hàng

**Trang chủ**
![Trang chủ](img/01-trang-chu.jpg)

**Menu Môn thể thao**
![Menu Môn thể thao](img/02-menu-mon-the-thao.jpg)

**Môn thể thao**
![Môn thể thao](img/03-mon-the-thao.jpg)

**Danh sách sản phẩm**
![Danh sách sản phẩm](img/04-danh-sach-san-pham.jpg)

**Ưu đãi**
![Ưu đãi](img/05-khuyen-mai.jpg)

**Chi tiết sản phẩm**
![Chi tiết sản phẩm](img/06-chi-tiet-san-pham.jpg)

**Bài viết**
![Bài viết](img/07-bai-viet.jpg)

**Chi tiết bài viết**
![Chi tiết bài viết](img/08-chi-tiet-bai-viet.jpg)

**Đăng nhập**
![Đăng nhập](img/09-dang-nhap.jpg)

**Giỏ hàng**
![Giỏ hàng](img/10-gio-hang.jpg)

**Thanh toán**
![Thanh toán](img/11-thanh-toan.jpg)

**Tài khoản**
![Tài khoản](img/12-tai-khoan.jpg)

**Đơn hàng của tôi**
![Đơn hàng của tôi](img/13-don-hang-cua-toi.jpg)

### Giao diện quản trị

**Đơn hàng**
![Quản trị - Đơn hàng](img/14-admin-orders.jpg)

**Sản phẩm**
![Quản trị - Sản phẩm](img/15-admin-products.jpg)

**Danh mục**
![Quản trị - Danh mục](img/16-admin-categories.jpg)

**Người dùng**
![Quản trị - Người dùng](img/17-admin-users.jpg)

**Khuyến mãi**
![Quản trị - Khuyến mãi](img/18-admin-promos.jpg)

**Bài viết**
![Quản trị - Bài viết](img/19-admin-posts.jpg)

**Nhận tin**
![Quản trị - Nhận tin](img/20-admin-subscribers.jpg)

**Báo cáo**
![Quản trị - Báo cáo](img/21-admin-report.jpg)

### Giao diện trên điện thoại

| Trang chủ | Menu | Sản phẩm | Chi tiết |
|-----------|------|----------|----------|
| ![Điện thoại - Trang chủ](img/22-mobile-trang-chu.jpg) | ![Điện thoại - Menu](img/23-mobile-menu.jpg) | ![Điện thoại - Sản phẩm](img/24-mobile-san-pham.jpg) | ![Điện thoại - Chi tiết](img/25-mobile-chi-tiet.jpg) |

---

## 8. Lưu ý và định hướng phát triển

**Lưu ý dữ liệu hiện tại**
- Giá, mùa giải và tên một số mẫu giày là giá trị tạm, cần cập nhật theo thực tế trước khi bán thật.
- Một số môn thể thao chưa có sản phẩm nên hiện "Sắp ra mắt"; nhiều bộ sưu tập còn ít hàng vì mới có 20 sản phẩm.
- Ảnh bài viết đang là ảnh minh hoạ vẽ sẵn, cần thay bằng ảnh thật.
- Tài khoản quản trị dùng để thử cần đổi sang mật khẩu mạnh trước khi mở bán.

**Hạng mục có thể làm tiếp**
- Thêm sản phẩm thật: áo đấu câu lạc bộ, áo đội tuyển, quần, đồ thủ môn.
- Quên mật khẩu và xác thực OTP qua email.
- Thanh toán trực tuyến (ví điện tử, thẻ, chuyển khoản tự động đối soát).
- Quản lý tồn kho và mã giảm giá theo đơn hàng.
- Tích hợp đơn vị vận chuyển và thông báo trạng thái đơn qua email hoặc tin nhắn.
- Tự động tải lại cổng Nginx sau khi gia hạn chứng chỉ HTTPS (hiện chưa có bước này).
