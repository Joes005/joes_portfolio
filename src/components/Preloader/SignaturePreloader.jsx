import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Minimal Signature Preloader
 * 
 * Visual Identity:
 * - Light Mode: Warm cream canvas background (#F5F2EB), bold dark 'LJ' initials, thin red accent line (#D12424)
 * - Dark Mode: Deep black canvas background (#0A0A0A), bold crisp white 'LJ' initials, thin red accent line (#D12424)
 * 
 * Animation Sequence:
 * - Phase 1 (0–300 ms): Centered composition appears immediately on canvas background
 * - Phase 2 (300–650 ms): Signature 'LJ' initials reveal via subtle opacity + scale transition
 * - Phase 3 (650–1100 ms): Thin red accent line smoothly expands horizontally beneath initials
 * - Phase 4 (1100–1500 ms): Initials and line fade out gently; preloader container begins smooth exit
 * - Phase 5 (1200–1800 ms): Landing page hero content starts revealing as preloader container exits
 */
export default function SignaturePreloader({ onExitStart, onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // If user prefers reduced motion, bypass immediately
    if (shouldReduceMotion) {
      onExitStart?.();
      onComplete?.();
      return;
    }

    // Sequence timers carefully mapped to the specified animation phases
    // Phase 1 -> 2: Signature reveal at 300ms
    const t1 = setTimeout(() => {
      setPhase(1);
    }, 300);

    // Phase 2 -> 3: Progress indicator expansion at 650ms
    const t2 = setTimeout(() => {
      setPhase(2);
    }, 650);

    // Phase 3 -> 4: Initials & line fade out at 1100ms
    const t3 = setTimeout(() => {
      setPhase(3);
    }, 1100);

    // Phase 4: Container starts exit and triggers hero reveal at 1200ms
    const t4 = setTimeout(() => {
      setPhase(4);
      onExitStart?.();
    }, 1200);

    // Phase 5: Complete unmount at 1550ms
    const t5 = setTimeout(() => {
      setPhase(5);
      onComplete?.();
    }, 1550);

    // StrictMode cleanup: clear all timers on unmount
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [shouldReduceMotion, onExitStart, onComplete]);

  if (shouldReduceMotion || phase >= 5) {
    return null;
  }

  const easeSmooth = [0.22, 1, 0.36, 1];

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-canvas text-ink select-none overflow-hidden transition-colors duration-300 ${
        phase >= 4 ? "pointer-events-none" : ""
      }`}
      initial={{ opacity: 1 }}
      animate={{ opacity: phase >= 4 ? 0 : 1 }}
      transition={{ duration: 0.35, ease: easeSmooth }}
    >
      <div className="relative flex flex-col items-center justify-center">
        {/* Typographic Monogram LJ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{
            opacity: phase >= 3 ? 0 : phase >= 1 ? 1 : 0,
            scale: phase >= 3 ? 0.98 : phase >= 1 ? 1 : 0.94,
          }}
          transition={{
            opacity: {
              duration: phase >= 3 ? 0.25 : 0.35,
              ease: easeSmooth,
            },
            scale: {
              duration: phase >= 3 ? 0.25 : 0.35,
              ease: easeSmooth,
            },
          }}
          className="font-funnel font-black text-6xl sm:text-7xl md:text-8xl tracking-tight leading-none text-ink"
        >
          LJ
        </motion.div>

        {/* Thin Red Accent Progress Indicator */}
        <div className="relative w-12 sm:w-16 h-[2px] mt-4 sm:mt-5 overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.12]">
          <motion.div
            className="absolute inset-y-0 left-0 bg-accent rounded-full w-full"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{
              scaleX: phase >= 2 ? 1 : 0,
              opacity: phase >= 3 ? 0 : 1,
            }}
            transition={{
              scaleX: {
                duration: 0.45,
                ease: [0.25, 0.1, 0.25, 1],
              },
              opacity: {
                duration: 0.2,
              },
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
