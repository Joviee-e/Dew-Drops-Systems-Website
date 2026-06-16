"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import EcosystemVis from "@/components/ui/EcosystemVis";
import { partners } from "@/lib/data/readmeData";

export default function PartnersPage() {
  return (
    <div className="w-full bg-[#0F172A] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 bg-grid-pattern border-b border-slate-900">
        <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <ScrollReveal variant="fadeDown">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Sourcing Ecosystem
            </span>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              Technology Partners <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                & Sourcing Model
              </span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-3xl">
              We maintain strategic partnerships with world-leading refrigeration manufacturers instead of locked-in vendor deals. Review our B2B integrator orchestration layout below.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. ECOSYSTEM INTERACTIVE VISUALIZATION */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Interactive Architectures
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Integrator Ecosystem Visualization
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Dew Drops Systems acts as the central engineering orchestrator, mapping client requirements to standard-compliant validation processes and global components.
            </p>
          </div>

          <ScrollReveal variant="scaleIn">
            <EcosystemVis />
          </ScrollReveal>
        </div>
      </section>

      {/* 3. PARTNERS CARDS */}
      <section className="py-24 bg-grid-pattern relative border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/2 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Technology Leaders
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Our Strategic Sourcing Partners
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {partners.map((p, idx) => (
              <ScrollReveal key={p.name} variant="fadeUp" delay={idx * 0.1}>
                <div className="h-full bg-slate-900/35 border border-slate-800 p-8 rounded-2xl flex flex-col justify-between hover:border-[#009DFF]/40 hover:bg-slate-900/50 transition-all duration-300 group premium-border text-left">
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center border-b border-slate-900 pb-3">
                      <span className="font-display font-black text-2xl tracking-wider text-white group-hover:text-[#00D4FF] transition-colors">
                        {p.name.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold bg-slate-950 px-2.5 py-1 rounded border border-slate-850">
                        {p.geographicCoverage.split(" ")[0]} Coverage
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 mt-2">
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-[#009DFF]" /> Sourced Machinery
                      </span>
                      <p className="text-xs text-slate-300 font-semibold">{p.equipmentType}</p>
                      <p className="text-xs text-slate-400 leading-relaxed mt-1">
                        <strong>Specialization:</strong> {p.specialization}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-slate-900 pt-4 mt-2">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#00D4FF]" /> Integration Advantages
                      </span>
                      <div className="flex flex-col gap-2">
                        {p.keyBenefits.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00D4FF] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNERSHIP BENEFITS */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Sourcing Sizing
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Why Partnership-Based Sourcing Matters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
            {[
              { title: "No Vendor Lock-In", desc: "Since we partner with multiple brands, we select the compressor and electronic controllers that fit your thermodynamic curves, not our inventory." },
              { title: "Manufacturer Warranties", desc: "All procured heavy-duty equipment comes backed with official factory warranties, catalog documentation, and localized spare part codes." },
              { title: "Integrator Cost Efficiencies", desc: "We coordinate all factory order logistics, shipping protocols, and quality audits, passing on our institutional bulk B2B rates directly to you." }
            ].map((benefit, bIdx) => (
              <ScrollReveal key={bIdx} variant="fadeUp" delay={bIdx * 0.1}>
                <div className="h-full bg-slate-900/30 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-colors premium-border">
                  <div className="flex flex-col gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#009DFF]/10 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-[#009DFF]" />
                    </div>
                    <h3 className="font-display font-bold text-base text-white mt-1">{benefit.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mt-2">{benefit.desc}</p>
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
            Deploy a Right-Sized Environment For Your Business
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Our project team takes complete responsibility for selecting, sizing, procuring, building, and supporting your temperature-controlled networks.
          </p>
          <Link
            href="/contact"
            className="bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all mt-2"
          >
            Request Sizing Audit
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
