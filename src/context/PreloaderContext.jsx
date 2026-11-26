import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const PreloaderContext = createContext({
  showPreloader: false,
  heroReady: true,
  onExitStart: () => {},
  onComplete: () => {}
});

export function PreloaderProvider({ children }) {
  // Check if user prefers reduced motion
  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  // Track if this session / page instance has completed the initial preloader
  const [hasCompleted, setHasCompleted] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  // heroReady controls when the hero entrance sequence starts
  const [heroReady, setHeroReady] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (e) => {
      setIsReducedMotion(e.matches);
      if (e.matches) {
        setHasCompleted(true);
        setHeroReady(true);
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  // Called when preloader starts Phase 4 exit (~1200ms)
  const handleExitStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  // Called when preloader finishes Phase 5 exit (~1550ms)
  const handleComplete = useCallback(() => {
    setHasCompleted(true);
    setHeroReady(true);
  }, []);

  return (
    <PreloaderContext.Provider
      value={{
        showPreloader: !hasCompleted && !isReducedMotion,
        heroReady: hasCompleted || heroReady || isReducedMotion,
        onExitStart: handleExitStart,
        onComplete: handleComplete
      }}
    >
      {children}
    </PreloaderContext.Provider>
  );
}

export function usePreloader() {
  return useContext(PreloaderContext);
}
