"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Calendar, FileText, BarChart3, Filter } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { projects } from "@/lib/data/readmeData";

type CategoryFilter = "All" | "Agriculture" | "Dairy" | "Pharmaceutical" | "Food Processing" | "Hospitality" | "Seafood" | "Warehousing";

export default function ProjectsPage() {
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const categories: CategoryFilter[] = [
    "All",
    "Agriculture",
    "Dairy",
    "Pharmaceutical",
    "Food Processing",
    "Hospitality",
    "Seafood",
    "Warehousing"
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "All") return true;
    return p.industry === filter;
  });

  return (
    <div className="w-full bg-[#0F172A] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 bg-grid-pattern border-b border-slate-900">
        <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <ScrollReveal variant="fadeDown">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Our Track Record
            </span>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              Refrigeration Projects <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                That Deliver ROI
              </span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-3xl">
              From apple cold chains in Kashmir to WHO vaccine centers in Pune, review our 10 detailed case studies demonstrating how we eliminate storage loss, meet compliance, and drop energy usage.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. FILTER BAR */}
      <section className="bg-slate-950/40 border-b border-slate-900 py-6 sticky top-[73px] z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400 font-semibold text-xs uppercase tracking-wider">
            <Filter className="w-4 h-4 text-[#00D4FF]" /> Filter Case Studies:
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                  filter === cat
                    ? "bg-[#009DFF] text-white shadow-md shadow-[#009DFF]/20"
                    : "bg-slate-900/40 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CASE STUDIES GRID */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  id={project.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="bg-slate-900/30 border border-slate-800 p-8 rounded-3xl flex flex-col justify-between hover:border-[#009DFF]/40 hover:bg-slate-900/50 transition-all duration-300 relative group scroll-mt-36 premium-border"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#00D4FF]/10 to-transparent blur-md rounded-tr-3xl pointer-events-none" />
                  
                  <div className="flex flex-col gap-5 text-left">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-[#00D4FF] uppercase tracking-widest bg-[#00D4FF]/15 px-3 py-1 rounded-full">
                        {project.industry}
                      </span>
                      <span className="text-slate-500 font-semibold text-xs flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> {project.timeline}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl lg:text-2xl text-white group-hover:text-[#00D4FF] transition-colors leading-snug">
                      {project.title}
                    </h3>

                    {/* Compare Metrics cards */}
                    <div className="grid grid-cols-3 gap-3 bg-[#0b0f19]/80 border border-slate-850 p-5 rounded-2xl">
                      {project.metrics.map((met, mIdx) => (
                        <div key={mIdx} className="flex flex-col text-center">
                          <span className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">{met.label}</span>
                          <span className="text-sm font-black text-white mt-1">{met.after}</span>
                          <span className="text-[9px] text-slate-600 line-through mt-0.5">was {met.before}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2 mt-2">
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-[#009DFF]" /> Business Challenge
                      </span>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {project.challenge}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-slate-900 pt-4">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4 text-[#00D4FF]" /> Solutions & Results
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed mb-3">
                        {project.solution}
                      </p>
                      <div className="flex flex-col gap-2">
                        {project.results.map((res, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00D4FF] shrink-0 mt-0.5" />
                            <span>{res}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. Timeline mapping */}
      <section className="py-24 bg-grid-pattern relative border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/2 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Sourcing Timelines
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Standardized Project Execution Timelines
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              While we custom design all environments, we maintain a predictable framework of execution milestones to ensure audit-ready compliance handovers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
            {[
              { title: "Discovery & Designs", duration: "2 - 4 Weeks", desc: "Site assessments of electrical grid loads, drainage flows, ceiling tolerances, and FSSAI/CDSCO regulatory scoping parameters." },
              { title: "Procurement & Shipping", duration: "2 - 4 Weeks", desc: "Ordering matching compressor frames (Bitzer), automated controllers (Danfoss), and evaporators directly from partner factories." },
              { title: "Installation & Startup", duration: "4 - 8 Weeks", desc: "Airtight PU camlock panel layouts, copper refrigerant plumbing pressure tests, sensor wiring checks, and pull-down testing." }
            ].map((milestone, mIdx) => (
              <ScrollReveal key={mIdx} variant="fadeUp" delay={mIdx * 0.1}>
                <div className="h-full bg-slate-900/30 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-colors premium-border">
                  <div className="flex flex-col gap-3">
                    <span className="text-xs font-bold text-[#00D4FF] uppercase tracking-widest">{milestone.duration}</span>
                    <h3 className="font-display font-bold text-lg text-white mt-1">{milestone.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2">{milestone.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="py-24 bg-grid-pattern relative">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Configure Your Custom Temperature Architecture
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Sizing refrigeration systems requires absolute calculations. Speak with our project designers to draft an initial project layout.
          </p>
          <Link
            href="/contact"
            className="bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all mt-2"
          >
            Connect With Project Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
