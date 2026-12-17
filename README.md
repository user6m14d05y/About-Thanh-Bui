# Portfolio — Thành Bùi (Bong)

Website portfolio cá nhân của **Bùi Trọng Thành (Thành Bùi / Bong)** — Full-stack Web Developer, được xây dựng bằng **React 19, TypeScript, Vite, Tailwind CSS** và **React Three Fiber (Three.js)**.

- **Chủ đề thiết kế**: _Sơ đồ kiến trúc_ — bản vẽ kỹ thuật hỗ trợ **chế độ Sáng / Tối** (tự nhận diện theo hệ điều hành, có nút chuyển trực tiếp và lưu `localStorage` không chớp màu khi tải trang).
- **Đa ngôn ngữ (`i18n`)**: Hỗ trợ đầy đủ **Tiếng Việt (`VI`)** và **Tiếng Anh (`EN`)**, chuyển đổi tức thì trên thanh điều hướng, lưu `localStorage` hoặc truy cập qua `?lang=en` / `?lang=vi`, tự động đồng bộ `<html lang>`, `<title>` và thẻ meta Open Graph.
- **Hiệu ứng 3D tương tác**: Mô hình 4 tầng kiến trúc phần mềm (`Giao diện` → `API & nghiệp vụ` → `Dữ liệu` → `Hạ tầng & CI/CD`) tải lười (`React.lazy`), chỉ vẽ khi có tương tác (`frameloop="demand"`) và có lớp CSS tĩnh dự phòng khi tắt WebGL hoặc bật giảm chuyển động.
- **Email liên hệ**: `contact@thanhbt.cv`

---

## 1. Yêu cầu môi trường

- **Node.js** `>= 18` (khuyên dùng Node 20/22 LTS)
- **pnpm** (`npm install -g pnpm`)

---

## 2. Cài đặt & Chạy dự án

```powershell
# Cài đặt dependencies
pnpm install

# Chạy server phát triển tại http://localhost:5173
pnpm run dev
```

### Các lệnh kiểm tra, format & build

```powershell
# Format toàn bộ mã nguồn, cấu hình và tài liệu bằng Prettier
pnpm run format

# Kiểm tra định dạng code
pnpm run format:check

# Kiểm tra kiểu TypeScript
pnpm run typecheck

# Build bản tĩnh production (xuất ra thư mục dist/)
pnpm run build

# Xem thử bản build production
pnpm run preview
```

> Khi build để deploy lên tên miền chính thức, truyền thêm biến môi trường `VITE_SITE_URL` (ví dụ `https://thanhbt.cv`) để tự động sinh `canonical`, `og:url`, `sitemap.xml` và cập nhật `robots.txt`. Xem chi tiết tại [docs/seo-guide.md](./docs/seo-guide.md).

---

## 3. Cấu trúc mã nguồn

