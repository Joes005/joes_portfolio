import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Lenis from "lenis";

import { ThemeProvider } from "./context/ThemeContext";
import { PreloaderProvider, usePreloader } from "./context/PreloaderContext";
import SignaturePreloader from "./components/Preloader/SignaturePreloader";
import PamidorHeader from "./components/Pamidor/PamidorHeader";
import PamidorFooter from "./components/Pamidor/PamidorFooter";
import PamidorCursor from "./components/Pamidor/PamidorCursor";
import ScrollToTop from "./components/Common/ScrollToTop";

// 8 Dedicated Multipage Routes in exact order
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Experience from "./pages/Experience";
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.8,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}

function AppContent() {
  const { showPreloader, onExitStart, onComplete } = usePreloader();

  return (
    <div className="min-h-screen bg-canvas text-ink relative flex flex-col justify-between transition-colors duration-300">
      <SmoothScroll />
      <ScrollToTop />
      <PamidorCursor />

      {/* Signature Preloader - Only renders on initial page load / refresh */}
      {showPreloader && (
        <SignaturePreloader onExitStart={onExitStart} onComplete={onComplete} />
      )}

      {/* Header Navigation with 8 Pages in Order */}
      <PamidorHeader />

      {/* Main Content Area */}
      <div className="flex-grow">
        <Routes>
          {/* 1. Home */}
          <Route path="/" element={<Home />} />

          {/* 2. About Me */}
          <Route path="/about" element={<About />} />

          {/* 3. Skills & Technologies */}
          <Route path="/skills" element={<Skills />} />

          {/* 4. Projects & Project Details */}
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />

          {/* 5. Experience & Education */}
          <Route path="/experience" element={<Experience />} />

          {/* 6. Services */}
          <Route path="/services" element={<Services />} />

          {/* 7. Blog */}
          <Route path="/blog" element={<Blog />} />

          {/* 8. Contact */}
          <Route path="/contact" element={<Contact />} />

          {/* Utility route for Download Resume button */}
          <Route path="/resume" element={<Resume />} />

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* Studio Footer with 8 Pages Directory */}
      <PamidorFooter />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PreloaderProvider>
        <Router>
          <AppContent />
        </Router>
      </PreloaderProvider>
    </ThemeProvider>
  );
}
