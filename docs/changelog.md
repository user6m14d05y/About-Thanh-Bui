# Nhật ký Nâng cấp & Tái cấu trúc Dự án (`About-Thanh-Bui`)

Tài liệu này ghi lại toàn bộ các hạng mục đã thực hiện để chuẩn hóa mã nguồn, loại bỏ thành phần thừa từ Replit, nâng cấp giao diện Sáng/Tối + 3D, bổ sung đa ngôn ngữ `VI`/`EN` và tối ưu tài sản tĩnh trước khi xuất bản lên GitHub.

---

## 1. Dọn bỏ Replit & Chuẩn hóa cấu trúc dự án gốc

- **Đưa ứng dụng ra thư mục gốc**: Chuyển mã nguồn portfolio từ cấu trúc lồng `artifacts/velorah/` ra thẳng thư mục gốc (`src/`, `public/`, `index.html`, `vite.config.ts`, `package.json`) theo đúng chuẩn dự án Vite + React độc lập, giúp deploy trực tiếp lên Vercel, Netlify, Cloudflare Pages hoặc Docker mà không cần cấu hình thư mục con.
- **Xóa toàn bộ file và gói không liên quan từ Replit**:
  - Xóa `.replit`, `.replitignore`, `replit.md`, `pnpm-workspace.yaml` (có cấu hình khóa cứng `linux-x64` của Replit), `tsconfig.base.json`, `.npmrc`, `package-lock.json` và bản nén cũ `velorah-website.tar.gz`.
  - Xóa các gói monorepo mẫu không sử dụng: `artifacts/api-server/`, `artifacts/mockup-sandbox/`, `lib/api-client-react/`, `lib/api-spec/`, `lib/api-zod/`, `lib/db/`, `scripts/` và `attached_assets/`.
  - Gỡ bỏ các plugin `@replit/vite-plugin-*` khỏi `vite.config.ts` và `package.json`; đặt giá trị mặc định an toàn cho `PORT` (`5173`) và `BASE_PATH` (`/`).
  - Loại bỏ 53 component UI boilerplate không sử dụng (`components/ui/*`, `use-toast.ts`, `use-mobile.tsx`, `not-found.tsx`), giảm dung lượng file CSS production từ **~79,4 KB xuống còn ~21,2 KB (~5,5 KB gzip)**.
- **Bảo vệ dữ liệu cá nhân trong `.gitignore`**: Đưa các file nguồn cục bộ chứa thông tin riêng tư (SĐT cá nhân trong `cv about me.md`, thư mục ảnh thô `images/` và thư mục công cụ local `.agents/`, `.playwright-mcp/`) vào `.gitignore`.
- **Chuẩn hóa định dạng với Prettier**: Thiết lập `.prettierrc.json` kèm lệnh `pnpm run format` và `pnpm run format:check` bao phủ toàn bộ `src/`, `docs/`, `README.md`, `index.html` và các file cấu hình gốc.

---

## 2. Thiết kế lại UI/UX ("Sơ đồ kiến trúc") & Chế độ Sáng / Tối

- **Thay thế giao diện vàng/đen cũ**: Áp dụng hệ thống thiết kế _"Sơ đồ kiến trúc"_ dịu mắt, rõ ràng, lấy cảm hứng từ bản vẽ kỹ thuật phần mềm:
  - **Chế độ Sáng (`Light`)**: Nền giấy vẽ `#f3f5f8`, bề mặt `#ffffff`, chữ `#0e1a2b`, màu nhấn xanh cổ vịt `#0b6f66`.
  - **Chế độ Tối (`Dark`)**: Nền bàn vẽ đêm `#0a1220`, bề mặt `#111c2e`, chữ `#e6edf5`, màu nhấn xanh ngọc sáng `#2dd4bf`.
