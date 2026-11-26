import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { 
  ArrowRight, ArrowUpRight, Download, Mail 
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../Common/SocialIcons";
import HwText from "./HwText";
import { usePreloader } from "../../context/PreloaderContext";

export default function PamidorHero() {
  const shouldReduceMotion = useReducedMotion();
  const { heroReady } = usePreloader();

  // Consistent high-end motion easing curve (silky smooth deceleration)
  const easeCubic = [0.22, 1, 0.36, 1];

  const coreExpertise = [
    "Full-Stack Development",
    "Backend Engineering",
    "AI Applications"
  ];

  const technologies = [
    "Java",
    "JavaScript",
    "Python",
    "React.js",
    "Node.js",
    "Express.js",
    "PHP & Laravel",
    "MySQL",
    "MongoDB",
    "PostgreSQL",
    "Spring Boot"
  ];

  const marqueeItems = [
    "LEVIN JOESHWA X — SOFTWARE DEVELOPER",
    "MODERN WEB APPLICATIONS",
    "SCALABLE BACKEND SYSTEMS",
    "AI-POWERED BUSINESS SOLUTIONS",
    "REACT 19 & TAILWIND CSS",
    "JAVA & SPRING BOOT",
    "PYTHON FASTAPI & MACHINE LEARNING",
    "MYSQL 8.0 & ACID INTEGRITY",
    "HIGH-THROUGHPUT SYSTEM ARCHITECTURE"
  ];

  return (
    <section
      id="top"
      className="relative w-full min-h-[100svh] bg-canvas flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-0 overflow-hidden border-b border-rule"
    >
      {/* Main Hero Container */}
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16 my-auto py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 xl:gap-12 items-center">
          {/* Left Column: Text content & Action controls */}
          <div className="lg:col-span-7 z-20 flex flex-col justify-center space-y-5 sm:space-y-6">
            {/* Element 2 — My Name (revealed line by line, unclipped) */}
            <div className="select-none">
              <h1 className="font-funnel font-black text-ink tracking-tight text-[3.2rem] xs:text-[3.8rem] sm:text-[4.6rem] md:text-[5.2rem] lg:text-[5.6rem] xl:text-[6.4rem] leading-[0.88]">
                {/* Line 1: Levin */}
                <div className="overflow-visible pb-1 sm:pb-1.5">
                  <motion.span
                    className="block text-ink"
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.55, ease: easeCubic, delay: 0.14 }}
                  >
                    <HwText text="Levin" flashColor="#D12424" />
                  </motion.span>
                </div>
                {/* Line 2: Joeshwa X */}
                <div className="overflow-visible pt-1 sm:pt-1.5 pb-2">
                  <motion.span
                    className="block text-ink"
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.55, ease: easeCubic, delay: 0.25 }}
                  >
                    <HwText text="Joeshwa X" flashColor="#D12424" />
                  </motion.span>
                </div>
              </h1>
            </div>

            {/* Element 3 & 4 — Hero Headline & Description */}
            <div className="space-y-2.5 sm:space-y-3 text-ink max-w-xl">
              {/* Element 3 — Headline */}
              <motion.h2
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, ease: easeCubic, delay: 0.36 }}
                className="font-funnel text-lg sm:text-xl font-bold text-ink leading-tight"
              >
                Full Stack Developer | Software Engineer
              </motion.h2>

              {/* Element 4 — Description */}
              <motion.p
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5, ease: easeCubic, delay: 0.46 }}
                className="font-serif italic text-neutral-700 dark:text-neutral-300 text-sm sm:text-base font-light leading-relaxed"
              >
                "Building scalable applications and transforming ideas into real-world digital products."
              </motion.p>
            </div>

            {/* Element 5 — Skill Badges with Subtle Stagger */}
            <div className="space-y-2.5 pt-0.5">
              {/* Group 1 — Core Expertise */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {coreExpertise.map((item, idx) => (
                  <motion.span
                    key={item}
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={shouldReduceMotion ? { duration: 0 } : {
                      duration: 0.38,
                      ease: easeCubic,
                      delay: 0.56 + idx * 0.04
                    }}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-[6px] text-xs sm:text-[13px] font-medium text-ink border border-rule bg-black/[0.02] dark:bg-white/[0.04] hover:border-accent hover:text-accent transition-colors cursor-default"
                  >
                    <HwText text={item} flashColor="#D12424" />
                  </motion.span>
                ))}
              </div>

              {/* Group 2 — Technologies */}
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {technologies.map((item, idx) => (
                  <motion.span
                    key={item}
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                    transition={shouldReduceMotion ? { duration: 0 } : {
                      duration: 0.38,
                      ease: easeCubic,
                      delay: 0.56 + (coreExpertise.length + idx) * 0.035
                    }}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-[6px] text-xs sm:text-[13px] font-medium text-ink border border-rule bg-black/[0.02] dark:bg-white/[0.04] hover:border-accent hover:text-accent transition-colors cursor-default"
                  >
                    <HwText text={item} flashColor="#D12424" />
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Element 6 — CTA Buttons with Sequential Reveal */}
            <div className="pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3.5 font-space text-xs font-bold uppercase tracking-wider">
              {/* Button 1: Primary CTA — Explore My Work */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: easeCubic, delay: 0.72 }}
              >
                <Link
                  to="/projects"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-all duration-200 shadow-md font-space text-xs font-bold uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95 shrink-0"
                  aria-label="Explore My Work - Projects Page"
                >
                  <HwText text="Explore My Work" baseColor="currentColor" flashColor="#FFFFFF" />
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              {/* Button 2: Download Resume */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: easeCubic, delay: 0.80 }}
              >
                <Link
                  to="/resume"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-black/[0.04] dark:bg-white/[0.05] border border-rule text-ink hover:border-accent hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95 shrink-0"
                  aria-label="Download Resume"
                >
                  <Download className="w-3.5 h-3.5 text-accent" />
                  <span>Download Resume</span>
                </Link>
              </motion.div>

              {/* Button 3: Secondary CTA — Let's Connect */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: easeCubic, delay: 0.88 }}
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-rule text-ink hover:border-accent hover:text-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-95 shrink-0"
                  aria-label="Let's Connect - Contact Page"
                >
                  <span>Let's Connect</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            </div>

            {/* Element 7 — Social Links */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45, ease: easeCubic, delay: 0.94 }}
              className="pt-0.5 flex flex-wrap items-center gap-x-6 gap-y-2 font-space text-xs text-neutral-600 dark:text-neutral-400 uppercase tracking-widest"
            >
              <a
                href="https://github.com/Joes005"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository Profile - Joes005"
                className="inline-flex items-center gap-1.5 hover:text-accent focus-visible:text-accent focus-visible:outline-none transition-colors duration-200"
              >
                <GithubIcon className="w-3.5 h-3.5 shrink-0" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-1.5 hover:text-accent focus-visible:text-accent focus-visible:outline-none transition-colors duration-200"
              >
                <LinkedinIcon className="w-3.5 h-3.5 shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:levinjoeshwa.dev@gmail.com"
                aria-label="Send Email to levinjoeshwa.dev@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-accent focus-visible:text-accent focus-visible:outline-none transition-colors duration-200 min-w-0"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-accent" />
                <span className="truncate max-w-[230px] sm:max-w-none">LEVINJOESHWA.DEV@GMAIL.COM</span>
              </a>
            </motion.div>
          </div>

          {/* Element 8 — Profile Image (Right Column) */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end w-full">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
              animate={heroReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.7, ease: easeCubic, delay: 0.2 }}
              className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] xl:max-w-[480px] aspect-[4/5] overflow-hidden rounded-2xl select-none border border-rule/60 bg-black/[0.02] dark:bg-white/[0.02]"
            >
              {/* Silhouette Hero Portrait Photo */}
              <img
                src="/images/hero-portrait.webp"
                alt="Levin Joeshwa X - Software Developer and Full Stack Developer"
                width={1232}
                height={1415}
                className="w-full h-full object-cover object-top block"
                loading="eager"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Element 9 — Smooth Horizontal Running Marquee Ticker */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={heroReady ? { opacity: 1 } : { opacity: 0 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.6, ease: easeCubic, delay: 0.85 }}
        className="w-full overflow-hidden border-t border-rule bg-black/[0.02] dark:bg-white/[0.02] py-3.5 select-none"
      >
        <div className="flex whitespace-nowrap animate-marquee">
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-4 mx-5 font-space text-xs font-bold uppercase tracking-widest text-neutral-700 dark:text-neutral-300 hover:text-accent transition-colors cursor-default"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
