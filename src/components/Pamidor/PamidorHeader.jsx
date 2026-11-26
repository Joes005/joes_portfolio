import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { usePreloader } from "../../context/PreloaderContext";
import { Sun, Moon, ArrowUpRight } from "lucide-react";

export default function PamidorHeader() {
  const { isDark, toggleTheme } = useTheme();
  const { heroReady } = usePreloader();
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverDark, setIsOverDark] = useState(false);
  const location = useLocation();

  // Scroll & background color detection for dynamic header styling
  useEffect(() => {
    const checkThemeAndScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);

      if (isDark) {
        setIsOverDark(true);
        return;
      }

      // Check which section is directly behind the header
      const darkSections = document.querySelectorAll(
        '.bg-night, [data-nav-theme="dark"], #studio-footer, #contact, [data-cursor-invert="true"]'
      );

      let overDark = false;
      for (const el of darkSections) {
        const rect = el.getBoundingClientRect();
        // If the dark section overlaps the header zone (viewport top to ~60px)
        if (rect.top <= 55 && rect.bottom >= 20) {
          overDark = true;
          break;
        }
      }
      setIsOverDark(overDark);
    };

    checkThemeAndScroll();

    window.addEventListener("scroll", checkThemeAndScroll, { passive: true });
    window.addEventListener("resize", checkThemeAndScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", checkThemeAndScroll);
      window.removeEventListener("resize", checkThemeAndScroll);
    };
  }, [isDark, location.pathname]);

  // Navigation Links in exact user-specified order (Home via brand, Contact via Let's Talk)
  const navLinks = [
    { label: "About", to: "/about" },
    { label: "Skills", to: "/skills" },
    { label: "Projects", to: "/projects" },
    { label: "Experience", to: "/experience" },
    { label: "Services", to: "/services" },
    { label: "Blog", to: "/blog" },
  ];

  const isCurrentPage = (to) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  // Connect "Let's Talk" to the Contact section on home or navigate to contact page
  const handleContactClick = (e) => {
    const contactElem = document.getElementById("contact");
    if (contactElem && location.pathname === "/") {
      e.preventDefault();
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Scroll smoothly to top on brand click
  const handleBrandClick = (e) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
      animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isOverDark
            ? "bg-[#0D0D0B]/90 backdrop-blur-md py-2.5 sm:py-3 border-b border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
            : "bg-[#F5F2EB]/90 backdrop-blur-md py-2.5 sm:py-3 border-b border-[#DCD8CF]/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
          : "bg-transparent py-3 sm:py-4 lg:py-5"
      }`}
    >
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Left Side — Personal Brand Wordmark with Adaptive Contrast */}
        <Link
          to="/"
          onClick={handleBrandClick}
          className={`group font-sans text-base sm:text-lg md:text-xl font-semibold tracking-tight transition-colors duration-200 select-none shrink-0 ${
            isOverDark ? "text-white hover:text-accent" : "text-[#0A0A0A] hover:text-accent"
          }`}
          aria-label="Levin Joeshwa - Back to top"
        >
          <span>Levin Joeshwa</span>
        </Link>

        {/* Center — Desktop / Tablet Rounded Navigation Container */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden md:flex items-center gap-1 lg:gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-sm transition-colors duration-200 ${
            isOverDark
              ? "bg-white/[0.08] border border-white/[0.12] shadow-inner"
              : "bg-black/[0.04] border border-[#DCD8CF] shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
          }`}
        >
          {navLinks.map((item) => {
            const active = isCurrentPage(item.to);
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`px-3 py-1 text-xs lg:text-sm font-sans font-medium transition-colors duration-200 relative rounded-full ${
                  active
                    ? "text-accent font-semibold"
                    : isOverDark
                    ? "text-neutral-300 hover:text-white"
                    : "text-neutral-700 hover:text-accent"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Side — [Let's Talk ↗] & Theme Switcher with Adaptive Styling */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* [Let's Talk ↗] Button */}
          <Link
            to="/contact"
            className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs font-sans font-semibold transition-all duration-200 shadow-sm group active:scale-95 ${
              isOverDark
                ? "bg-white text-neutral-900 hover:bg-accent hover:text-white"
                : "bg-neutral-900 text-white hover:bg-accent"
            }`}
            aria-label="Contact Levin Joeshwa"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {/* Dark / Light Theme Toggle Switch */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`p-2 rounded-full border transition-colors duration-200 active:scale-95 ${
              isOverDark
                ? "border-white/20 text-neutral-200 hover:border-accent hover:text-accent"
                : "border-[#DCD8CF] text-neutral-700 hover:border-accent hover:text-accent"
            }`}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400 rotate-0 transition-transform duration-200 hover:rotate-45" />
            ) : (
              <Moon className={`w-4 h-4 transition-transform duration-200 hover:-rotate-12 ${isOverDark ? "text-neutral-200" : "text-neutral-700"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Container */}
      <div className="md:hidden w-full px-4 pt-1.5 pb-0.5">
        <nav
          aria-label="Mobile Navigation"
          className={`mx-auto flex items-center justify-between sm:justify-center gap-1 sm:gap-2 max-w-sm px-2.5 py-1 rounded-full backdrop-blur-sm overflow-x-auto no-scrollbar transition-colors duration-200 ${
            isOverDark
              ? "bg-white/[0.08] border border-white/[0.12]"
              : "bg-black/[0.04] border border-[#DCD8CF]"
          }`}
        >
          {navLinks.map((item) => {
            const active = isCurrentPage(item.to);
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`px-2 py-1 text-[11px] sm:text-xs font-sans whitespace-nowrap rounded-full transition-colors duration-200 ${
                  active
                    ? "text-accent font-semibold"
                    : isOverDark
                    ? "text-neutral-300 hover:text-white"
                    : "text-neutral-600 hover:text-accent"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </motion.header>
  );
}