- **Chuyển đổi mượt không chớp màu**: Script inline trên `<head>` trong `index.html` đọc `localStorage.getItem("theme")` hoặc `prefers-color-scheme` trước khung vẽ đầu tiên, đồng bộ cùng hook `src/hooks/use-theme.ts` và nút `ThemeToggle.tsx`.
- **Font chữ tự host 100%**: Tải và phục vụ trực tiếp bộ font WOFF2 `Archivo` (biến thiên `400–800`, độ giãn `112%`) và `Be Vietnam Pro` (`400–700`) hỗ trợ đầy đủ dấu tiếng Việt trong `public/fonts/`.

---

## 3. Mô hình 3D tương tác 4 tầng kiến trúc (`StackScene.tsx`)

- Xây dựng cảnh 3D trực giao (orthographic) bằng `@react-three/fiber` và `@react-three/drei` biểu diễn 4 tầng của một sản phẩm web thực tế:
  1. **Giao diện / Interface** (khung cửa sổ trình duyệt): `Vue.js, Nuxt, React, Tailwind CSS`
  2. **API & nghiệp vụ / API & Business Logic** (cụm node dịch vụ): `Laravel, Express.js, Node.js, PHP`
  3. **Dữ liệu / Data & Cache** (khối trụ cơ sở dữ liệu): `MySQL, Redis, MongoDB`
  4. **Hạ tầng & CI/CD / Infra & CI/CD** (cụm container): `Docker, Nginx, Caddy, GitHub Actions`
- Tách chunk tải lười qua `React.lazy`, chạy `frameloop="demand"` tiết kiệm pin/GPU, tự đổi vật liệu theo chế độ Sáng/Tối, có lớp CSS `StillStack` dự phòng và tự tắt chuyển động khi bật `prefers-reduced-motion`.

---

## 4. Đa ngôn ngữ `i18n` Tiếng Việt (`VI`) & Tiếng Anh (`EN`)

- Xây dựng module `src/i18n/` không phụ thuộc thư viện nặng bên ngoài:
  - `src/i18n/types.ts`: Định nghĩa kiểu `Dictionary` bắt buộc hai bản dịch khớp nhau 100% khi kiểm tra TypeScript.
  - `src/i18n/vi.ts` & `src/i18n/en.ts`: Nội dung song ngữ tự nhiên cho toàn bộ giao diện, nhãn trợ năng, mô hình 3D, kỹ năng, 8 dự án, chứng chỉ và form liên hệ.
  - `src/i18n/index.tsx` & `LangToggle.tsx`: Cho phép chuyển nhanh `VI | EN` ngay trên thanh điều hướng, lưu vào `localStorage` (`lang`), hỗ trợ tham số `?lang=en|vi`, đồng thời cập nhật trực tiếp `<html lang>`, `document.title` và các thẻ `<meta>` mô tả / Open Graph.

---

## 5. Đồng bộ dữ liệu CV, Email & Tối ưu hình ảnh thực tế

- Cập nhật toàn bộ thông tin học vấn (`FPT Polytechnic Tây Nguyên`), khu vực (`Đắk Lắk`, sẵn sàng remote/chuyển nơi làm), kỹ năng, dự án, chứng chỉ (`BEES TYPE 2025`, `WEB2064`, `WEB1023`) và email thống nhất **`contact@thanhbt.cv`**.
- Xử lý và nén tối ưu 7 hình ảnh trong `public/images/`:
  - Ảnh chân dung (`thanh-bui-portrait.jpg`) và 2 ảnh giải thưởng `BEES TYPE 2025`.
  - 4 ảnh chụp dự án thực tế (`1600×900`): `project-oceansport.jpg` (đã xử lý xóa thông báo fullscreen của trình duyệt trên ảnh gốc), `project-forum-sts.jpg`, `project-lan-anh-beauty.jpg` và `project-figma-predator-watch.jpg`.

---

## 6. Bảo toàn & Nâng cấp SEO / Accessibility

