"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Thermometer, AlertCircle, Sprout, Milk, Pill, Cookie, Hotel, Fish, Warehouse } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { industries } from "@/lib/data/readmeData";

export default function IndustriesPage() {
  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case "sprout":
        return <Sprout className="w-6 h-6 text-[#009DFF]" />;
      case "milk":
        return <Milk className="w-6 h-6 text-[#009DFF]" />;
      case "pill":
        return <Pill className="w-6 h-6 text-[#009DFF]" />;
      case "cookie":
        return <Cookie className="w-6 h-6 text-[#009DFF]" />;
      case "hotel":
        return <Hotel className="w-6 h-6 text-[#009DFF]" />;
      case "fish":
        return <Fish className="w-6 h-6 text-[#009DFF]" />;
      case "warehouse":
        return <Warehouse className="w-6 h-6 text-[#009DFF]" />;
      default:
        return <Warehouse className="w-6 h-6 text-[#009DFF]" />;
    }
  };

  return (
    <div className="w-full bg-[#0F172A] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 bg-grid-pattern border-b border-slate-900">
        <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <ScrollReveal variant="fadeDown">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Sectors Served
            </span>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              Refrigeration Sized For <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                Your Vertical
              </span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-3xl">
              Different crops require specific humidity thresholds, while pharmaceutical storage requires strict CDSCO validation codes. Select your industry to review our engineering blueprints.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. INDUSTRIES LIST */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-20">
          {industries.map((ind, idx) => (
            <div
              key={ind.id}
              id={ind.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start scroll-mt-28 border-b border-slate-900 pb-16 last:border-0 last:pb-0 ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Left Column: Heading and copy */}
              <div className={`lg:col-span-5 flex flex-col gap-6 text-left ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <ScrollReveal variant="fadeUp">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                      {getIndustryIcon(ind.icon)}
                    </div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                      {ind.name}
                    </h2>
                  </div>
                  <p className="text-sm text-[#00D4FF] font-medium tracking-wide mt-4 italic border-l border-[#009DFF] pl-4">
                    "{ind.messagingAngle}"
                  </p>
                  
                  {/* Temperature Ranges box */}
                  <div className="bg-[#0b0f19] border border-slate-900 p-5 rounded-2xl mt-6">
                    <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 flex items-center gap-1.5 mb-3">
                      <Thermometer className="w-4 h-4 text-[#009DFF]" /> Temperature Benchmarks
                    </span>
                    <div className="flex flex-col gap-2">
                      {ind.tempRanges.map((tr, trIdx) => (
                        <div key={trIdx} className="flex justify-between items-center text-xs">
                          <span className="text-slate-400">{tr.item}</span>
                          <span className="text-white font-bold">{tr.range}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/contact?industry=${ind.id}`}
                    className="inline-flex items-center gap-2 bg-[#009DFF]/10 text-[#00D4FF] hover:bg-[#009DFF] hover:text-white border border-[#009DFF]/30 hover:border-[#009DFF] px-6 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all mt-6 shadow-[0_0_15px_rgba(0,157,255,0.05)]"
                  >
                    Discuss {ind.name} Specs
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </ScrollReveal>
              </div>

              {/* Right Column: Challenges and Solutions checklist */}
              <div className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                {/* Challenges card */}
                <ScrollReveal variant="fadeUp" delay={0.1}>
                  <div className="bg-slate-900/35 border border-slate-800 p-6 rounded-2xl h-full premium-border text-left">
                    <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                      <AlertCircle className="w-4.5 h-4.5 text-amber-500" /> Sector Challenges
                    </h3>
                    <ul className="flex flex-col gap-3.5">
                      {ind.challenges.map((chal, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                          <span>{chal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                {/* Solutions Sourced card */}
                <ScrollReveal variant="fadeUp" delay={0.2}>
                  <div className="bg-slate-900/35 border border-slate-800 p-6 rounded-2xl h-full premium-border text-left">
                    <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                      <ShieldCheck className="w-4.5 h-4.5 text-[#00D4FF]" /> Solutions Integrated
                    </h3>
                    <ul className="flex flex-col gap-3.5">
                      {ind.solutions.map((sol, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00D4FF] shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CTA */}
      <section className="py-24 bg-grid-pattern relative">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Need a Regulatory Audit Sizing Setup?
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Our engineers specialize in CDSCO (pharma code), FSSAI (food directives), and export market requirements. Contact us to audit your facility planning.
          </p>
          <Link
            href="/contact"
            className="bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all mt-2"
          >
            Start Compliance Sizing
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
