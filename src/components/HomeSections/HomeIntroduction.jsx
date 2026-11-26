import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HwText from "../Pamidor/HwText";

export default function HomeIntroduction() {
  return (
    <section id="introduction" className="w-full bg-canvas py-14 lg:py-20 border-b border-rule relative">
      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Title */}
          <div className="lg:col-span-5 space-y-3">
            <div className="font-space text-xs font-bold tracking-widest uppercase text-accent">
              PROFESSIONAL INTRODUCTION
            </div>
            <h2 className="font-funnel text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-ink tracking-tight leading-[0.95]">
              <HwText text="ABOUT LEVIN" flashColor="#D12424" />
              <br />
              <span className="text-neutral-500 dark:text-neutral-400">
                <HwText text="JOESHWA X." flashColor="#D12424" />
              </span>
            </h2>
          </div>

          {/* Right Column: Concise Bio */}
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 font-sans leading-relaxed">
            <p className="font-serif italic text-lg sm:text-xl text-ink leading-relaxed">
              "I'm a software developer with a B.Tech in Artificial Intelligence and Data Science, focused on building reliable web applications, scalable backend systems, and practical digital products."
            </p>
            <p>
              From multi-branch loan management portals and normalized relational databases to responsive React interfaces and applied AI tools, I bridge clean frontend craft with dependable server-side engineering.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-space text-xs font-bold uppercase tracking-wider text-accent hover:text-ink transition-colors"
              >
                <span>READ FULL BIOGRAPHY</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

