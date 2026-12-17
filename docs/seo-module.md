# Tài liệu Module SEO, i18n, Giao diện & Accessibility

Tài liệu này mô tả chi tiết kiến trúc SEO kỹ thuật, On-page SEO, Structured Data, hệ thống đa ngôn ngữ `VI`/`EN`, cơ chế Sáng/Tối không chớp màu và Accessibility trong mã nguồn portfolio.

---

## 1. Kiến trúc tổng quan

| Thành phần                           | Đường dẫn                                                                 | Vai trò                                                                                                                                                                                           |
| ------------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vite SEO Build Plugin                | `vite.config.ts`                                                          | Đọc `VITE_SITE_URL` khi build để chèn `canonical`, `og:url`, URL tuyệt đối cho ảnh/JSON-LD, tự động xuất `sitemap.xml` và bổ sung `Sitemap:` vào `robots.txt`                                     |
| HTML Head, Theme/Lang Init & JSON-LD | `index.html`                                                              | Metadata chuẩn SEO (`title`, `description`, `robots`, Open Graph, Twitter Card), script khởi tạo theme & `lang` trước first-paint, preload font WOFF2 tự host, Schema.org JSON-LD và `<noscript>` |
| Crawler Rules                        | `public/robots.txt`                                                       | Quy định quyền thu thập dữ liệu cho công cụ tìm kiếm                                                                                                                                              |
| Hằng số & Đa ngôn ngữ `i18n`         | `src/data/profile.ts`, `src/i18n/{types,vi,en,index}.tsx`                 | Quản lý nội dung song ngữ `VI`/`EN` có kiểm tra kiểu chặt chẽ, tự đồng bộ `document.documentElement.lang`, `document.title` và các thẻ meta mô tả / Open Graph                                    |
| Bố cục & Điều hướng                  | `src/components/layout/{Nav,LangToggle,ThemeToggle,Footer}.tsx`           | Landmark `<header>`, `<nav>`, skip-link `#main`, bộ chọn `VI \| EN`, nút chuyển Sáng/Tối và `<footer>`                                                                                            |
| Các section ngữ nghĩa                | `src/components/sections/{Hero,About,Skills,Projects,Awards,Contact}.tsx` | Cấu trúc `<section aria-labelledby="...">`, phân cấp `h1` → `h2` → `h3`, khung ảnh dự án có `width`/`height`/`alt` song ngữ và form liên hệ chuẩn label                                           |
| Sơ đồ 3D & Motion                    | `src/components/three/StackScene.tsx`                                     | Cảnh 3D React Three Fiber tải lười (`React.lazy`), `frameloop="demand"`, dự phòng `StillStack` bằng CSS và tôn trọng `prefers-reduced-motion`                                                     |
| Font & Design Tokens                 | `public/fonts/fonts.css`, `src/index.css`                                 | Tự host font `Archivo` và `Be Vietnam Pro` (có subset `vietnamese`), định nghĩa token màu Sáng/Tối đạt tương phản WCAG AA                                                                         |

---

## 2. Chi tiết module `seoBuildPlugin` (`vite.config.ts`)

Module `seoBuildPlugin()` là Vite plugin chạy trong quá trình dev/build và đọc biến môi trường `VITE_SITE_URL`.

1. **Chuẩn hóa URL gốc**: Đọc `process.env.VITE_SITE_URL`, loại bỏ dấu `/` dư ở cuối (nếu có).
2. **Nếu KHÔNG truyền `VITE_SITE_URL`**: Giữ nguyên đường dẫn tương đối, không chèn domain giả vào `index.html`, `robots.txt` hay sinh `sitemap.xml` sai domain.
3. **Nếu CÓ truyền `VITE_SITE_URL`** (ví dụ `https://thanhbt.cv`):
   - Hook `transformIndexHtml`: chèn `<link rel="canonical">`, `<meta property="og:url">`, chuyển `og:image` / `twitter:image` sang URL tuyệt đối và cập nhật `@id` / `url` trong JSON-LD `Person`.
   - Hook `writeBundle`: xuất `dist/sitemap.xml` kèm ngày build `<lastmod>` và nối `Sitemap: <VITE_SITE_URL>/sitemap.xml` vào cuối `dist/robots.txt`.

---

## 3. Đa ngôn ngữ `i18n` (`VI` / `EN`) & Đồng bộ Metadata

- **Nguồn từ điển có kiểm kiểu**: `src/i18n/types.ts` định nghĩa giao diện `Dictionary`; cả `src/i18n/vi.ts` và `src/i18n/en.ts` đều bắt buộc cài đặt đầy đủ mọi khóa.
- **Thứ tự nhận diện ngôn ngữ**:
  1. Tham số truy vấn URL `?lang=en` hoặc `?lang=vi` (tiện gửi link tiếng Anh trực tiếp cho nhà tuyển dụng quốc tế).
  2. Giá trị đã lưu trong `localStorage.getItem("lang")`.
  3. Mặc định Tiếng Việt (`"vi"`).
- **Đồng bộ DOM & SEO runtime**: Mỗi khi đổi ngôn ngữ, `I18nProvider` cập nhật tức thì `<html lang="...">`, `document.title`, `meta[name="description"]`, `og:title`, `og:description`, `og:locale` (`vi_VN` / `en_US`) và thẻ Twitter Card tương ứng.

---

## 4. Structured Data, Hiệu năng 3D & Accessibility

- **JSON-LD (`@graph`)**: Khai báo thực thể `Person` (`Bùi Trọng Thành`, `alternateName: ["thanhbt"]`, `url: "https://thanhbt.cv/"`, `mailto:contact@thanhbt.cv`, khu vực `Đắk Lắk`, `FPT Polytechnic Tây Nguyên`, 18 công nghệ trọng tâm, 5 liên kết `sameAs`) và `ProfilePage`.
- **Fallback `<noscript>`**: Cung cấp đầy đủ bản tóm tắt giới thiệu, danh sách 8 dự án và email `contact@thanhbt.cv` cho trình thu thập không chạy JavaScript.
- **Trợ năng & Hiệu năng**:
  - Skip-link xuất hiện ngay ở lần nhấn `Tab` đầu tiên; menu di động quản lý `aria-expanded`, khóa cuộn nền và hỗ trợ đóng bằng phím `Escape`.
  - Mọi thẻ `<img>` đều có `width`, `height`, `loading="lazy"`, `decoding="async"` và `alt` mô tả rõ ràng theo ngôn ngữ đang chọn.
  - Sơ đồ 3D chạy `frameloop="demand"` và tự động dừng chuyển động khi người dùng bật `prefers-reduced-motion: reduce`.
