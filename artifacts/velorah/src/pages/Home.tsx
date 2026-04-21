import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Background3D from "@/components/Background3D";

const GMAIL_TO = "buitrongthanh2k5@gmail.com";

const navLinks = [
  { label: "Trang chủ", href: "#home" },
  { label: "Về chúng tôi", href: "#about" },
  { label: "Kỹ năng", href: "#skills" },
  { label: "Liên hệ", href: "#contact" },
];

const skills = [
  "HTML & CSS", "JavaScript", "TypeScript",
  "React", "Vue.js", "PHP",
  "MySQL", "Laravel", "WordPress", "Figma Design"
];

const services = [
  {
    num: "01", title: "Front-end Development",
    desc: "Xây dựng giao diện người dùng tương tác, mượt mà và responsive với HTML, CSS, JavaScript và các framework hiện đại như Vue.js, React.",
  },
  {
    num: "02", title: "Back-end & Database",
    desc: "Phát triển hệ thống máy chủ mạnh mẽ, API và quản lý cơ sở dữ liệu với PHP (Laravel) và MySQL.",
  },
  {
    num: "03", title: "WordPress Development",
    desc: "Thiết kế và phát triển các trang web WordPress tùy chỉnh, dễ dàng quản lý nội dung và tối ưu SEO.",
  },
  {
    num: "04", title: "UI/UX Design",
    desc: "Lên ý tưởng, wireframe và thiết kế giao diện trực quan, thân thiện với người dùng bằng Figma.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

function AnimSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? "show" : "hidden"} className={className}>
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [phase, setPhase] = useState(0);
  const [activeNav, setActiveNav] = useState("home");
  const [navScrolled, setNavScrolled] = useState(false);

  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  // Detect section in view → update phase + active nav
  useEffect(() => {
    const sections = [
      { id: "home", ref: homeRef, phase: 0 },
      { id: "about", ref: aboutRef, phase: 1 },
      { id: "skills", ref: skillsRef, phase: 2 },
      { id: "contact", ref: contactRef, phase: 3 },
    ];

    const observers = sections.map(({ id, ref, phase: p }) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setPhase(p);
            setActiveNav(id);
          }
        },
        { threshold: 0.3 }
      );
      if (ref.current) obs.observe(ref.current);
      return obs;
    });

    const handleScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollTo(href: string) {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(GMAIL_TO)}&su=${encodeURIComponent(form.subject || "Message from Velorah")}&body=${encodeURIComponent(body)}`;
    window.open(url, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <div className="relative text-foreground overflow-x-hidden">
      {/* Fixed 3D background — phase controls its behavior */}
      <Background3D phase={phase} />

      {/* Fixed gradient overlay that shifts per phase */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none transition-all duration-1000"
        style={{
          background: phase === 0
            ? "radial-gradient(ellipse at center, transparent 35%, rgba(0,5,15,0.6) 100%)"
            : "linear-gradient(to bottom, rgba(0,5,15,0.3) 0%, rgba(0,5,15,0.7) 100%)",
        }}
      />

      {/* ── Fixed Navbar ─────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          navScrolled ? "py-4 backdrop-blur-md border-b border-white/[0.05]" : "py-6"
        }`}
        style={{ background: navScrolled ? "rgba(0,5,15,0.6)" : "transparent" }}
      >
        <div className="flex flex-row justify-between items-center px-8 max-w-7xl mx-auto">
          <button
            onClick={() => scrollTo("#home")}
            className="text-2xl tracking-tight text-foreground cursor-pointer"
            style={{ fontFamily: "Instrument Serif, serif" }}
          >
            Bong
          </button>

          <div className="hidden md:flex flex-row items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeNav === link.href.replace("#", "");
              return (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className={`text-sm transition-colors cursor-pointer ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => scrollTo("#contact")}
            className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03] cursor-pointer"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Bắt đầu
          </button>
        </div>
      </nav>

      {/* ── SECTION 1: Hero / Home ───────────────── */}
      <section
        id="home"
        ref={homeRef}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-xs text-muted-foreground tracking-[0.25em] uppercase mb-8"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Web Developer · Est. 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.85, ease: "easeOut" }}
          className="text-5xl sm:text-7xl md:text-8xl font-normal max-w-6xl mx-auto"
          style={{
            fontFamily: "Instrument Serif, serif",
            lineHeight: 0.93,
            letterSpacing: "-2.4px",
          }}
        >
          Nơi{" "}
          <em className="not-italic text-muted-foreground">ước mơ</em> vút bay{" "}
          <em className="not-italic text-muted-foreground">trong tĩnh lặng.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-8 max-w-md text-muted-foreground text-base leading-relaxed"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Mình thiết kế và xây dựng các không gian kỹ thuật số với tư duy sáng tạo, kỹ thuật vững vàng.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          onClick={() => scrollTo("#about")}
          className="liquid-glass rounded-full px-12 py-4 text-base text-foreground mt-12 transition-transform hover:scale-[1.03] cursor-pointer"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Khám phá
        </motion.button>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground/40 tracking-widest uppercase" style={{ fontFamily: "Inter, sans-serif" }}>Cuộn xuống</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── SECTION 2: About ─────────────────────── */}
      <section
        id="about"
        ref={aboutRef}
        className="relative z-10 min-h-screen flex items-center px-8 py-32"
      >
        <div className="max-w-7xl mx-auto w-full">
          <AnimSection className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <motion.p
                variants={fadeUp}
                className="text-xs text-muted-foreground tracking-[0.25em] uppercase mb-6"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Về tôi
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl sm:text-6xl font-normal leading-[0.93] mb-8"
                style={{ fontFamily: "Instrument Serif, serif", letterSpacing: "-1.5px" }}
              >
                Xây dựng những không gian cho{" "}
                <em className="not-italic text-muted-foreground">tư duy sắc bén</em>{" "}
                và{" "}
                <em className="not-italic text-muted-foreground">tầm nhìn táo bạo.</em>
              </motion.h2>
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                {skills.slice(0, 4).map((s) => (
                  <span
                    key={s}
                    className="liquid-glass rounded-full px-3 py-1 text-xs text-muted-foreground"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {s}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right */}
            <div className="flex flex-col gap-5">
              <motion.div
                variants={fadeUp}
                className="liquid-glass rounded-2xl p-1 mb-2"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                <div className="rounded-xl overflow-hidden">
                  <div
                    className="w-full h-48 flex items-center justify-center text-6xl"
                    style={{ background: "rgba(255,255,255,0.02)" }}
                  >
                    ✦
                  </div>
                </div>
              </motion.div>
              <motion.p
                variants={fadeUp}
                className="text-foreground text-base leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Xin chào, mình là Thành Bùi. Một lập trình viên Full-stack đam mê xây dựng các ứng dụng web.
                Mình chuyên môn ở cả mảng Front-end lẫn Back-end, và luôn tìm cách tạo ra những sản phẩm
                hoạt động trơn tru từ giao diện đến máy chủ.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-sm leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Ngoài ra mình cũng có kinh nghiệm thiết kế website qua Figma và phát triển web trên nền tảng WordPress.
                Mình từng thực hiện các dự án học tập lớn tại FPT Polytechnic như dự án DA1-OCEAN, PHP3-TBS và nhiều ứng dụng thực tế khác.
              </motion.p>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── SECTION 3: Skills / Services ─────────── */}
      <section
        id="skills"
        ref={skillsRef}
        className="relative z-10 min-h-screen flex items-center px-8 py-32"
        style={{ background: "rgba(0,5,15,0.4)" }}
      >
        <div className="max-w-7xl mx-auto w-full">
          <AnimSection>
            <motion.p
              variants={fadeUp}
              className="text-xs text-muted-foreground tracking-[0.25em] uppercase mb-4"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Dịch vụ
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-normal mb-16"
              style={{ fontFamily: "Instrument Serif, serif", letterSpacing: "-1.2px" }}
            >
              Kỹ năng, <em className="not-italic text-muted-foreground">đã được mài dũa.</em>
            </motion.h2>

            {/* Skills tags */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-16">
              {skills.map((s) => (
                <span
                  key={s}
                  className="liquid-glass rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-default"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {s}
                </span>
              ))}
            </motion.div>

            {/* Services grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
              {services.map((s) => (
                <motion.div
                  key={s.num}
                  variants={fadeUp}
                  className="group p-8 transition-colors duration-300"
                  style={{ background: "rgba(0,5,15,0.6)" }}
                  whileHover={{ background: "rgba(255,255,255,0.03)" } as never}
                >
                  <span
                    className="text-xs text-muted-foreground/40 tracking-widest"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {s.num}
                  </span>
                  <h3
                    className="text-2xl font-normal mt-3 mb-3 group-hover:text-white transition-colors"
                    style={{ fontFamily: "Instrument Serif, serif" }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-muted-foreground text-sm leading-relaxed"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {s.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── SECTION 4: Contact ───────────────────── */}
      <section
        id="contact"
        ref={contactRef}
        className="relative z-10 min-h-screen flex items-center px-8 py-32"
      >
        <div className="max-w-7xl mx-auto w-full">
          <AnimSection className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Left */}
            <div>
              <motion.p
                variants={fadeUp}
                className="text-xs text-muted-foreground tracking-[0.25em] uppercase mb-6"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Liên hệ
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl sm:text-5xl font-normal leading-tight mb-6"
                style={{ fontFamily: "Instrument Serif, serif", letterSpacing: "-1.2px" }}
              >
                Hãy cùng nhau xây dựng một thứ gì đó{" "}
                <em className="not-italic text-muted-foreground">đáng nhớ.</em>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-sm leading-relaxed mb-8"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Bạn có một dự án trong đầu? Hãy kể cho mình nghe. Mình sẽ phản hồi lại trong vòng
                24 giờ để trao đổi thêm.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-col gap-2">
                <a
                  href={`mailto:${GMAIL_TO}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {GMAIL_TO}
                </a>
                <span className="text-xs text-muted-foreground/30" style={{ fontFamily: "Inter, sans-serif" }}>
                  Ho Chi Minh City, Vietnam
                </span>
              </motion.div>
            </div>

            {/* Right: form */}
            <motion.div variants={fadeUp}>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "name", label: "Tên", placeholder: "Tên của bạn", type: "text" },
                    { name: "email", label: "Email", placeholder: "your@email.com", type: "email" },
                  ].map((f) => (
                    <div key={f.name} className="flex flex-col gap-1.5">
                      <label className="text-xs text-muted-foreground/60 tracking-widest uppercase" style={{ fontFamily: "Inter, sans-serif" }}>
                        {f.label}
                      </label>
                      <input
                        name={f.name}
                        type={f.type}
                        value={form[f.name as keyof typeof form]}
                        onChange={handleChange}
                        required
                        placeholder={f.placeholder}
                        className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-white/25 transition-colors"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-muted-foreground/60 tracking-widest uppercase" style={{ fontFamily: "Inter, sans-serif" }}>
                    Tiêu đề
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Nội dung liên quan đến vấn đề gì?"
                    className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-white/25 transition-colors"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-muted-foreground/60 tracking-widest uppercase" style={{ fontFamily: "Inter, sans-serif" }}>
                    Tin nhắn
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Chia sẻ về dự án, ý tưởng hoặc những gì bạn muốn thực hiện..."
                    className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-white/25 transition-colors resize-none"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="liquid-glass rounded-full px-8 py-4 text-sm text-foreground cursor-pointer mt-1 flex items-center justify-center gap-2"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {sent ? (
                    <><span>✓</span><span>Đang mở Gmail...</span></>
                  ) : (
                    <>
                      <span>Gửi qua Gmail</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </>
                  )}
                </motion.button>
                <p className="text-xs text-muted-foreground/30 text-center" style={{ fontFamily: "Inter, sans-serif" }}>
                  Mở Gmail với nội dung đã điền sẵn.
                </p>
              </form>
            </motion.div>
          </AnimSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-8 py-8 border-t border-white/5 max-w-7xl mx-auto">
        <div className="flex flex-row justify-between items-center">
          <span className="text-lg tracking-tight text-foreground/60" style={{ fontFamily: "Instrument Serif, serif" }}>
            Bong<sup className="text-xs"></sup>
          </span>

          {/* Social Icons */}
          <div className="flex flex-row items-center gap-5">
            {/* GitHub */}
            <a href="https://github.com/user6m14d05y" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground/40 hover:text-foreground transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>

            {/* TikTok */}
            <a href="https://www.tiktok.com/@user6m14d05y" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground/40 hover:text-foreground transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
              </svg>
            </a>

            {/* Facebook */}
            <a href="https://www.facebook.com/05.thanh/" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground/40 hover:text-foreground transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/user6m14d05y/" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground/40 hover:text-foreground transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/05_thanh/" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground/40 hover:text-foreground transition-colors">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>

          <span className="text-xs text-muted-foreground/30" style={{ fontFamily: "Inter, sans-serif" }}>
            © {new Date().getFullYear()} Thành Bùi
          </span>
        </div>
      </footer>
    </div>
  );
}
