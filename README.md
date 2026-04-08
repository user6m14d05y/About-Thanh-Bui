# Yêu cầu trước:

Cài Node.js (phiên bản 18+) từ nodejs.org
Cài pnpm: mở terminal gõ npm install -g pnpm
Các bước build:

# 1. Giải nén file tar.gz
tar -xzf velorah-website.tar.gz
# 2. Vào thư mục gốc workspace
cd workspace   # hoặc thư mục vừa giải nén
# 3. Cài dependencies
pnpm install
# 4. Chạy development server
cd artifacts/velorah
PORT=5173 BASE_PATH=/ pnpm run dev

Sau đó mở trình duyệt vào http://localhost:5173 là xong.

Nếu muốn build ra file tĩnh để upload lên hosting:

PORT=5173 BASE_PATH=/ pnpm run build

Folder dist/public/ sẽ chứa toàn bộ file HTML/CSS/JS có thể upload lên Netlify, Vercel, hoặc GitHub Pages miễn phí.
