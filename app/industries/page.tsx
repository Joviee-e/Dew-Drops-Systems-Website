"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Thermometer, AlertCircle, Sprout, Milk, Pill, Cookie, Hotel, Fish, Warehouse, ChevronRight, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import InteractiveProcess from "@/components/ui/InteractiveProcess";
import StatCounter from "@/components/ui/StatCounter";
import { industries } from "@/lib/data/readmeData";

export default function IndustriesPage() {
  const getIndustryIcon = (id: string) => {
    switch (id) {
      case "agriculture":
        return <Sprout className="w-5 h-5 text-primary-blue" />;
      case "dairy":
        return <Milk className="w-5 h-5 text-primary-blue" />;
      case "pharmaceutical":
        return <Pill className="w-5 h-5 text-primary-blue" />;
      case "food-processing":
        return <Cookie className="w-5 h-5 text-primary-blue" />;
      case "hospitality":
        return <Hotel className="w-5 h-5 text-primary-blue" />;
      case "seafood":
        return <Fish className="w-5 h-5 text-primary-blue" />;
      case "warehousing":
        return <Warehouse className="w-5 h-5 text-primary-blue" />;
      default:
        return <Warehouse className="w-5 h-5 text-primary-blue" />;
    }
  };

  const trustValues = [
    { title: "Turnkey Design Responsibility", desc: "No coordination headaches across sub-contractors. We design, source, build, and support." },
    { title: "No Equipment Sourcing Bias", desc: "We select refrigeration models (Danfoss, Copeland, Bitzer) specifically matched to your cooling loads." },
    { title: "Strict CDSCO/FSSAI Controls", desc: "We draft complete IQ/OQ/PQ validation logs to satisfy CDSCO, WHO-GMP, and FSSAI inspectors." },
    { title: "Energy Pull-down Optimization", desc: "Coils and compressors sized exactly to prevent cycle shorting, saving up to 25% on utility bills." },
    { title: "24/7 Priority SLA Dispatch", desc: "System alarms trigger cellular alerts to our dispatch center. Emergency teams dispatch immediately." },
    { title: "Proven National Execution", desc: "Over 250 cold facilities integrated across dairy cooperatives, sea-exporters, and vaccine hubs." }
  ];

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
              <span className="text-slate-600">Industries</span>
            </div>

            <ScrollReveal variant="fadeUp">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-dark-navy leading-tight tracking-tight">
                Engineering For <br />
                <span className="text-primary-blue">Your Vertical</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Every industry vertical demands specific thermal thresholds, ventilation rates, and hygiene rules. Explore our tailored designs and compliance footprints.
              </p>
            </ScrollReveal>
          </div>

          {/* Right: Mechanical drawing layout */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="scaleIn" delay={0.2}>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-lg relative">
                <div className="w-full aspect-video bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-center items-center p-6 relative overflow-hidden">
                  <div className="absolute inset-0 map-grid-pattern opacity-30 pointer-events-none" />
                  
                  {/* Compressor drawing */}
                  <svg viewBox="0 0 100 60" className="w-24 h-24 text-primary-blue mb-2">
                    <circle cx="50" cy="30" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <rect x="25" y="25" width="50" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
                    <line x1="15" y1="30" x2="85" y2="30" stroke="currentColor" strokeWidth="1" />
                  </svg>
                  
                  {/* Floating card */}
                  <div className="absolute top-2 left-2 bg-dark-navy text-white text-[9px] font-bold py-1 px-2.5 rounded shadow">
                    CDSCO Compliance Active
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. SOLUTIONS SECTORS GRID (4 + 3 centered layout for the 7 verticals) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Sectors Grid
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Tailored Environmental Footprints
            </h2>
          </div>

          {/* Centered grid: 4 columns on top, 3 centered below */}
          <div className="flex flex-col gap-6">
            {/* Top row: 4 items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.slice(0, 4).map((ind) => (
                <div key={ind.id} className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex flex-col justify-between hover:border-primary-blue/40 hover:bg-white transition-all shadow-sm">
                  <div className="flex flex-col gap-4 text-left">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center shrink-0">
                        {getIndustryIcon(ind.id)}
                      </div>
                      <h3 className="font-display font-bold text-base text-dark-navy">{ind.name}</h3>
                    </div>
                    
                    {/* Temperature Benchmark */}
                    <div className="bg-white border border-slate-200/50 p-2.5 rounded-lg text-xs">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Target Threshold:</span>
                      <strong className="text-primary-blue">{ind.tempRanges[0]?.range || "Variable Range"}</strong>
                    </div>

                    <div className="border-t border-slate-200/60 pt-3 flex flex-col gap-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sector Challenge:</span>
                      <p className="text-xs text-slate-600 font-semibold leading-relaxed line-clamp-3">{ind.challenges[0]}</p>
                    </div>
                  </div>
                  <Link
                    href={`/contact?industry=${ind.id}`}
                    className="flex items-center gap-1.5 text-xs font-bold text-primary-blue mt-5 hover:translate-x-1 transition-transform"
                  >
                    Discuss Specifications
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>

            {/* Bottom row: 3 items centered */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto w-full">
              {industries.slice(4, 7).map((ind) => (
                <div key={ind.id} className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex flex-col justify-between hover:border-primary-blue/40 hover:bg-white transition-all shadow-sm">
                  <div className="flex flex-col gap-4 text-left">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center shrink-0">
                        {getIndustryIcon(ind.id)}
                      </div>
                      <h3 className="font-display font-bold text-base text-dark-navy">{ind.name}</h3>
                    </div>
                    
                    {/* Temperature Benchmark */}
                    <div className="bg-white border border-slate-200/50 p-2.5 rounded-lg text-xs">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Target Threshold:</span>
                      <strong className="text-primary-blue">{ind.tempRanges[0]?.range || "Variable Range"}</strong>
                    </div>

                    <div className="border-t border-slate-200/60 pt-3 flex flex-col gap-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sector Challenge:</span>
                      <p className="text-xs text-slate-600 font-semibold leading-relaxed line-clamp-3">{ind.challenges[0]}</p>
                    </div>
                  </div>
                  <Link
                    href={`/contact?industry=${ind.id}`}
                    className="flex items-center gap-1.5 text-xs font-bold text-primary-blue mt-5 hover:translate-x-1 transition-transform"
                  >
                    Discuss Specifications
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS BAR (Dark Blue Row with 5 statistics) */}
      <section className="bg-dark-navy text-white py-16 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center relative z-10">
          {[
            { val: 85, label: "Spoilage Reduced", suffix: "%" },
            { val: 100, label: "Compliant Audits", suffix: "%" },
            { val: 5, label: "Global Brand Partners", suffix: "+" },
            { val: 12, label: "States Covered", suffix: "+" },
            { val: 99.8, label: "Operational Uptime", suffix: "%" }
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

      {/* 4. WHY TRUST US (Left layout, right grid of 6 cards) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-4 flex flex-col gap-5 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue">Reliable Operations</span>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-dark-navy tracking-tight leading-tight">
              Why Operations Leaders Trust Dew Drops Systems
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              We take full design engineering responsibility, sourcing only premium validated refrigeration equipment to eliminate product excursions and downtime.
            </p>
            <div className="mt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-primary-blue text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-colors"
              >
                Schedule Site Audit
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Grid of 6 Value Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trustValues.map((val, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-5 rounded-xl flex gap-3.5 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center shrink-0 text-primary-blue">
                  <Check className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-1 text-left">
                  <h4 className="text-sm font-bold text-dark-navy">{val.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS STEPPER (Dark Blue Row) */}
      <section className="bg-dark-navy text-white py-20 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-accent-cyan bg-primary-blue/20 border border-primary-blue/30 px-3 py-1 rounded-full">
              Installation Pathway
            </span>
            <h2 className="font-display font-black text-3xl text-white tracking-tight">
              Our Turnkey Stepper Framework
            </h2>
          </div>

          <InteractiveProcess />
        </div>
      </section>

    </div>
  );
}
