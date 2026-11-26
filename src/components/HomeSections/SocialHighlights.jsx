import React from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../Common/SocialIcons";
import HwText from "../Pamidor/HwText";

export default function SocialHighlights() {
  const profiles = [
    {
      name: "GitHub",
      handle: "@Joes005",
      description:
        "Source code, full-stack web applications, backend APIs, and database-driven system architectures.",
      url: "https://github.com/Joes005",
      cta: "VIEW GITHUB PROFILE",
      icon: GithubIcon,
    },
    {
      name: "LinkedIn",
      handle: "Levin Joeshwa X",
      description:
        "Professional background, B.Tech in AI & Data Science, software engineering roles, and industry connections.",
      url: "https://linkedin.com",
      cta: "CONNECT ON LINKEDIN",
      icon: LinkedinIcon,
    },
  ];

  return (
    <section id="highlights" className="w-full bg-canvas py-14 lg:py-20 border-b border-rule relative">
      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-rule">
          <div>
            <div className="font-space text-xs font-bold tracking-widest uppercase text-accent mb-3">
              PUBLIC PROFILES
            </div>
            <h2 className="font-funnel text-3xl sm:text-5xl font-black uppercase text-ink tracking-tight">
              <HwText text="GITHUB &amp; LINKEDIN" flashColor="#D12424" />
            </h2>
          </div>
          <p className="font-serif italic text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-md font-light">
            Explore my open-source repositories, technical work, and professional network.
          </p>
        </div>

        {/* 2-Column Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-rule hover:border-accent transition-all flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-black/[0.05] dark:bg-white/[0.06] border border-rule flex items-center justify-center text-ink group-hover:text-accent transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-funnel text-xl font-bold uppercase text-ink">
                          {profile.name}
                        </h3>
                        <span className="font-space text-xs text-neutral-500">
                          {profile.handle}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-neutral-400 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <p className="font-sans text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {profile.description}
                  </p>
                </div>

                <div className="font-space text-xs font-bold uppercase tracking-wider text-accent">
                  {profile.cta}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

