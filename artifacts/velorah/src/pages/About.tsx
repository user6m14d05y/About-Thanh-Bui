import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import Background3D from "@/components/Background3D";

const GMAIL_TO = "hello@velorah.studio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const skills = [
  "Product Design",
  "Motion & Animation",
  "Brand Identity",
  "Digital Strategy",
  "Creative Direction",
  "UX Research",
  "Web Development",
  "3D & Visual Art",
];

const services = [
  {
    num: "01",
    title: "Brand & Identity",
    desc: "We craft visual identities that speak before words do — systems that breathe, adapt, and endure.",
  },
  {
    num: "02",
    title: "Digital Experiences",
    desc: "Interfaces designed for humans. Fast, focused, and free of noise. Every pixel earns its place.",
  },
  {
    num: "03",
    title: "Motion & Animation",
    desc: "Movement that feels inevitable, not decorative. We choreograph transitions that tell stories.",
  },
  {
    num: "04",
    title: "Creative Direction",
    desc: "From brief to final pixel — strategic and aesthetic leadership across every touchpoint.",
  },
];

const timeline = [
  { year: "2024", role: "Founder & Creative Director", place: "Velorah Studio" },
  { year: "2022", role: "Senior Product Designer", place: "Arc & Method" },
  { year: "2020", role: "UI/UX Lead", place: "Luminary Digital" },
  { year: "2018", role: "Visual Designer", place: "Studio Noire" },
];