- Giữ nguyên plugin `seoBuildPlugin` trong `vite.config.ts` để tự động sinh `canonical`, `og:url`, `sitemap.xml` và cập nhật `robots.txt` khi truyền `VITE_SITE_URL`.
- Cập nhật dữ liệu có cấu trúc Schema.org JSON-LD (`Person` + `ProfilePage`), thẻ xác minh Google Search Console (`google-site-verification`) và nội dung `<noscript>` trong `index.html`.
- Bổ sung bộ logo vector chính thức độc lập (`src/components/icons/TechIcon.tsx` — 0 barrel import) cho toàn bộ 37 ngôn ngữ lập trình, framework, cơ sở dữ liệu, công cụ DevOps/CI-CD và AI hiển thị trên sơ đồ 3D, mục Công nghệ và thẻ Dự án.
- Bổ sung hệ thống hiệu ứng khi cuộn trang: thanh tiến trình cuộn (`scaleX` GPU) dưới thanh điều hướng, chuyển động nén/xoay nhẹ theo cuộn trên sơ đồ 3D và hiệu ứng trượt mở từng khối (`src/hooks/use-scroll-reveal.ts`, tự tắt hoàn toàn khi bật `prefers-reduced-motion`).
- Đảm bảo điều hướng bàn phím (`Skip to main content`), nhãn form đầy đủ, menu di động không bị lỗi `backdrop-filter` che khuất và đạt tương phản chuẩn WCAG AA ở cả hai giao diện Sáng/Tối.

---

## 7. Nâng cấp Giao diện `thanhbt.cv`, Đổi thương hiệu `thanhbt` & Bổ sung Tải CV PDF

- **Chuyển đổi thương hiệu sang `thanhbt` (`thanhbt.cv`)**: Loại bỏ hoàn toàn tên cũ `Thành Bùi (Bong)` trên thanh điều hướng, Hero, Footer, `<title>`, Open Graph, JSON-LD và tài liệu; sử dụng thương hiệu chính `thanhbt` (`thanhbt.cv`) kết hợp họ tên đầy đủ `Bùi Trọng Thành` ở phần giới thiệu và SEO.
- **Tái thiết kế giao diện theo chuẩn _Precision Software Sheet_ (`taste-skill`)**:
  - Đồng bộ trục lề trái/phải tuyệt đối (`.wrap`) xuyên suốt `Nav`, `Hero`, `About`, `Skills`, `Projects`, `Awards`, `Contact` và `Footer`.
  - Tối ưu sơ đồ 3D 4 tầng kiến trúc với bộ thẻ chọn tầng trực tiếp trên khung bản vẽ ở mọi kích thước màn hình (`1440px` đến `320px`).
  - Bổ sung bộ lọc dự án theo nhóm cùng khung giao diện trực tiếp (`app-frame`) cho `Tech Blog` và `thanhbt Camera`, hiệu ứng nhấc thẻ `-2px` và phóng ảnh nhẹ `1.025` trong khung.
  - Bổ sung kiểm tra biểu mẫu inline chuẩn trợ năng (`aria-invalid`, `aria-describedby`), nút sao chép nhanh `contact@thanhbt.cv` và nút dự phòng `mailto:`.
- **Tạo mới CV PDF A4 song ngữ & Ảnh Open Graph**:
  - Xuất bản hai file CV PDF chuẩn 1 trang A4 (`public/thanhbt-cv-vi.pdf` và `public/thanhbt-cv-en.pdf`, ẩn SĐT cá nhân) tự động khớp theo ngôn ngữ `VI`/`EN` đang chọn trên giao diện.
  - Tạo mới `public/opengraph.jpg` (`1200×630`) đồng bộ thương hiệu `thanhbt.cv` thay thế ảnh mẫu cũ.
- **Cấu hình mặc định tên miền `https://thanhbt.cv` khi build**: `vite.config.ts` tự động sinh `canonical`, `og:url`, `sitemap.xml` và `robots.txt` cho `https://thanhbt.cv` ngay khi chạy `pnpm run build`.