```text
About-Thanh-Bui/
├── index.html                        # Metadata SEO, JSON-LD, script khởi tạo theme & lang, <noscript>
├── vite.config.ts                    # Cấu hình Vite + seoBuildPlugin
├── tailwind.config.js                # Cấu hình Tailwind CSS (darkMode: "class")
├── tsconfig.json                     # Cấu hình TypeScript
├── .prettierrc.json                  # Quy tắc format mã nguồn
├── docs/
│   ├── changelog.md                  # Tổng hợp chi tiết các hạng mục đã nâng cấp & tái cấu trúc
│   ├── design-system.md              # Hồ sơ hệ thống thiết kế "Sơ đồ kiến trúc"
│   ├── product.md                    # Định hướng sản phẩm & đối tượng người xem
│   ├── seo-module.md                 # Kiến trúc module SEO, i18n, Theme & Accessibility
│   └── seo-guide.md                  # Hướng dẫn build kèm VITE_SITE_URL & khai báo Search Console
├── public/
│   ├── fonts/                        # Font tự host (Archivo + Be Vietnam Pro, hỗ trợ tiếng Việt)
│   ├── images/                       # Ảnh chân dung, giải thưởng BEES TYPE 2025 & ảnh dự án thực tế
│   ├── favicon.svg                   # Favicon SVG
│   ├── opengraph.jpg                 # Ảnh chia sẻ mạng xã hội (Open Graph / Twitter)
│   └── robots.txt                    # Quy tắc thu thập dữ liệu cho công cụ tìm kiếm
└── src/
    ├── data/
    │   └── profile.ts                # Hằng số dùng chung (email, GitHub, mạng xã hội, kiểu dữ liệu)
    ├── i18n/
    │   ├── types.ts                  # Schema kiểu chặt chẽ bắt buộc đồng bộ 100% giữa VI và EN
    │   ├── vi.ts                     # Bộ nội dung Tiếng Việt
    │   ├── en.ts                     # Bộ nội dung Tiếng Anh
    │   └── index.tsx                 # I18nProvider, useI18n & đồng bộ DOM/meta theo ngôn ngữ
    ├── hooks/
    │   ├── use-theme.ts              # Quản lý chế độ Sáng / Tối & đồng bộ localStorage
    │   ├── use-scroll-reveal.ts      # Hiệu ứng xuất hiện mượt khi cuộn trang (tôn trọng reduced-motion)
    │   └── use-reduced-motion.ts     # Phát hiện tùy chọn giảm chuyển động của hệ điều hành
    ├── components/
    │   ├── layout/
    │   │   ├── Nav.tsx               # Thanh điều hướng cố định, thanh tiến trình cuộn, skip-link & menu di động
    │   │   ├── LangToggle.tsx        # Nút chuyển đổi ngôn ngữ VI | EN
    │   │   ├── ThemeToggle.tsx       # Nút chuyển đổi giao diện Sáng / Tối
    │   │   └── Footer.tsx            # Chân trang & nút lên đầu trang
    │   ├── sections/
    │   │   ├── Hero.tsx              # Khung bản vẽ mở đầu + sơ đồ kiến trúc 3D
    │   │   ├── About.tsx             # Giới thiệu, chân dung & thông tin tóm tắt
    │   │   ├── Skills.tsx            # 7 nhóm kỹ năng kỹ thuật & công cụ kèm logo
    │   │   ├── Projects.tsx          # Dự án thực tế (kèm khung ảnh trình duyệt), UI/UX & học tập
    │   │   ├── Awards.tsx            # Giải thưởng BEES TYPE 2025 & chứng chỉ FPT Polytechnic
    │   │   └── Contact.tsx           # Form mở nhanh Gmail soạn thư tới contact@thanhbt.cv
    │   ├── three/
    │   │   └── StackScene.tsx        # Cảnh 3D 4 tầng kiến trúc bằng React Three Fiber
    │   └── icons/
    │       ├── SocialIcon.tsx        # Bộ icon SVG mạng xã hội
    │       └── TechIcon.tsx          # Bộ logo vector ngôn ngữ lập trình, framework & công cụ DevOps/AI
    ├── pages/
    │   └── Home.tsx                  # Ghép nối các section của trang chủ
    ├── App.tsx                       # Khởi tạo I18nProvider & trang chính
    └── index.css                     # Biến màu Sáng/Tối (design tokens) & utility classes
```

---

## 4. Chỉnh sửa nội dung nhanh

- **Sửa nội dung Tiếng Việt / Tiếng Anh**: chỉnh tương ứng trong `src/i18n/vi.ts` và `src/i18n/en.ts` (TypeScript sẽ tự báo lỗi nếu thiếu bất kỳ trường nào ở một trong hai ngôn ngữ).
- **Đổi email hoặc liên kết mạng xã hội**: chỉnh một nơi duy nhất tại `src/data/profile.ts` (và cập nhật JSON-LD / `<noscript>` trong `index.html` nếu đổi email chính).
- **Thêm ảnh dự án mới**: đặt ảnh tỷ lệ `16:9` (`1600×900`, `.jpg` hoặc `.webp` đã nén nhẹ) vào `public/images/` và khai báo `image: { src, alt }` cho dự án trong `src/i18n/vi.ts` và `src/i18n/en.ts`.