export default function About() {
  const contactRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  // Smooth scroll to #contact if URL has hash
  useEffect(() => {
    if (window.location.hash === "#contact") {
      setTimeout(() => {
        contactRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 400);
    }
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      GMAIL_TO
    )}&su=${encodeURIComponent(form.subject || "Message from Velorah Contact Form")}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground overflow-x-hidden">
      {/* Fixed 3D background for hero */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Background3D />
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,8,20,0.75) 100%)",
          }}
        />
      </div>

      {/* Scrollable content */}
      <div className="relative z-10">
        <Navbar />

        {/* ── Hero intro ─────────────────────────────── */}
        <section className="min-h-[80vh] flex flex-col justify-center px-8 pt-12 pb-24 max-w-7xl mx-auto">
          <Section>
            <motion.p
              variants={fadeUp}
              className="text-sm text-muted-foreground tracking-[0.2em] uppercase mb-6"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              About Velorah
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-7xl md:text-8xl font-normal leading-[0.93] tracking-[-2px] max-w-5xl"
              style={{ fontFamily: "Instrument Serif, serif" }}
            >
              We build spaces for{" "}
              <em className="not-italic text-muted-foreground">
                focused minds
              </em>{" "}
              and{" "}
              <em className="not-italic text-muted-foreground">
                bold visions.
              </em>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-10 max-w-lg text-muted-foreground text-base leading-relaxed"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Velorah is an independent creative studio at the intersection of design,
              motion, and technology. We partner with thinkers and builders to craft
              digital products that are worth experiencing.
            </motion.p>
          </Section>
        </section>

        {/* Solid background for rest of page */}
        <div className="relative bg-background">
          {/* Gradient fade from transparent to solid */}
          <div
            className="absolute top-0 left-0 right-0 h-32 pointer-events-none z-0"
            style={{
              background: "linear-gradient(to bottom, transparent, hsl(201,100%,6%))",
            }}
          />

          {/* ── Profile / Bio ─────────────────────────── */}
          <section className="relative z-10 px-8 py-24 max-w-7xl mx-auto">
            <Section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              {/* Left: avatar + name */}
              <motion.div variants={fadeUp} className="flex flex-col gap-6">
                <div
                  className="w-36 h-36 rounded-2xl liquid-glass flex items-center justify-center text-5xl select-none"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  ✦
                </div>
                <div>
                  <h2
                    className="text-3xl font-normal"
                    style={{ fontFamily: "Instrument Serif, serif" }}
                  >
                    Alex Velorah
                  </h2>
                  <p className="text-muted-foreground text-sm mt-1" style={{ fontFamily: "Inter, sans-serif" }}>
                    Founder & Creative Director · Ho Chi Minh City
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {skills.map((s) => (
                    <span
                      key={s}
                      className="liquid-glass rounded-full px-3 py-1 text-xs text-muted-foreground"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Right: bio text */}
              <motion.div variants={fadeUp} className="flex flex-col gap-6 pt-2">
                <p
                  className="text-foreground text-base leading-relaxed"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  I founded Velorah out of a simple conviction: most digital products are either
                  beautiful but useless, or useful but soulless. The gap between the two is where
                  we work.
                </p>
                <p
                  className="text-muted-foreground text-base leading-relaxed"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  With over six years of experience across product design, brand identity, and
                  motion, I've had the privilege of working with startups, agencies, and founders
                  across Southeast Asia and Europe — helping them turn complex ideas into clear,
                  compelling digital experiences.
                </p>
                <p
                  className="text-muted-foreground text-base leading-relaxed"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  When I'm not deep in a design system, you'll find me studying film, reading
                  philosophy, or chasing the perfect cup of coffee somewhere between Saigon and Tokyo.
                </p>
              </motion.div>
            </Section>
          </section>

          {/* ── Services ──────────────────────────────── */}
          <section className="relative z-10 px-8 py-24 border-t border-border/30 max-w-7xl mx-auto">
            <Section>
              <motion.p
                variants={fadeUp}
                className="text-sm text-muted-foreground tracking-[0.2em] uppercase mb-12"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                What We Do
              </motion.p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/20">
                {services.map((s) => (
                  <motion.div
                    key={s.num}
                    variants={fadeUp}
                    className="group p-8 bg-background hover:bg-white/[0.02] transition-colors duration-300"
                  >
                    <span
                      className="text-xs text-muted-foreground/50 tracking-widest"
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
            </Section>
          </section>

          {/* ── Timeline ──────────────────────────────── */}
          <section className="relative z-10 px-8 py-24 border-t border-border/30 max-w-7xl mx-auto">
            <Section>
              <motion.p
                variants={fadeUp}
                className="text-sm text-muted-foreground tracking-[0.2em] uppercase mb-12"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Experience
              </motion.p>
              <div className="flex flex-col divide-y divide-border/20">
                {timeline.map((item) => (
                  <motion.div
                    key={item.year}
                    variants={fadeUp}
                    className="flex flex-row justify-between items-center py-6 group"
                  >
                    <span
                      className="text-muted-foreground/50 text-sm w-16 shrink-0"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {item.year}
                    </span>
                    <span
                      className="flex-1 text-foreground text-lg font-normal group-hover:text-white transition-colors"
                      style={{ fontFamily: "Instrument Serif, serif" }}
                    >
                      {item.role}
                    </span>
                    <span
                      className="text-muted-foreground text-sm text-right"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {item.place}
                    </span>
                  </motion.div>
                ))}
              </div>
            </Section>
          </section>

          {/* ── Contact Form ──────────────────────────── */}
          <section
            id="contact"
            ref={contactRef}
            className="relative z-10 px-8 py-24 border-t border-border/30"
          >
            <div className="max-w-7xl mx-auto">
              <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  {/* Left: heading */}
                  <motion.div variants={fadeUp}>
                    <p
                      className="text-sm text-muted-foreground tracking-[0.2em] uppercase mb-6"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      Get In Touch
                    </p>
                    <h2
                      className="text-4xl sm:text-5xl font-normal leading-tight mb-6"
                      style={{ fontFamily: "Instrument Serif, serif" }}
                    >
                      Let's build something{" "}
                      <em className="not-italic text-muted-foreground">
                        worth remembering.
                      </em>
                    </h2>
                    <p
                      className="text-muted-foreground text-sm leading-relaxed mb-8"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      Have a project in mind? Tell us about it. We'll reach back within
                      24 hours to schedule a conversation.
                    </p>
                    <div className="flex flex-col gap-3 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
                      <a
                        href={`mailto:${GMAIL_TO}`}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {GMAIL_TO}
                      </a>
                      <span className="text-muted-foreground/40">Ho Chi Minh City, Vietnam</span>
                    </div>
                  </motion.div>

                  {/* Right: form */}
                  <motion.div variants={fadeUp}>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="flex flex-col gap-2">
                          <label
                            className="text-xs text-muted-foreground/70 tracking-widest uppercase"
                            style={{ fontFamily: "Inter, sans-serif" }}
                          >
                            Name
                          </label>
                          <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="Your name"
                            className="bg-white/[0.04] border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-white/30 transition-colors"
                            style={{ fontFamily: "Inter, sans-serif" }}
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label
                            className="text-xs text-muted-foreground/70 tracking-widest uppercase"
                            style={{ fontFamily: "Inter, sans-serif" }}
                          >
                            Email
                          </label>
                          <input
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            placeholder="your@email.com"
                            className="bg-white/[0.04] border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-white/30 transition-colors"
                            style={{ fontFamily: "Inter, sans-serif" }}
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          className="text-xs text-muted-foreground/70 tracking-widest uppercase"
                          style={{ fontFamily: "Inter, sans-serif" }}
                        >
                          Subject
                        </label>
                        <input
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          placeholder="What's this about?"
                          className="bg-white/[0.04] border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-white/30 transition-colors"
                          style={{ fontFamily: "Inter, sans-serif" }}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label
                          className="text-xs text-muted-foreground/70 tracking-widest uppercase"
                          style={{ fontFamily: "Inter, sans-serif" }}
                        >
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          placeholder="Tell us about your project, timeline, and what you're hoping to create..."
                          className="bg-white/[0.04] border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-white/30 transition-colors resize-none"
                          style={{ fontFamily: "Inter, sans-serif" }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="liquid-glass rounded-full px-8 py-4 text-sm text-foreground transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer mt-2 flex items-center justify-center gap-2"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      >
                        {sent ? (
                          <>
                            <span>✓</span>
                            <span>Opening Gmail…</span>
                          </>
                        ) : (
                          <>
                            <span>Send via Gmail</span>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="5" y1="12" x2="19" y2="12"/>
                              <polyline points="12 5 19 12 12 19"/>
                            </svg>
                          </>
                        )}
                      </button>

                      <p
                        className="text-xs text-muted-foreground/40 text-center"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      >
                        Clicking will open Gmail compose in a new tab with your message pre-filled.
                      </p>
                    </form>
                  </motion.div>
                </div>
              </Section>
            </div>
          </section>

          {/* ── Footer ────────────────────────────────── */}
          <footer className="relative z-10 px-8 py-10 border-t border-border/20 max-w-7xl mx-auto flex flex-row justify-between items-center">
            <span
              className="text-xl tracking-tight text-foreground/80"
              style={{ fontFamily: "Instrument Serif, serif" }}
            >
              Velorah<sup className="text-xs">®</sup>
            </span>
            <span
              className="text-xs text-muted-foreground/40"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              © {new Date().getFullYear()} Velorah Studio. All rights reserved.
            </span>
          </footer>
        </div>
      </div>
    </div>
  );
}
