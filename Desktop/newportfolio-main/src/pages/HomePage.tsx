import { useEffect } from "react";
import { useOverlayState } from "@heroui/react";
import Navbar from "@/components/Navbar";
import CinematicBackground from "@/components/CinematicBackground";
import CinematicHero from "@/components/CinematicHero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CommandMenu from "@/components/CommandMenu";

export default function HomePage() {
  const commandMenu = useOverlayState();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        commandMenu.toggle();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative min-h-svh text-foreground">
      <CinematicBackground />
      <div className="relative z-10">
      <Navbar onOpenCommandMenu={commandMenu.open} />
      <main>
        <CinematicHero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
      <CommandMenu state={commandMenu} />
      </div>
    </div>
  );
}
