import { cvFiles, identity } from "@/data/profile";
import type { Dictionary } from "./types";

export const vi: Dictionary = {
  meta: {
    title:
      "thanhbt — Bùi Trọng Thành | Full-stack Web Developer (Laravel, Node.js, Vue/Nuxt, Docker)",
    description:
      "Portfolio của Bùi Trọng Thành (thanhbt.cv) — Lập trình viên Full-stack: Laravel, Node.js/Express, Vue/Nuxt, React, MySQL, Redis, Docker và CI/CD. Đang tìm vị trí thực tập Full-stack / Backend.",
    ogTitle: "thanhbt — Bùi Trọng Thành | Full-stack Web Developer",
    ogDescription:
      "Lập trình viên Full-stack: Laravel, Node.js/Express, Vue/Nuxt, React, MySQL, Redis, Docker và CI/CD tại thanhbt.cv.",
    ogLocale: "vi_VN",
  },
  brand: {
    handle: identity.handle,
    domain: identity.domain,
    fullName: identity.fullName,
    role: identity.role,
  },
  cv: {
    href: cvFiles.vi.href,
    filename: cvFiles.vi.filename,
    shortLabel: "Tải CV",
    downloadCta: "Tải CV (PDF)",
    cardNote: "Hồ sơ A4 1 trang đầy đủ học vấn, kỹ năng và dự án",
  },
  nav: {
    skipToMain: "Bỏ qua, tới nội dung chính",
    mainNavAria: "Điều hướng chính",
    links: {
      projects: "Dự án",
      systems: "Kiến trúc",
      about: "Hồ sơ",
      awards: "Chứng chỉ",
      contact: "Liên hệ",
    },
    contactCta: "Liên hệ",
    openMenu: "Mở menu điều hướng",
    closeMenu: "Đóng menu điều hướng",
    langGroupAria: "Chọn ngôn ngữ",
    switchToVi: "Tiếng Việt",
    switchToEn: "Chuyển sang tiếng Anh (English)",
    themeToLight: "Chuyển sang giao diện sáng",
    themeToDark: "Chuyển sang giao diện tối",
    themeLightTitle: "Giao diện sáng",
    themeDarkTitle: "Giao diện tối",
  },
  hero: {
    eyebrow: "Bùi Trọng Thành · Thực tập Full-stack / Backend · Đắk Lắk & Remote",
    headline: "Xây dựng trọn vẹn ứng dụng web và hạ tầng chạy nó.",
    lead: "Từ giao diện Vue/Nuxt và React, API Laravel và Node.js/Express đến MySQL, Redis, Docker và đường ống CI/CD tự động đưa sản phẩm lên vận hành thực tế.",
    viewProjectsCta: "Xem dự án",
    facts: [
      { value: "5 dự án", label: "Đã dựng & chạy thực tế" },
      { value: "#1 Google", label: "32,6% CTR trên Tech Blog SSR" },
      { value: "4 tầng", label: "UI · API · Dữ liệu · Docker CI/CD" },
    ],
    stageTitle: "Sơ đồ 4 tầng kiến trúc sản phẩm",
    stageSub: "Trỏ hoặc chạm từng tầng để xem công nghệ thực tế",
    layersAria: "Các tầng kiến trúc phần mềm",
    usedInPrefix: "Vận hành trên",
  },
  layers: [
    {
      id: "ui",
      code: "01",
      name: "Giao diện",
      tech: "Vue.js, Nuxt, React, Tailwind CSS",
      usedIn: ["Tech Blog", "OceanSport", "Ocean Fashion"],
    },
    {
      id: "api",
      code: "02",
      name: "API & Nghiệp vụ",
      tech: "Laravel, Express.js, Node.js, PHP",
      usedIn: ["Tech Blog", "OceanSport", "thanhbt Camera", "TBS Mobile"],
    },
    {
      id: "data",
      code: "03",
      name: "Dữ liệu & Cache",
      tech: "MySQL, Redis, MongoDB",
      usedIn: ["Tech Blog", "OceanSport", "thanhbt Camera", "TBS Mobile"],
    },
    {
      id: "infra",
      code: "04",
      name: "Hạ tầng & CI/CD",
      tech: "Docker, Nginx, Caddy, GitHub Actions",
      usedIn: ["Tech Blog", "OceanSport"],
    },
  ],
  projects: {
    heading: "Sản phẩm đã dựng và đưa lên chạy thật.",
    headingMuted:
      "Từ hệ thống CMS SSR đứng #1 Google đến nền tảng thương mại điện tử đối soát thanh toán QR tự động.",
    filterAria: "Lọc dự án theo nhóm",
    filters: {
      all: "Tất cả · 8",
      shipped: "Thực tế · 5",
      design: "UI/UX · 1",
      academic: "Học tập · 2",
    },
    visitLiveCta: "Truy cập",
    archiveHeading: "Danh mục dự án thương mại điện tử & nền tảng",
    opensNewTab: "(mở tab mới)",
    techStackAria: (name) => `Công nghệ của ${name}`,
    items: [
      {
        id: "oceansport",
        name: "OceanSport",
        url: "https://oceansport.pro.vn/",
        role: "Full-stack Developer",
        timeline: "05/2026 – 08/2026",
        status: "Đang chạy thật",
        kind: "production",
        summary:
          "Cửa hàng trang phục thể thao trực tuyến xử lý đặt hàng, phân quyền JWT và tự động đối soát chuyển khoản ngân hàng qua mã QR Sepay theo thời gian thực.",
        points: [
          "Xác thực người dùng và quản trị viên bằng JSON Web Token (JWT).",
          "Tích hợp cổng thanh toán QR Sepay qua API ngân hàng, tự cập nhật đơn ngay khi nhận tiền.",
          "Giao diện Vue.js + Tailwind CSS viết mới hoàn toàn, kiểm thử API qua Postman.",
        ],
        stack: ["Laravel", "Vue.js", "MySQL", "Tailwind CSS", "Docker", "Postman"],
        image: {
          src: "/images/project-oceansport.jpg",
          alt: "Giao diện trang chủ OceanSport với bộ sưu tập giày thể thao và nút Mua ngay",
        },
      },
      {
        id: "tech-blog",
        name: "Personal Tech Blog",
        url: "https://thanhbtdev.id.vn/",
        role: "Full-stack & DevOps",
        timeline: "07/2026 – 08/2026",
        status: "Đang chạy thật",
        kind: "production",
        summary:
          "Hệ thống CMS blog kỹ thuật tự viết hoàn toàn, render phía máy chủ (SSR) kèm bộ Database Migration Engine hỗ trợ rollback và Redis cache tốc độ cao.",
        points: [
          "Tự viết công cụ migration cơ sở dữ liệu hỗ trợ đủ thao tác up, down và rollback.",
          "Đạt Top #1 Google Search cho từ khóa mục tiêu với 32,6% CTR và 40+ độc giả/tuần.",
          "Tự động deploy qua GitHub Actions + Docker Compose, Nginx/Caddy SSL và Cloudflare Turnstile.",
        ],
        stack: [
          "Node.js",
          "Express.js",
          "Nuxt",
          "MySQL",
          "Redis",
          "Docker Compose",
          "Nginx",
          "Caddy",
          "GitHub Actions",
        ],
      },
      {
        id: "forum-sts",
        name: "Forum STS",
        role: "Full-stack / Giao diện",
        status: "Dự án khách hàng",
        kind: "client",
        summary:
          "Diễn đàn chia sẻ kiến thức y khoa với bộ lọc chuyên khoa, thời lượng đọc, bảng tác giả nổi bật và chuyên mục tuyển dụng.",
        points: [
          "Luồng bài viết lọc nhanh theo chuyên khoa y tế, thời lượng đọc và độ mới.",
          "Tương tác thảo luận, lưu bài viết và xếp hạng cây bút đóng góp nổi bật.",
        ],
        stack: ["Vue.js", "Tailwind CSS", "RESTful API"],
        image: {
          src: "/images/project-forum-sts.jpg",
          alt: "Trang danh sách bài viết y khoa trên Forum STS",
        },
      },
      {
        id: "lan-anh-beauty",
        name: "Lan Anh Beauty",
        role: "Thiết kế & Phát triển Web",
        status: "Dự án khách hàng",
        kind: "client",
        summary:
          "Website thương hiệu thẩm mỹ viện trình bày các gói liệu trình chăm sóc da chuyên sâu và đặt lịch hẹn trực tuyến đa kênh.",
        points: [
          "Trải nghiệm mở đầu biên tập sang trọng kèm nút Đặt lịch ngay và bảng liệu trình.",
          "Kết nối tư vấn tức thì qua biểu mẫu hẹn giờ, Facebook, Zalo và TikTok.",
        ],
        stack: ["HTML5", "CSS3", "JavaScript"],
        image: {
          src: "/images/project-lan-anh-beauty.jpg",
          alt: "Giao diện trang chủ thẩm mỹ viện Lan Anh Beauty",
        },
      },
      {
        id: "predator-watch",
        name: "Predator Watch Store",
        role: "Thiết kế UI/UX (Figma)",
        status: "Hệ thống UI/UX",
        kind: "design",
        summary:
          "Hệ thống thiết kế thương mại điện tử đồng hồ trên Figma từ persona, user flow, wireframe đến trọn bộ màn hình Desktop và iPhone 14.",
        points: [
          "Nghiên cứu persona, vẽ sơ đồ hành trình mua hàng và wireframe trước khi lên màu.",
          "Hoàn thiện hệ thống component nút, thẻ sản phẩm, giỏ hàng, thanh toán và hồ sơ.",
        ],
        stack: ["Figma"],
        image: {
          src: "/images/project-figma-predator-watch.jpg",
          alt: "Không gian thiết kế Figma của dự án Predator Watch Store",
        },
      },
      {
        id: "thanhbt-camera",
        name: "thanhbt Camera",
        url: "https://ps46198.thanhbui.click",
        role: "Full-stack Developer",
        timeline: "2026",
        status: "Bản demo trực tuyến",
        kind: "production",
        summary:
          "Ứng dụng thương mại điện tử chuyên doanh thân máy ảnh, ống kính và combo studio theo mô hình MVC Laravel tối ưu truy vấn.",
        points: [
          "Kiến trúc Laravel MVC bảo vệ route, phân quyền và tối ưu truy vấn danh mục thiết bị.",
        ],
        stack: ["Laravel", "MySQL", "JavaScript", "HTML5", "CSS3"],
      },
      {
        id: "ocean-fashion",
        name: "Ocean Fashion",
        role: "Front-end (Nhóm 4 người)",
        timeline: "11/2025 – 12/2025",
        status: "Dự án học tập",
        kind: "academic",
        summary:
          "Website thời trang làm việc nhóm chuẩn quy trình phần mềm: chuyển bản vẽ Figma sang giao diện Vue.js, lọc/CRUD sản phẩm và ghép API Laravel.",
        points: [
          "Chuyển đổi Figma sang giao diện responsive và viết tài liệu đặc tả API cùng nhóm backend.",
        ],
        stack: ["Vue.js", "Laravel", "JavaScript", "Figma", "Git"],
      },
      {
        id: "tbs-mobile",
        name: "TBS Mobile",
        role: "Full-stack Developer",
        timeline: "07/2025 – 08/2025",
        status: "Dự án học tập",
        kind: "academic",
        summary:
          "Cửa hàng bán lẻ điện thoại xây dựng bằng Core PHP và MySQL thuần từ đầu, tái cấu trúc tầng truy vấn để loại bỏ câu lệnh SQL trùng lặp.",
        points: [
          "Thiết kế lược đồ quan hệ MySQL và luồng xử lý máy chủ không phụ thuộc framework.",
        ],
        stack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
      },
    ],
  },
  systems: {
    heading: "Cách một tính năng đi từ mã nguồn lên máy chủ.",
    headingMuted:
      "Xử lý webhook thanh toán an toàn, giảm tải cơ sở dữ liệu bằng Redis và tự động hóa triển khai qua Docker.",
    diffCard: {
      title: "Xác thực chữ ký & đối soát thanh toán tức thì",
      body: "Mỗi webhook ngân hàng đều kiểm tra khóa bảo mật và cập nhật trạng thái đơn hàng trong một giao dịch nguyên tử.",
      comment: "Dùng hằng số thời gian cố định khi kiểm tra webhook token.",
      applyBtn: "Áp dụng bản vá",
      appliedChip: "Đã áp dụng",
    },
    hubCard: {
      title: "Luồng dữ liệu 4 tầng tách biệt rõ ràng",
      body: "Giao diện SSR/SPA gọi qua cổng reverse proxy SSL vào tầng API, kết hợp Redis cache trước khi chạm tới MySQL.",
      aria: "Sơ đồ kết nối giữa Vue/Nuxt, React, Laravel/Express API, Redis, MySQL và Docker",
    },
    pipeCard: {
      title: "Đẩy mã nguồn lên nhánh chính là máy chủ tự cập nhật",
      body: "GitHub Actions tự động kéo mã mới, kiểm tra bản dựng, đóng gói container Docker Compose và cấp chứng chỉ SSL qua Caddy.",
      commitMsg: "Tối ưu Redis cache & migration rollback",
      runningChip: "Đang triển khai",
      passedChip: "Hoàn tất",
    },
  },
  about: {
    statementParts: [
      { text: "Một lập trình viên hiểu cả " },
      { text: "giao diện người dùng, ", accent: true },
      { text: "cấu trúc truy vấn dữ liệu ", accent: false },
      { text: "lẫn container vận hành trên máy chủ ", accent: true },
      { text: "sẽ giúp đội ngũ đưa sản phẩm tới khách hàng nhanh và ổn định hơn." },
    ],
    heading: "Hồ sơ kỹ thuật và nền tảng đào tạo.",
    headingMuted:
      "Sinh viên Lập trình Web tại FPT Polytechnic Tây Nguyên, định hướng gắn bó lâu dài với kỹ thuật hệ thống Full-stack.",
    p1: "Mình là Bùi Trọng Thành (thanhbt). Thay vì chỉ dừng ở bài tập mô phỏng, mình luôn đưa các dự án cá nhân và dự án khách hàng lên môi trường VPS thực tế: tự trỏ tên miền, cấu hình Nginx/Caddy, tối ưu bộ nhớ đệm Redis và theo dõi thứ hạng tìm kiếm trên Google Search Console.",
    p2: "Mình đang tìm kiếm vị trí Thực tập sinh Full-stack hoặc Backend để trực tiếp tham gia phát triển sản phẩm thương mại cùng đội ngũ kỹ sư giàu kinh nghiệm, từng bước tiến tới mục tiêu trở thành Senior Full-stack Engineer.",
    portraitAlt: "Chân dung Bùi Trọng Thành (thanhbt)",
    facts: [
      { label: "Họ và tên", value: "Bùi Trọng Thành" },
      { label: "Đào tạo", value: "FPT Polytechnic Tây Nguyên — Chuyên ngành Lập trình Web" },
      { label: "Khu vực", value: "Đắk Lắk, Việt Nam · Sẵn sàng làm Remote hoặc chuyển nơi làm" },
    ],
    websiteLabel: "Tên miền",
    emailLabel: "Liên hệ",
    stackHeading: "Bảng đặc tả công nghệ sử dụng",
    groups: [
      { label: "Ngôn ngữ", items: ["JavaScript", "TypeScript", "PHP", "Node.js"] },
      {
        label: "Framework & UI",
        items: [
          "Laravel",
          "Express.js",
          "Vue.js",
          "Nuxt",
          "React",
          "Flutter",
          "Tailwind CSS",
          "Bootstrap",
        ],
      },
      { label: "Dữ liệu & Cache", items: ["MySQL", "MongoDB", "Redis"] },
      {
        label: "DevOps & Máy chủ",
        items: ["Docker", "Docker Compose", "WSL Ubuntu", "Nginx", "Caddy"],
      },
      {
        label: "CI/CD & Công cụ",
        items: ["GitHub Actions", "Git", "Postman", "VS Code", "aaPanel", "phpMyAdmin", "HeidiSQL"],
      },
      {
        label: "Quy trình & Bảo mật",
        items: [
          "Figma sang code responsive",
          "RESTful API",
          "Viết tài liệu dự án",
          "Cloudflare Turnstile",
        ],
      },
      {
        label: "Công cụ AI hỗ trợ",
        items: [
          "Claude Code",
          "ChatGPT",
          "OpenAI Codex",
          "Antigravity",
          "Google Gemini",
          "DeepSeek",
        ],
      },
    ],
  },
  awards: {
    heading: "Giải thưởng và chứng chỉ học thuật.",
    headingMuted:
      "Ghi nhận tốc độ thao tác, nền tảng JavaScript nâng cao và kỹ năng quản trị vận hành website tại FPT Polytechnic.",
    items: [
      {
        code: "BEES TYPE 2025",
        name: "Giải Triển Vọng — Cuộc thi gõ phím tốc độ",
        issuer: "FPT Polytechnic Tây Nguyên",
      },
      {
        code: "WEB2064",
        name: "Chứng chỉ Lập trình JavaScript nâng cao",
        issuer: "FPT Polytechnic",
      },
      {
        code: "WEB1023",
        name: "Chứng chỉ Quản trị & Vận hành Website",
        issuer: "FPT Polytechnic",
      },
    ],
    stagePhotoAlt:
      "Thí sinh nhận giải thưởng BEES TYPE 2025 trên sân khấu FPT Polytechnic Tây Nguyên",
    groupPhotoAlt:
      "Giảng viên và thí sinh chụp ảnh lưu niệm tại cuộc thi BEES TYPE 2025 FPT Polytechnic",
  },
  contact: {
    heading: "Trao đổi trực tiếp về vị trí thực tập hoặc dự án.",
    headingMuted:
      "Gửi email nhanh qua biểu mẫu bên cạnh hoặc tải bản CV PDF 1 trang để chuyển tới bộ phận tuyển dụng.",
    locationLine: "Đắk Lắk, Việt Nam · Nhận làm việc từ xa (Remote) hoặc chuyển nơi làm.",
    directEmailLabel: "Địa chỉ email chính thức",
    copyEmailBtn: "Sao chép email",
    copiedEmailLabel: "Đã chép địa chỉ",
    mailtoFallbackBtn: "Mở ứng dụng Mail",
    socialsAria: "Liên kết mạng xã hội",
    opensNewTab: "(mở tab mới)",
    topicLegend: "Chủ đề trao đổi",
    topics: ["Tuyển thực tập", "Xây dựng website", "Hợp tác kỹ thuật"],
    nameLabel: "Tên của bạn",
    namePlaceholder: "Nguyễn Văn A…",
    emailLabel: "Email liên hệ",
    emailPlaceholder: "tuyendung@congty.vn…",
    subjectLabel: "Tiêu đề",
    subjectPlaceholder: "Thực tập sinh Full-stack / Backend…",
    messageLabel: "Nội dung",
    messagePlaceholder: "Chia sẻ vị trí tuyển dụng, quy mô dự án và thời gian dự kiến…",
    errors: {
      nameRequired: "Vui lòng nhập tên của bạn.",
      emailInvalid: "Vui lòng nhập email hợp lệ (có ký tự @ và tên miền).",
      messageRequired: "Vui lòng nhập nội dung tin nhắn.",
      summary: (count) => `Vui lòng kiểm tra lại ${count} trường đang báo đỏ.`,
    },
    submitBtn: "Soạn thư qua Gmail",
    replyTimeNote: "Phản hồi trực tiếp qua email trong vòng 24 giờ.",
    statusSent: "Đã mở cửa sổ Gmail với nội dung điền sẵn. Nhấn Gửi trong Gmail để hoàn tất.",
    defaultSubject: "Liên hệ từ thanhbt.cv",
    mailBodyName: "Người gửi",
    mailBodyEmail: "Email",
  },
  footer: {
    tagline: "Bùi Trọng Thành — Full-stack Web Developer & DevOps triển khai thực tế.",
    navHeading: "Mục lục",
    resourcesHeading: "Hồ sơ & Liên hệ",
    trademarkNote:
      "Tên sản phẩm và biểu trưng công nghệ thuộc quyền sở hữu của từng đơn vị tương ứng.",
    backToTop: "Lên đầu trang",
  },
};
