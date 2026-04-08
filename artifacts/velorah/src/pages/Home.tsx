export default function Home() {
  const navLinks = [
    { label: "Home", active: true },
    { label: "Studio", active: false },
    { label: "About", active: false },
    { label: "Journal", active: false },
    { label: "Reach Us", active: false },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Fullscreen Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
        src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-mountains-in-cloudy-weather-4809-large.mp4"
      />

      {/* Subtle dark overlay for text readability */}
      <div className="absolute inset-0 z-[1] bg-black/30" />

      {/* Content layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <nav className="relative z-10">
          <div className="flex flex-row justify-between items-center px-8 py-6 max-w-7xl mx-auto">
            {/* Logo */}
            <span
              className="text-3xl tracking-tight text-foreground"
              style={{ fontFamily: "Instrument Serif, serif" }}
            >
              Velorah<sup className="text-xs">®</sup>
            </span>

            {/* Nav links */}
            <div className="hidden md:flex flex-row items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href="#"
                  className={`text-sm transition-colors ${
                    link.active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA button */}
            <button className="liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground transition-transform hover:scale-[1.03] cursor-pointer">
              Begin Journey
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-40 flex-1">
          {/* H1 */}
          <h1
            className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl font-normal max-w-7xl mx-auto"
            style={{
              fontFamily: "Instrument Serif, serif",
              lineHeight: 0.95,
              letterSpacing: "-2.46px",
            }}
          >
            Where{" "}
            <em className="not-italic text-muted-foreground">dreams</em> rise{" "}
            <em className="not-italic text-muted-foreground">
              through the silence.
            </em>
          </h1>

          {/* Subtext */}
          <p className="animate-fade-rise-delay mt-8 max-w-xl text-muted-foreground text-base leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            We're designing tools for deep thinkers, bold creators, and quiet
            rebels. Amid the chaos, we build digital spaces for sharp focus and
            inspired work.
          </p>

          {/* CTA button */}
          <button className="animate-fade-rise-delay-2 liquid-glass rounded-full px-14 py-5 text-base text-foreground mt-12 transition-transform hover:scale-[1.03] cursor-pointer">
            Begin Journey
          </button>
        </section>
      </div>
    </div>
  );
}
