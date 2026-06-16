"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Calendar, FileText, BarChart3, Filter, ChevronRight, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import InteractiveProcess from "@/components/ui/InteractiveProcess";
import StatCounter from "@/components/ui/StatCounter";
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
    return p.industry.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="w-full bg-white text-slate-800 overflow-hidden">
      
      {/* 1. HERO SECTION WITH BREADCRUMB */}
      <section className="bg-slate-50 pt-8 pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Link href="/" className="hover:text-primary-blue transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-600">Case Studies</span>
            </div>

            <ScrollReveal variant="fadeUp">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-dark-navy leading-tight tracking-tight">
                Our Commissioned <br />
                <span className="text-primary-blue">Projects</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Explore our documented case studies across agriculture cooperatives, vaccine cold chains, and seafood processing plants demonstrating raw operational results.
              </p>
            </ScrollReveal>
          </div>

          {/* Right: Mechanical machinery photo frame */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="scaleIn" delay={0.2}>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-lg relative">
                <div className="w-full aspect-video bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-center items-center p-6 relative overflow-hidden">
                  <div className="absolute inset-0 map-grid-pattern opacity-30 pointer-events-none" />
                  
                  {/* Condensing unit diagram */}
                  <svg viewBox="0 0 100 60" className="w-24 h-24 text-primary-blue mb-2">
                    <rect x="5" y="15" width="40" height="30" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="55" y="15" width="40" height="30" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="45" y1="30" x2="55" y2="30" stroke="currentColor" strokeWidth="1" />
                    <circle cx="25" cy="30" r="6" fill="none" stroke="currentColor" strokeWidth="1" />
                    <circle cx="75" cy="30" r="6" fill="none" stroke="currentColor" strokeWidth="1" />
                  </svg>
                  
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Bitzer Compressor Sourcing Pack</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. FILTER BAR */}
      <section className="bg-slate-50 border-b border-slate-200 py-5 sticky top-[60px] md:top-[103px] z-30 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-700 font-bold text-xs uppercase tracking-wider">
            <Filter className="w-4 h-4 text-primary-blue" /> Filter Projects:
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                  filter === cat
                    ? "bg-primary-blue text-white shadow-md shadow-primary-blue/15"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-350 hover:text-dark-navy"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CASE STUDIES GRID (8 items) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  id={project.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl flex flex-col justify-between hover:border-primary-blue hover:bg-white transition-all duration-300 relative group scroll-mt-40 shadow-sm"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-blue/5 to-transparent blur-md rounded-tr-3xl pointer-events-none" />
                  
                  <div className="flex flex-col gap-4.5 text-left">
                    <div className="flex justify-between items-center gap-3">
                      <span className="text-[10px] font-bold text-primary-blue uppercase tracking-widest bg-primary-blue/5 border border-primary-blue/10 px-3 py-1 rounded-full">
                        {project.industry}
                      </span>
                      <span className="text-slate-400 font-bold text-xs flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" /> {project.timeline}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-dark-navy leading-snug">
                      {project.title}
                    </h3>

                    {/* Compare Metrics Cards */}
                    <div className="grid grid-cols-3 gap-3 bg-white border border-slate-200/60 p-4 rounded-xl shadow-inner">
                      {project.metrics.map((met, mIdx) => (
                        <div key={mIdx} className="flex flex-col text-center">
                          <span className="text-[9px] text-slate-500 uppercase tracking-wider font-bold">{met.label}</span>
                          <span className="text-xs font-black text-dark-navy mt-1">{met.after}</span>
                          <span className="text-[9px] text-slate-400 line-through mt-0.5">was {met.before}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2 mt-1">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-700 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-primary-blue" /> Business Challenge
                      </span>
                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                        {project.challenge}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-slate-200 pt-4">
                      <span className="text-xs font-bold uppercase tracking-widest text-primary-blue flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4" /> Sourced Solution & Results
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed mb-2 font-medium">
                        {project.solution}
                      </p>
                      <div className="flex flex-col gap-1.5">
                        {project.results.map((res, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-2 text-xs text-slate-500 leading-relaxed font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary-blue shrink-0 mt-0.5" />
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

      {/* 4. STATS BAR (Dark Row with 5 statistics) */}
      <section className="bg-dark-navy text-white py-16 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center relative z-10">
          {[
            { val: 250, label: "Projects Commissioned", suffix: "+" },
            { val: 15, label: "Years Experience", suffix: "+" },
            { val: 1500, label: "Active Cooling Zones", suffix: "+" },
            { val: 85, label: "Average Spoilage Cut", suffix: "%" },
            { val: 99.8, label: "System SLA Uptime", suffix: "%" }
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col gap-1.5">
              <StatCounter
                value={stat.val}
                suffix={stat.suffix}
                className="font-display font-black text-3xl sm:text-4xl text-accent-cyan"
              />
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PROCESS STEPPER (Dark Blue Row) */}
      <section className="bg-dark-navy text-white py-20 relative border-t border-slate-800">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-accent-cyan bg-primary-blue/20 border border-primary-blue/30 px-3 py-1 rounded-full">
              Milestones Framework
            </span>
            <h2 className="font-display font-black text-3xl text-white tracking-tight">
              Our Step-by-Step Commissioning Workflow
            </h2>
          </div>

          <InteractiveProcess />
        </div>
      </section>

    </div>
  );
}
