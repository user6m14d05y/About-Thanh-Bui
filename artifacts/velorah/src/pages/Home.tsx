import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Background3D from "@/components/Background3D";

const GMAIL_TO = "hello@velorah.studio";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  "Product Design", "Motion & Animation", "Brand Identity",
  "Digital Strategy", "Creative Direction", "UX Research",
  "Web Development", "3D & Visual Art",
];

const services = [
  {
    num: "01", title: "Brand & Identity",
    desc: "We craft visual identities that speak before words do — systems that breathe, adapt, and endure.",
  },
  {
    num: "02", title: "Digital Experiences",
    desc: "Interfaces designed for humans. Fast, focused, and free of noise. Every pixel earns its place.",
  },
  {
    num: "03", title: "Motion & Animation",
    desc: "Movement that feels inevitable, not decorative. We choreograph transitions that tell stories.",
  },
  {
    num: "04", title: "Creative Direction",
    desc: "From brief to final pixel — strategic and aesthetic leadership across every touchpoint.",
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
            Velorah<sup className="text-xs">®</sup>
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
            Begin Journey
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
          Creative Studio · Est. 2024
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
          Where{" "}
          <em className="not-italic text-muted-foreground">dreams</em> rise{" "}
          <em className="not-italic text-muted-foreground">through the silence.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-8 max-w-md text-muted-foreground text-base leading-relaxed"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          We design digital spaces for deep thinkers, bold creators, and quiet rebels.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          onClick={() => scrollTo("#about")}
          className="liquid-glass rounded-full px-12 py-4 text-base text-foreground mt-12 transition-transform hover:scale-[1.03] cursor-pointer"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Explore
        </motion.button>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground/40 tracking-widest uppercase" style={{ fontFamily: "Inter, sans-serif" }}>Scroll</span>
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
                About
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl sm:text-6xl font-normal leading-[0.93] mb-8"
                style={{ fontFamily: "Instrument Serif, serif", letterSpacing: "-1.5px" }}
              >
                We build spaces for{" "}
                <em className="not-italic text-muted-foreground">focused minds</em>{" "}
                and{" "}
                <em className="not-italic text-muted-foreground">bold visions.</em>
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
                Velorah is an independent creative studio at the intersection of design,
                motion, and technology. We partner with thinkers and builders to craft
                digital products that are worth experiencing.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-sm leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                With over six years working across Southeast Asia and Europe, we turn
                complex ideas into clear, compelling digital experiences. Design is our
                language — silence is our method.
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
              What We Do
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-normal mb-16"
              style={{ fontFamily: "Instrument Serif, serif", letterSpacing: "-1.2px" }}
            >
              Our craft, <em className="not-italic text-muted-foreground">refined.</em>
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
                Get In Touch
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl sm:text-5xl font-normal leading-tight mb-6"
                style={{ fontFamily: "Instrument Serif, serif", letterSpacing: "-1.2px" }}
              >
                Let's build something{" "}
                <em className="not-italic text-muted-foreground">worth remembering.</em>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-muted-foreground text-sm leading-relaxed mb-8"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Have a project in mind? Tell us about it. We'll reach back within
                24 hours to schedule a conversation.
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
                    { name: "name", label: "Name", placeholder: "Your name", type: "text" },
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
                    Subject
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-white/25 transition-colors"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-muted-foreground/60 tracking-widest uppercase" style={{ fontFamily: "Inter, sans-serif" }}>
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your project, timeline, and what you're hoping to create..."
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
                    <><span>✓</span><span>Opening Gmail…</span></>
                  ) : (
                    <>
                      <span>Send via Gmail</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </>
                  )}
                </motion.button>
                <p className="text-xs text-muted-foreground/30 text-center" style={{ fontFamily: "Inter, sans-serif" }}>
                  Opens Gmail Compose with your message pre-filled.
                </p>
              </form>
            </motion.div>
          </AnimSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-8 py-8 border-t border-white/5 flex flex-row justify-between items-center max-w-7xl mx-auto">
        <span className="text-lg tracking-tight text-foreground/60" style={{ fontFamily: "Instrument Serif, serif" }}>
          Velorah<sup className="text-xs">®</sup>
        </span>
        <span className="text-xs text-muted-foreground/30" style={{ fontFamily: "Inter, sans-serif" }}>
          © {new Date().getFullYear()} Velorah Studio
        </span>
      </footer>
    </div>
  );
}
