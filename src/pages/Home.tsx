import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import About from "@/components/sections/About";
import Awards from "@/components/sections/Awards";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useI18n } from "@/i18n";

export default function Home() {
  const { locale } = useI18n();
  useScrollReveal(locale);

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
