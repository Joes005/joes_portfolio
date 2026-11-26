import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  ArrowLeft, ArrowRight, CheckCircle2, 
  Database, Server, Activity, GitBranch, 
  Clock, ExternalLink, HelpCircle, ShieldCheck,
  Lock, Layers, Cpu, FileCode2, Terminal, UserCheck
} from "lucide-react";
import { projects } from "../data/projects";
import HwText from "../components/Pamidor/HwText";

export default function ProjectDetails() {
  const { slug } = useParams();

  // Find project by slug, altSlug, or id
  const projectIndex = projects.findIndex(
    (p) => p.slug === slug || p.altSlug === slug || p.id === slug
  );
  const project = projectIndex !== -1 ? projects[projectIndex] : null;

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-24 bg-canvas text-ink">
        <span className="font-space text-xs font-bold uppercase tracking-widest text-accent mb-2">
          ERROR 404 · CASE STUDY
        </span>
        <h1 className="font-funnel text-4xl sm:text-5xl font-black uppercase text-ink mb-4">
          Project Not Found
        </h1>
        <p className="font-serif italic text-neutral-600 dark:text-neutral-400 mb-8 max-w-md">
          The requested engineering case study does not exist or has been relocated.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-space text-xs font-bold uppercase tracking-wider hover:bg-ink hover:text-canvas transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to All Work</span>
        </Link>
      </div>
    );
  }

  // Calculate next project for bottom pagination (cycles through the 5 projects)
  const nextIndex = (projectIndex + 1) % projects.length;
  const nextProject = projects[nextIndex];
  const isCompleted = project.status.toLowerCase().includes("complete");

  return (
    <div className="w-full bg-canvas text-ink pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12 space-y-20">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between pb-6 border-b border-rule">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-space text-xs font-bold text-neutral-500 hover:text-accent uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO ALL PROJECTS</span>
          </Link>

          <div className="flex items-center gap-2 font-space text-xs text-neutral-400">
            <span>PROJECT</span>
            <span>/</span>
            <span className="text-accent font-bold uppercase">{project.title}</span>
          </div>
        </div>

        {/* 1. PROJECT HEADER */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-space font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20">
              {project.category}
            </span>
            <span className="font-space text-xs text-neutral-500 font-semibold">
              YEAR {project.year} • {project.client}
            </span>
            {isCompleted ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-space font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                {project.statusDetail || "Completed"}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-space font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <Clock className="w-3.5 h-3.5" />
                {project.statusDetail || "In Progress (Active Dev)"}
              </span>
            )}
          </div>

          <h1 className="font-funnel text-4xl sm:text-6xl lg:text-7xl font-black uppercase text-ink tracking-tight leading-[0.92]">
            <HwText text={project.title} flashColor="#D12424" />
          </h1>

          <p className="font-space text-base sm:text-xl font-bold uppercase text-neutral-600 dark:text-neutral-300 max-w-4xl">
            {project.tagline}
          </p>

          <p className="font-sans text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-4xl">
            {project.overview || project.description}
          </p>

          {/* Quick links & tags */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-md text-xs font-space font-semibold bg-black/[0.03] dark:bg-white/[0.04] text-neutral-700 dark:text-neutral-300 border border-rule"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 font-space text-xs font-bold uppercase tracking-wider">
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-canvas hover:bg-accent hover:text-white transition-colors"
                >
                  <span>LIVE DEMO</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-rule text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>REPOSITORY</span>
                </a>
              )}
              {!project.links?.live && !project.links?.github && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-rule bg-black/[0.02] dark:bg-white/[0.04] text-neutral-600 dark:text-neutral-400 font-space text-xs font-semibold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span>{project.links?.accessNote || "Private Enterprise Codebase · Commercial NDA"}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 2. BUSINESS PROBLEM & ARCHITECTURAL SOLUTION */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-rule">
            <div>
              <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                BUSINESS DOMAIN &amp; PROBLEM FORMULATION
              </span>
              <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                The Operational Bottlenecks &amp; Engineered Delivery
              </h2>
            </div>
            <Layers className="w-5 h-5 text-accent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 sm:p-10 rounded-3xl bg-black/[0.015] dark:bg-white/[0.025] border border-rule space-y-4">
              <div className="flex items-center gap-2 font-space text-xs font-bold tracking-widest uppercase text-accent">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>THE BUSINESS PROBLEM</span>
              </div>
              <h3 className="font-funnel text-2xl font-bold uppercase text-ink">
                Manual Inefficiencies &amp; Operational Friction
              </h3>
              <p className="font-sans text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-night text-canvas border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-2 font-space text-xs font-bold tracking-widest uppercase text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>THE ARCHITECTURAL SOLUTION</span>
              </div>
              <h3 className="font-funnel text-2xl font-bold uppercase text-white">
                Engineered Solution &amp; System Execution
              </h3>
              <p className="font-sans text-sm text-neutral-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {project.engineeringApproach && (
            <div className="p-6 sm:p-8 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border-l-4 border-accent space-y-2 mt-4">
              <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                ENGINEERING APPROACH &amp; DESIGN PRINCIPLES
              </span>
              <p className="font-sans text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {project.engineeringApproach}
              </p>
            </div>
          )}
        </div>

        {/* 3. SYSTEM ARCHITECTURE BREAKDOWN */}
        {project.systemArchitecture && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-rule">
              <div>
                <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                  TECHNICAL INFRASTRUCTURE
                </span>
                <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                  System Architecture &amp; Execution Topology
                </h2>
              </div>
              <Server className="w-5 h-5 text-accent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-[11px] font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  Frontend Layer
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.systemArchitecture.frontend}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-[11px] font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5" />
                  Backend Engine
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.systemArchitecture.backend}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-[11px] font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" />
                  Relational Storage
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.systemArchitecture.database}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-[11px] font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  Auth &amp; Permissions
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.systemArchitecture.auth}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-[11px] font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" />
                  API Communication
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.systemArchitecture.api}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-[11px] font-bold uppercase tracking-wider text-accent flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Storage &amp; Deployment
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.systemArchitecture.storage} {project.systemArchitecture.deployment}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 4. CORE MODULES & WORKFLOWS */}
        {project.coreModules && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-rule">
              <div>
                <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                  FUNCTIONAL DECOMPOSITION
                </span>
                <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                  Core Modules &amp; Subsystem Responsibilities
                </h2>
              </div>
              <CheckCircle2 className="w-5 h-5 text-accent" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.coreModules.map((mod, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-2xl bg-canvas border border-rule hover:border-accent/50 transition-colors space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-space text-[10px] font-bold uppercase tracking-wider text-accent">
                      MODULE 0{idx + 1}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                  <h3 className="font-funnel text-lg font-bold uppercase text-ink">
                    {mod.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. DATABASE SCHEMA & DATA INTEGRITY */}
        <div className="space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-rule">
            <div>
              <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                DATABASE DESIGN &amp; DATA INTEGRITY
              </span>
              <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                Relational Model, Constraints &amp; Schema Invariants
              </h2>
            </div>
            <Database className="w-5 h-5 text-accent" />
          </div>

          {project.databaseIntegrity && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-black/[0.015] dark:bg-white/[0.025] border border-rule space-y-2">
                <span className="font-space text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                  Core Entities
                </span>
                <p className="font-mono text-xs text-neutral-800 dark:text-neutral-200">
                  {project.databaseIntegrity.entities}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/[0.015] dark:bg-white/[0.025] border border-rule space-y-2">
                <span className="font-space text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                  Relationships
                </span>
                <p className="font-sans text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.databaseIntegrity.relationships}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/[0.015] dark:bg-white/[0.025] border border-rule space-y-2">
                <span className="font-space text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                  Schema Invariants
                </span>
                <p className="font-sans text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.databaseIntegrity.invariants}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-black/[0.015] dark:bg-white/[0.025] border border-rule space-y-2">
                <span className="font-space text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                  Precision &amp; Types
                </span>
                <p className="font-sans text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.databaseIntegrity.precision}
                </p>
              </div>
            </div>
          )}

          {project.schemaSnippet && (
            <div className="rounded-3xl bg-[#0D0D0B] text-neutral-200 border border-white/[0.1] overflow-hidden shadow-2xl">
              <div className="px-6 py-3 border-b border-white/[0.08] bg-black/40 flex items-center justify-between font-space text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-neutral-300">
                    schema-contract.sql
                  </span>
                </div>
                <span>RELATIONAL DDL SPEC</span>
              </div>
              <pre className="p-6 sm:p-8 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-emerald-400 selection:bg-accent selection:text-white">
                <code>{project.schemaSnippet}</code>
              </pre>
            </div>
          )}
        </div>

        {/* 6. SECURITY & ACCESS CONTROL */}
        {project.securityAccess && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-rule">
              <div>
                <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                  AUTHENTICATION &amp; ACCESS CONTROL
                </span>
                <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                  Security Model &amp; Authorization Envelopes
                </h2>
              </div>
              <ShieldCheck className="w-5 h-5 text-accent" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-xs font-bold text-accent uppercase flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  Authentication
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.securityAccess.authentication}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-xs font-bold text-accent uppercase flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  Authorization / RBAC
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.securityAccess.authorization}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-xs font-bold text-accent uppercase flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Scoping / Boundaries
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.securityAccess.tenantBoundaries || project.securityAccess.fieldScoping || project.securityAccess.dataPartitioning}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-canvas border border-rule space-y-2">
                <span className="font-space text-xs font-bold text-accent uppercase flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" />
                  Audit Trail
                </span>
                <p className="font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {project.securityAccess.auditLogging || project.securityAccess.auditTrail}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 7. VERIFIABLE METRICS */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-rule">
            <div>
              <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                VERIFIABLE PERFORMANCE &amp; FIDELITY
              </span>
              <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                Telemetry &amp; Production Benchmarks
              </h2>
            </div>
            <Activity className="w-5 h-5 text-accent" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="p-6 rounded-2xl border border-rule bg-black/[0.015] dark:bg-white/[0.025] space-y-2"
              >
                <span className="font-space text-[10px] sm:text-xs uppercase tracking-wider text-neutral-500 font-semibold block">
                  {m.label}
                </span>
                <div className="font-funnel text-3xl sm:text-4xl font-black text-ink">
                  {m.value}
                </div>
                <span className="inline-block px-2 py-0.5 rounded text-[11px] font-space font-bold bg-accent/10 text-accent">
                  {m.change}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 8. ARCHITECTURE EXECUTION PIPELINE */}
        {project.architectureFlow && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-rule">
              <div>
                <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                  EXECUTION PIPELINE
                </span>
                <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                  Architectural Ingress &amp; Lifecycle Stages
                </h2>
              </div>
              <Server className="w-5 h-5 text-accent" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {project.architectureFlow.map((step) => (
                <div
                  key={step.step}
                  className="p-6 rounded-2xl bg-canvas border border-rule hover:border-accent transition-colors space-y-3 relative group"
                >
                  <div className="font-space text-xs font-mono font-bold text-accent">
                    STAGE {step.step}
                  </div>
                  <h3 className="font-funnel text-base font-bold uppercase text-ink">
                    {step.name}
                  </h3>
                  <p className="font-sans text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 9. ENGINEERING CHALLENGES & TRADE-OFFS */}
        {project.tradeoffs && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-rule">
              <div>
                <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                  ENGINEERING JUDGMENT &amp; DECISIONS
                </span>
                <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                  Architecture Challenges, Trade-Offs &amp; Solutions
                </h2>
              </div>
              <HelpCircle className="w-5 h-5 text-accent" />
            </div>

            <div className="space-y-4">
              {project.tradeoffs.map((item, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-black/[0.015] dark:bg-white/[0.025] border border-rule space-y-3"
                >
                  <h3 className="font-funnel text-lg sm:text-xl font-bold text-ink flex items-start gap-2">
                    <span className="font-space text-xs font-mono text-accent mt-1">D{idx + 1}:</span>
                    <span>{item.question}</span>
                  </h3>
                  <p className="font-sans text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed pl-6 border-l-2 border-accent">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 10. CATEGORIZED TECH STACK */}
        {project.techStack && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-rule">
              <div>
                <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                  TECHNICAL ECOSYSTEM
                </span>
                <h2 className="font-funnel text-2xl sm:text-3xl font-bold uppercase text-ink tracking-tight mt-1">
                  Categorized Technology Stack
                </h2>
              </div>
              <FileCode2 className="w-5 h-5 text-accent" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(project.techStack).map(([category, items]) => (
                <div
                  key={category}
                  className="p-6 rounded-2xl bg-canvas border border-rule space-y-3"
                >
                  <span className="font-space text-xs font-bold uppercase tracking-wider text-accent block">
                    {category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded text-xs font-space font-medium text-neutral-700 dark:text-neutral-300 bg-black/[0.03] dark:bg-white/[0.04] border border-rule"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 11. MY CONTRIBUTIONS & RESULTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {project.contributions && (
            <div className="p-8 sm:p-10 rounded-3xl bg-black/[0.015] dark:bg-white/[0.025] border border-rule space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-rule">
                <span className="font-space text-xs font-bold uppercase tracking-widest text-accent">
                  ENGINEERING CONTRIBUTIONS
                </span>
                <UserCheck className="w-4 h-4 text-accent" />
              </div>
              <h3 className="font-funnel text-2xl font-bold uppercase text-ink">
                Work Performed by Levin Joeshwa
              </h3>
              <ul className="space-y-3 font-sans text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {project.contributions.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.results && (
            <div className="p-8 sm:p-10 rounded-3xl bg-night text-canvas border border-white/[0.08] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.1]">
                <span className="font-space text-xs font-bold uppercase tracking-widest text-emerald-400">
                  VERIFIED OUTCOMES
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="font-funnel text-2xl font-bold uppercase text-white">
                Project Results &amp; Verification Status
              </h3>
              <ul className="space-y-3 font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {project.results.map((r, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-white/[0.1] font-space text-xs text-neutral-400">
                <span>STATUS: </span>
                <span className="text-white font-bold">{project.statusDetail || project.status}</span>
              </div>
            </div>
          )}
        </div>

        {/* 12. NEXT PROJECT NAVIGATION */}
        <div className="pt-12 border-t border-rule flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            to="/projects"
            className="font-space text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-accent transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ALL CASE STUDIES</span>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex items-center gap-3 font-funnel text-xl sm:text-2xl font-bold text-ink hover:text-accent transition-colors uppercase tracking-tight"
          >
            <span>NEXT PROJECT: {nextProject.title}</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
