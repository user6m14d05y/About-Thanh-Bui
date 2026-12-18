import MossWaterBackground from "@/components/effects/MossWaterBackground";
import FloatingContactDock from "@/components/layout/FloatingContactDock";
import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import About from "@/components/sections/About";
import Awards from "@/components/sections/Awards";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Systems from "@/components/sections/Systems";
import { useTasteRuntime } from "@/hooks/use-taste-runtime";
import { useTheme } from "@/hooks/use-theme";
import { useI18n } from "@/i18n";

export default function Home() {
  const { theme } = useTheme();
  const { locale } = useI18n();

  useTasteRuntime(theme, locale);

  return (
    <>
      <MossWaterBackground theme={theme} />
      <Nav />
      <main id="main" tabIndex={-1} className="relative z-10 outline-none">
        <Hero />
        <Projects />
        <Systems />
        <About />
        <Awards />
        <Contact />
      </main>
      <Footer />
      <FloatingContactDock />
    </>
  );
}
