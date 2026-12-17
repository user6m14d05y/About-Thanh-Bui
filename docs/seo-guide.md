# Hướng dẫn lên SEO & Kiểm tra khi Deploy

Tài liệu này hướng dẫn từng bước cách build, kiểm tra, đưa website lên tên miền thật và theo dõi hiệu quả SEO khi xuất bản.

---

## Bước 1: Build bản production kèm tên miền thật (`VITE_SITE_URL`)

Website dùng SPA (React + Vite) kèm plugin `seoBuildPlugin` trong `vite.config.ts`. Khi build lên hosting thật (Vercel, Netlify, Cloudflare Pages, GitHub Pages, VPS/Docker...), hãy truyền biến `VITE_SITE_URL` là **URL chính thức** (có `https://`, không có dấu `/` ở cuối, ví dụ `https://thanhbt.cv`).

### Trên Windows PowerShell

```powershell
$env:VITE_SITE_URL="https://thanhbt.cv"
pnpm run build
```

### Trên Linux / macOS / CI (GitHub Actions, Vercel, Netlify, Docker)

```bash
VITE_SITE_URL=https://thanhbt.cv pnpm run build
```

> **Lưu ý trên Vercel / Netlify / Cloudflare Pages**:
>
> - Build command: `pnpm run build`
> - Output / Publish directory: `dist`
> - Environment Variable: `VITE_SITE_URL = https://thanhbt.cv`

---

## Bước 2: Kiểm tra nhanh sản phẩm sau khi build (`dist/`)

Trước hoặc ngay sau khi xuất bản thư mục `dist/`, kiểm tra 4 điểm sau:

1. **`dist/robots.txt`**:
   - Có `Allow: /`, `Disallow: /api/` và dòng `Sitemap: https://thanhbt.cv/sitemap.xml`.
2. **`dist/sitemap.xml`**:
   - Tồn tại và chứa `<loc>https://thanhbt.cv/</loc>` cùng ngày build `<lastmod>`.
3. **`dist/index.html`**:
   - Có `<link rel="canonical" href="https://thanhbt.cv/" />`.
   - Có `og:url` và `og:image` trỏ tới `https://thanhbt.cv/opengraph.jpg`.
   - JSON-LD `Person` có `"email": "mailto:contact@thanhbt.cv"` và `"@id": "https://thanhbt.cv/#person"`.
4. **Kiểm tra trực tiếp trên URL thật**:
   - Mở `https://thanhbt.cv/robots.txt` → `200 OK`.
   - Mở `https://thanhbt.cv/sitemap.xml` → `200 OK` (XML hợp lệ).
   - Mở `https://thanhbt.cv/?lang=en` → trang hiển thị ngay giao diện Tiếng Anh.

---

## Bước 3: Kiểm tra kỹ thuật bằng Lighthouse & Rich Results

### 3.1. Chạy Lighthouse CLI trên máy (sau khi build)

Khởi chạy preview server:

```powershell
pnpm run preview
```

Mở terminal khác và chạy Lighthouse:

```powershell
npx -y lighthouse http://localhost:5173/ --only-categories=seo,accessibility,best-practices,performance --chrome-flags="--headless=new"
```

Mục tiêu chuẩn: **SEO `100`**, **Accessibility `100`**, **Best Practices `100`**.

### 3.2. Kiểm tra Schema Markup & Open Graph sau khi deploy

- **Google Rich Results Test**: `https://search.google.com/test/rich-results`
- **Schema Markup Validator**: `https://validator.schema.org/`
- **Facebook Sharing Debugger / LinkedIn Post Inspector**: kiểm tra hiển thị thẻ tiêu đề, mô tả và `opengraph.jpg`.

---

## Bước 4: Khai báo lên Google Search Console & Bing Webmaster Tools

1. **Google Search Console** (`https://search.google.com/search-console`):
   - Thêm Property theo **Domain** (xác minh qua DNS TXT) hoặc **URL prefix** (`https://thanhbt.cv/`).
   - Vào **Sitemaps** → gửi `https://thanhbt.cv/sitemap.xml`.
   - Vào **URL Inspection** → kiểm tra `https://thanhbt.cv/` → chọn **Request Indexing**.
2. **Bing Webmaster Tools** (`https://www.bing.com/webmasters`):
   - Đồng bộ trực tiếp từ Google Search Console và nộp `sitemap.xml`.

---

## Bước 5: Bảo trì nội dung song ngữ & SEO dài hạn

- Khi cập nhật hoặc thêm dự án mới, chỉnh đồng thời cả hai file `src/i18n/vi.ts` và `src/i18n/en.ts` kèm ảnh `1600×900` đã nén trong `public/images/`, sau đó đồng bộ danh sách tóm tắt trong thẻ `<noscript>` của `index.html`.
- Giữ cơ chế `React.lazy` và `frameloop="demand"` trong `src/components/three/StackScene.tsx` để phần 3D luôn nhẹ và không ảnh hưởng tới Core Web Vitals.
