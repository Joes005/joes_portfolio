import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, BookOpen } from "lucide-react";
import HwText from "../components/Pamidor/HwText";

const articles = [
  {
    id: "acid-transactions-loan-ledger",
    category: "Backend & Databases",
    title: "Designing Zero-Drift Loan Ledgers with MySQL Row-Level Locking",
    date: "Oct 2026",
    readTime: "6 min read",
    summary:
      "How pessimistic locking (SELECT ... FOR UPDATE) and normalized double-entry schemas prevent concurrent balance drift across multi-branch financial portals.",
    tags: ["MySQL 8.0", "ACID", "Laravel", "Backend"],
    relatedProject: "/projects/loan-management-system",
  },
  {
    id: "multi-warehouse-inventory-states",
    category: "System Architecture",
    title: "Modeling In-Transit Holding States for Multi-Warehouse Inventory",
    date: "Sep 2026",
    readTime: "5 min read",
    summary:
      "Why simple quantity updates break during inter-warehouse transfers, and how immutable stock movement ledgers keep physical and digital counts aligned.",
    tags: ["Node.js", "PostgreSQL", "State Machines"],
    relatedProject: "/projects/inventory-management-system",
  },
  {
    id: "react-performance-real-world-dashboards",
    category: "Frontend Engineering",
    title: "Keeping Data-Heavy React Dashboards Fast Without Over-Engineering",
    date: "Aug 2026",
    readTime: "4 min read",
    summary:
      "Practical patterns for pagination, derived state, and clean component boundaries when building admin portals for schools, tax workflows, and operations.",
    tags: ["React.js", "JavaScript", "Tailwind CSS"],
    relatedProject: "/projects/school-erp",
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Backend & Databases", "System Architecture", "Frontend Engineering"];

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="w-full bg-canvas text-ink pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12 space-y-16">
        {/* Page Hero */}
        <div className="border-b border-rule pb-12 space-y-6">
          <div className="font-space text-xs font-bold tracking-widest uppercase text-accent">
            BLOG &amp; TECHNICAL WRITING
          </div>

          <h1 className="font-funnel text-4xl sm:text-6xl lg:text-7xl font-black uppercase text-ink tracking-tight leading-[0.92]">
            <HwText text="ENGINEERING NOTES" flashColor="#D12424" />
            <br />
            <span className="text-neutral-500 dark:text-neutral-400">
              <HwText text="&amp; ARCHITECTURE." flashColor="#D12424" />
            </span>
          </h1>

          <p className="font-serif italic text-lg sm:text-2xl text-neutral-600 dark:text-neutral-300 max-w-3xl font-light leading-relaxed">
            Practical notes on full-stack development, relational database design, and lessons learned while building production software.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-rule">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg font-space text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? "bg-accent text-white shadow-sm"
                    : "bg-black/[0.03] dark:bg-white/[0.04] text-neutral-600 dark:text-neutral-400 hover:text-ink border border-rule"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="flex flex-col justify-between p-7 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-rule hover:border-accent/50 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-space text-neutral-500">
                  <span className="text-accent font-bold uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>

                <h2 className="font-funnel text-2xl font-bold text-ink leading-snug">
                  {article.title}
                </h2>

                <p className="font-sans text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {article.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded text-[11px] font-space font-medium bg-black/[0.04] dark:bg-white/[0.05] text-neutral-700 dark:text-neutral-300 border border-rule"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-rule flex items-center justify-between font-space text-xs">
                <div className="flex items-center gap-4 text-neutral-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {article.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <Link
                  to={article.relatedProject}
                  className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-accent hover:text-ink transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-8 sm:p-12 rounded-3xl bg-night text-white border border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 font-space text-xs font-bold uppercase tracking-widest text-accent">
              <BookOpen className="w-4 h-4" />
              <span>WANT TO DISCUSS AN ARCHITECTURE TOPIC?</span>
            </div>
            <h3 className="font-funnel text-2xl sm:text-4xl font-black uppercase tracking-tight">
              Let's Talk Engineering.
            </h3>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-white hover:bg-white hover:text-night font-space text-xs font-bold uppercase tracking-wider transition-all shrink-0"
          >
            <span>GET IN TOUCH</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

