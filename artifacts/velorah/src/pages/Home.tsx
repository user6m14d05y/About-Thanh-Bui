import Background3D from "@/components/Background3D";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* 3D Animated Background */}
      <Background3D />

      {/* Subtle gradient vignette overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,8,20,0.65) 100%)",
        }}
      />

      {/* Content layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        {/* Hero Section */}
        <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-32 pb-40 flex-1">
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

          <p
            className="animate-fade-rise-delay mt-8 max-w-xl text-muted-foreground text-base leading-relaxed"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            We're designing tools for deep thinkers, bold creators, and quiet
            rebels. Amid the chaos, we build digital spaces for sharp focus and
            inspired work.
          </p>

          <button
            className="animate-fade-rise-delay-2 liquid-glass rounded-full px-14 py-5 text-base text-foreground mt-12 transition-transform hover:scale-[1.03] cursor-pointer"
            onClick={() => (window.location.href = "/about#contact")}
          >
            Begin Journey
          </button>
        </section>
      </div>
    </div>
  );
}
