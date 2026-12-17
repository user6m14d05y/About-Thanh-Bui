# thanhbt.cv — Bùi Trọng Thành | Full-stack Web Developer

Website portfolio chính thức tại **[thanhbt.cv](https://thanhbt.cv)** của **Bùi Trọng Thành (`thanhbt`)** — Full-stack Web Developer, xây dựng bằng **React 19, TypeScript, Vite, Tailwind CSS** và **React Three Fiber (Three.js)**.

- **Hệ thống giao diện**: _Precision Software Sheet_ — phẳng, đồng trục lề trái/phải (`.wrap`), tương phản chuẩn WCAG AA ở cả hai chế độ **Sáng / Tối**, tự đồng bộ trước khung vẽ đầu tiên (không chớp màu).
- **Đa ngôn ngữ (`i18n`)**: Hỗ trợ đầy đủ **Tiếng Việt (`VI`)** và **Tiếng Anh (`EN`)**, chuyển đổi tức thì trên thanh điều hướng hoặc qua `?lang=en` / `?lang=vi`, đồng bộ `<html lang>`, `<title>`, Open Graph và bản **CV PDF** tải về theo đúng ngôn ngữ đang xem (`/thanhbt-cv-vi.pdf` & `/thanhbt-cv-en.pdf`).
- **Sơ đồ 3D tương tác**: Mô hình 4 tầng kiến trúc phần mềm (`Giao diện` → `API & nghiệp vụ` → `Dữ liệu & cache` → `Hạ tầng & CI/CD`) tải lười (`React.lazy`), chạy `frameloop="demand"` kèm lớp CSS `StillStack` dự phòng và tôn trọng `prefers-reduced-motion`.
- **Tên miền & Liên hệ**: `https://thanhbt.cv` · `contact@thanhbt.cv`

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

# Build bản tĩnh production cho https://thanhbt.cv (xuất ra thư mục dist/)
pnpm run build

# Xem thử bản build production
pnpm run preview
```

> Bản build mặc định cấu hình sẵn cho tên miền `https://thanhbt.cv` (tự động sinh `canonical`, `og:url`, `sitemap.xml` và cập nhật `robots.txt`). Nếu deploy sang staging khác, có thể ghi đè qua biến môi trường `VITE_SITE_URL`. Xem thêm tại [docs/seo-guide.md](./docs/seo-guide.md).

---

## 3. Cấu trúc mã nguồn

```text
About-Thanh-Bui/
├── index.html                        # Metadata SEO cho thanhbt.cv, JSON-LD, init theme/lang, <noscript>
├── vite.config.ts                    # Cấu hình Vite + seoBuildPlugin (mặc định https://thanhbt.cv khi build)
├── tailwind.config.js                # Cấu hình Tailwind CSS (darkMode: "class")
├── tsconfig.json                     # Cấu hình TypeScript
├── .prettierrc.json                  # Quy tắc format mã nguồn
├── docs/
│   ├── changelog.md                  # Nhật ký nâng cấp & tái cấu trúc
│   ├── design-system.md              # Hồ sơ hệ thống thiết kế thanhbt.cv
│   ├── product.md                    # Định hướng sản phẩm & đối tượng người xem
│   ├── seo-module.md                 # Kiến trúc module SEO, i18n, Theme & Accessibility
│   └── seo-guide.md                  # Hướng dẫn build & khai báo Search Console
├── public/
│   ├── fonts/                        # Font tự host (Archivo + Be Vietnam Pro, hỗ trợ tiếng Việt)
│   ├── images/                       # Ảnh chân dung, giải thưởng BEES TYPE 2025 & ảnh dự án thực tế
│   ├── thanhbt-cv-vi.pdf             # Hồ sơ CV PDF A4 bản Tiếng Việt
│   ├── thanhbt-cv-en.pdf             # Hồ sơ CV PDF A4 bản Tiếng Anh
│   ├── favicon.svg                   # Biểu trưng thanhbt SVG
│   ├── opengraph.jpg                 # Ảnh chia sẻ mạng xã hội 1200×630 cho thanhbt.cv
│   └── robots.txt                    # Quy tắc thu thập dữ liệu cho công cụ tìm kiếm
└── src/
    ├── data/
    │   └── profile.ts                # Hằng số thương hiệu thanhbt, thanhbt.cv, CV PDF & mạng xã hội
    ├── i18n/
    │   ├── types.ts                  # Schema kiểu chặt chẽ đồng bộ 100% giữa VI và EN
    │   ├── vi.ts                     # Bộ nội dung Tiếng Việt
    │   ├── en.ts                     # Bộ nội dung Tiếng Anh
    │   └── index.tsx                 # I18nProvider, useI18n & đồng bộ DOM/meta theo ngôn ngữ
    ├── hooks/
    │   ├── use-theme.ts              # Quản lý chế độ Sáng / Tối & đồng bộ localStorage
    │   └── use-reduced-motion.ts     # Phát hiện tùy chọn giảm chuyển động của hệ điều hành
    ├── components/
    │   ├── layout/
    │   │   ├── Nav.tsx               # Thanh điều hướng cố định, nút Tải CV, skip-link & menu di động
    │   │   ├── LangToggle.tsx        # Nút chuyển đổi ngôn ngữ VI | EN
    │   │   ├── ThemeToggle.tsx       # Nút chuyển đổi giao diện Sáng / Tối
    │   │   └── Footer.tsx            # Chân trang danh mục, tải CV & liên kết mạng xã hội
    │   ├── sections/
    │   │   ├── Hero.tsx              # Bố cục mở đầu đồng trục .wrap + sơ đồ kiến trúc 3D tương tác
    │   │   ├── About.tsx             # Giới thiệu Bùi Trọng Thành (thanhbt), số liệu & thẻ tải CV
    │   │   ├── Skills.tsx            # Ma trận 7 nhóm công nghệ & công cụ kèm logo màu gốc
    │   │   ├── Projects.tsx          # Bộ lọc dự án, ảnh trình duyệt thực tế & khung UI trực tiếp
    │   │   ├── Awards.tsx            # Giải thưởng BEES TYPE 2025 & chứng chỉ FPT Polytechnic
    │   │   └── Contact.tsx           # Kiểm tra biểu mẫu inline, sao chép email & mở Gmail tới contact@thanhbt.cv
    │   ├── three/
    │   │   └── StackScene.tsx        # Cảnh 3D 4 tầng kiến trúc bằng React Three Fiber
    │   └── icons/
    │       ├── SocialIcon.tsx        # Bộ icon SVG mạng xã hội
    │       └── TechIcon.tsx          # Bộ logo vector ngôn ngữ lập trình, framework & công cụ DevOps/AI
    ├── pages/
    │   └── Home.tsx                  # Ghép nối các section của trang chủ
    ├── App.tsx                       # Khởi tạo I18nProvider & trang chính
    └── index.css                     # Design tokens Sáng/Tối & micro-interactions
```
