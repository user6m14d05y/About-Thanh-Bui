# thanhbt.cv — Bùi Trọng Thành | Full-stack Web Developer

Website portfolio chính thức tại **[thanhbt.cv](https://thanhbt.cv)** của **Bùi Trọng Thành (`thanhbt`)** — Full-stack Web Developer, xây dựng bằng **React 19, TypeScript, Vite, Tailwind CSS**, **React Three Fiber (Three.js)** và bộ WebGL/UI runtime **tasteskill 2.5.1**.

- **Ngôn ngữ thiết kế**: _Editorial Software Architecture_ (`x.ai` / `figma.com` craft bar) — nền đá ấm `#f3f3f0` (Light) & obsidian `#08090a` (Dark), chữ tiêu đề `weight 500` sắc nét, nút hành động màu mực đặc (`--action`), các khung nền shader WebGL (`fx.js`) được bake ra canvas 2D độ nét 2× DPR rồi giải phóng ngữ cảnh GPU ngay lập tức, kết hợp các mảnh UI kỹ thuật sống (`terminal-run`, `diff-review`, `pipeline-board`).
- **Đa ngôn ngữ (`i18n`)**: Hỗ trợ đầy đủ **Tiếng Việt (`VI`)** và **Tiếng Anh (`EN`)**, chuyển đổi tức thì trên thanh điều hướng hoặc qua `?lang=en` / `?lang=vi`, tự đồng bộ `<html lang>`, `<title>`, Open Graph, mảnh UI tương tác và bản **CV PDF A4 1 trang** tải về theo đúng ngôn ngữ đang xem (`/thanhbt-cv-vi.pdf` & `/thanhbt-cv-en.pdf`).
- **Sơ đồ 3D & Moment cuộn trang**: Mô hình 3D trực giao 4 tầng kiến trúc (`01 Giao diện` → `02 Backend & API` → `03 Cơ sở dữ liệu` → `04 Hạ tầng & CI/CD`) tải lười (`React.lazy`), chạy `frameloop="demand"`, kết hợp hiệu ứng cuộn chiếu sáng từng từ (`word-highlight`) ở phần tư duy kỹ thuật và tôn trọng `prefers-reduced-motion`.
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
│   ├── fonts/                        # Font WOFF2 tự host (Be Vietnam Pro + JetBrains Mono + Archivo)
│   ├── images/                       # Chân dung thanhbt-portrait.jpg, BEES TYPE 2025 & ảnh dự án thực tế
│   ├── taste/                        # Runtime WebGL shader (fx.js) & mảnh UI kỹ thuật (ui.js, cards.css)
│   ├── thanhbt-cv-vi.pdf             # Hồ sơ CV PDF A4 1 trang bản Tiếng Việt
│   ├── thanhbt-cv-en.pdf             # Hồ sơ CV PDF A4 1 trang bản Tiếng Anh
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
    │   ├── use-taste-runtime.ts      # Kết nối vòng đời React (theme/locale/filter) với fx.js & ui.js
    │   ├── use-theme.ts              # Quản lý chế độ Sáng / Tối & đồng bộ localStorage
    │   └── use-reduced-motion.ts     # Phát hiện tùy chọn giảm chuyển động của hệ điều hành
    ├── components/
    │   ├── layout/
    │   │   ├── Nav.tsx               # Thanh điều hướng tối giản 64px, nút Tải CV, skip-link & menu di động
    │   │   ├── LangToggle.tsx        # Công tắc chuyển ngôn ngữ VI | EN dạng segmented control
    │   │   ├── ThemeToggle.tsx       # Nút chuyển đổi giao diện Sáng / Tối
    │   │   └── Footer.tsx            # Chân trang danh mục & chữ lớn thanhbt.cv tràn lề .wrap
    │   ├── sections/
    │   │   ├── Hero.tsx              # Chữ mở đầu word-rise + sân khấu shader 3D 4 tầng kiến trúc
    │   │   ├── Projects.tsx          # Bento bất đối xứng 7/5 (kèm terminal-run), lưới ảnh & bảng ledger 1px
    │   │   ├── Systems.tsx           # Mảnh diff-review, sơ đồ SVG luồng 4 tầng & bảng CI/CD pipeline-board
    │   │   ├── About.tsx             # Moment cuộn word-highlight, chân dung 4:5, tải CV & đặc tả công nghệ
    │   │   ├── Awards.tsx            # Dải nền tối .ground-inverse trưng bày BEES TYPE 2025 & chứng chỉ
    │   │   └── Contact.tsx           # Kiểm tra biểu mẫu inline, sao chép contact@thanhbt.cv & mở Gmail
    │   ├── three/
    │   │   └── StackScene.tsx        # Cảnh 3D trực giao 4 tầng kiến trúc bằng React Three Fiber
    │   └── icons/
    │       ├── SocialIcon.tsx        # Bộ icon SVG mạng xã hội
    │       └── TechIcon.tsx          # Bộ logo vector ngôn ngữ lập trình, framework & công cụ DevOps/AI
    ├── pages/
    │   └── Home.tsx                  # Khởi tạo useTasteRuntime & ghép nối toàn bộ các section
    ├── App.tsx                       # Khởi tạo I18nProvider & trang chính
    └── index.css                     # Design tokens nền đá ấm / obsidian & quy tắc typography / tương tác
```
