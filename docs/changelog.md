# Nhật ký Nâng cấp & Tái cấu trúc Dự án (`About-Thanh-Bui`)

Tài liệu này ghi lại toàn bộ các hạng mục đã thực hiện để chuẩn hóa mã nguồn, loại bỏ thành phần thừa từ Replit, tái thiết kế toàn diện UI/UX theo chuẩn `tasteskill 2.5.1` cho tên miền `thanhbt.cv`, bổ sung đa ngôn ngữ `VI`/`EN` và tạo hồ sơ CV PDF A4 song ngữ.

---

## 1. Dọn bỏ Replit & Chuẩn hóa cấu trúc dự án gốc

- **Đưa ứng dụng ra thư mục gốc**: Chuyển mã nguồn portfolio ra thẳng thư mục gốc (`src/`, `public/`, `index.html`, `vite.config.ts`, `package.json`) theo đúng chuẩn dự án Vite + React độc lập.
- **Xóa toàn bộ file và gói không liên quan từ Replit**: Loại bỏ `.replit`, các gói monorepo mẫu không dùng và 53 component UI boilerplate thừa.
- **Bảo vệ dữ liệu cá nhân trong `.gitignore`**: Đưa các file nguồn cục bộ chứa thông tin riêng tư (SĐT cá nhân trong `cv about me.md`, thư mục ảnh thô `images/` và thư mục công cụ local `.agents/`, `.playwright-mcp/`) vào `.gitignore`.

---

## 2. Đổi thương hiệu `thanhbt` (`thanhbt.cv`) & Hồ sơ CV PDF A4 song ngữ

- **Chuyển đổi hoàn toàn sang thương hiệu `thanhbt` (`thanhbt.cv`)**: Loại bỏ toàn bộ tên cũ trên thanh điều hướng, Hero, dự án, Footer, `<title>`, Open Graph, JSON-LD và tài liệu; sử dụng định danh chính `thanhbt` (`thanhbt.cv`) cùng họ tên đầy đủ `Bùi Trọng Thành` trong phần giới thiệu và dữ liệu cấu trúc SEO.
- **CV PDF A4 1 trang song ngữ**: Xuất bản hai file `public/thanhbt-cv-vi.pdf` và `public/thanhbt-cv-en.pdf` (ẩn thông tin SĐT riêng tư, dùng `contact@thanhbt.cv` và `https://thanhbt.cv`), tự động liên kết theo đúng ngôn ngữ `VI` / `EN` người dùng đang chọn.
- **Mặc định tên miền `https://thanhbt.cv` khi build**: `seoBuildPlugin` trong `vite.config.ts` tự động sinh `canonical`, `og:url`, `sitemap.xml` và `robots.txt` cho `https://thanhbt.cv`.

---

## 3. Tái thiết kế toàn diện UI/UX theo chuẩn `tasteskill 2.5.1` (`x.ai` / `figma.com`)

- **Bảng màu nền đá ấm & obsidian tương phản cao**:
  - **Light Mode**: `--bg: #f3f3f0`, `--bg-elev: #e9e8e3`, `--card: #ffffff`, `--ink: #0f0f0e`, `--accent: #1b7f52`, nút chính màu mực đặc `--action: #0f0f0e`.
  - **Dark Mode**: `--bg: #08090a`, `--bg-elev: #111215`, `--card: #141518`, `--ink: #f2f2ef`, `--accent: #4ade9b`, nút chính `--action: #f2f2ef`.
  - Không dùng bất kỳ mã màu tím/lavender nào trong giao diện; tự đồng bộ giao diện trước khung vẽ đầu tiên (0 flash).
- **Hệ chữ biên tập kỹ thuật tự host 100%**: Kết hợp `Be Vietnam Pro` (`weight 500`, tracking chặt `-0.03em` đến `-0.036em`, tiêu đề 2 vế `.h2-runon` mực đậm + xám dịu) với `JetBrains Mono` (`400`, `500`) cho thông số kỹ thuật, mã lệnh và con số `tabular-nums`.
- **Tích hợp WebGL Shader Baker (`fx.js`) & Mảnh UI kỹ thuật sống (`ui.js`)**:
  - Hook `src/hooks/use-taste-runtime.ts` tự động bake các khung nền shader (`painterly-landscape`, `gradient-mesh`) ra canvas 2D sắc nét 2× DPR rồi giải phóng ngữ cảnh WebGL ngay lập tức, tự vẽ lại khi đổi giao diện Sáng/Tối.
  - Bố cục mỗi khu vực có nhịp điệu riêng biệt, không lặp lại lưới thẻ đồng dạng:
    1. **Hero (`#home`)**: Hiệu ứng chữ mở đầu `word-rise`, số liệu trần kẻ chỉ mảnh và sân khấu `painterly-landscape` chứa mô hình 3D trực giao 4 tầng kiến trúc (`StackScene.tsx`).
    2. **Dự án (`#projects`)**: Bento bất đối xứng `7fr / 5fr` (`OceanSport` + `Personal Tech Blog` chạy live `terminal-run` DB migration), bộ 3 thẻ ảnh thực tế (`Forum STS`, `Lan Anh Beauty`, `Predator Watch Store`) và bảng danh mục kẻ chỉ `1px` (`thanhbt Camera`, `Ocean Fashion`, `TBS Mobile`).
    3. **Hệ thống (`#systems`)**: Cặp thẻ kiến trúc (`diff-review` đối soát chữ ký webhook `Sepay` + sơ đồ SVG luồng dữ liệu 4 tầng có xung tín hiệu) và thẻ ngang `pipeline-board` mô phỏng luồng CI/CD `GitHub Actions` → `Docker Compose` → `Caddy`.
    4. **Giới thiệu & Công nghệ (`#about`)**: Moment cuộn chiếu sáng từng từ (`word-highlight`), chân dung `thanhbt-portrait.jpg` tỉ lệ `4:5` kèm hộp tải CV A4 và bảng đặc tả công nghệ 7 dòng kẻ chỉ `1px` kèm logo màu gốc (`TechIcon.tsx`).
    5. **Giải thưởng (`#awards`)**: Dải nền tối `.ground-inverse` trưng bày ảnh tư liệu `BEES TYPE 2025` (không chèn chú thích thừa dưới ảnh) và 3 cột chứng chỉ `FPT Polytechnic`.
    6. **Liên hệ & Chân trang (`#contact`)**: Nút sao chép nhanh `contact@thanhbt.cv`, biểu mẫu kiểm tra lỗi inline chuẩn trợ năng (`aria-invalid`, `aria-describedby`) và chữ lớn `thanhbt.cv` tràn sát hai mép `.wrap`.
