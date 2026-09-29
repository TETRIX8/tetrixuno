import { useEffect } from "react";
import Nav from "./components/Nav";
import Companion from "./components/Companion";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Stats from "./components/Stats";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

/* global scroll-reveal: observes .rv nodes, re-scans on DOM changes (filters etc.) */
function useGlobalReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    const observeAll = () => {
      document.querySelectorAll(".rv:not(.is-in)").forEach((el) => io.observe(el));
    };
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

export default function App() {
  useGlobalReveal();

  return (
    <div className="relative min-h-screen bg-void text-mist selection:bg-acid">
      <div className="noise-overlay" aria-hidden="true" />
      <Companion />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
