"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Thermometer, ShieldCheck, Laptop, Wrench, Grid, Layers, ChevronRight, Play, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import InteractiveProcess from "@/components/ui/InteractiveProcess";
import { services, projects } from "@/lib/data/readmeData";

export default function SolutionsPage() {
  const featuredProjects = projects.slice(0, 3); // Real Projects. Real Impact.

  const coreSolutions = [
    { title: "Modular Cold Chambers", desc: "Polyurethane insulated walk-ins built to target dairy, logistics, and kitchen volumes.", spec: "Temp: -2°C to +10°C | Panel: PU 100mm | Joint: Camlock Interlocking" },
    { title: "Industrial Blast Freezers", desc: "High-velocity fans pulling temperature to -35°C within 4 hours to lock product cell structure.", spec: "Temp: -30°C to -45°C | Airflow: Axial Fan | Panel: PU 150mm" },
    { title: "Controlled Atmosphere (CA) Rooms", desc: "Nitrogen, CO2, and humidity scrubbers slowing ripening speed for apples and fresh crops.", spec: "Temp: -1°C to +4°C | Humidity: 90% RH | Control: Cellular Smart Logs" },
    { title: "Bulk Milk Chilling Tanks", desc: "Rapid thermal exchange vessels cooling raw dairy harvest from 35°C to 4°C within 2 hours.", spec: "Temp: 2°C to 4°C | Material: SS-304 Sanitary Grade | Cycle: Direct Expansion" },
    { title: "Multi-Temperature Warehousing", desc: "Large distribution centers dividing deep freeze holding zones from chilled ambient docks.", spec: "Temp: Dual -25°C & +8°C | Doors: High-Speed Rollups | Layout: WMS Integrated" },
    { title: "Banana Ripening Chambers", desc: "Ethylene gas dosing systems with automated temperature logs ensuring uniform fruit color.", spec: "Temp: 14°C to 20°C | Dosing: Automated Injection | Safety: Gas Leak Scanners" },
    { title: "Process Hall Air Conditioning", desc: "Hygiene-focused HVAC cooling packaging lines and food prep rooms to CDSCO/FSSAI norms.", spec: "Temp: 15°C to 22°C | Filters: CDSCO compliant | Design: Air changes optimized" },
    { title: "Dual-Redundancy Systems", desc: "Dual lead-lag cooling loops protecting critical pharmaceutical vaccine batches from downings.", spec: "Temp: ±1.0°C Accuracy | Loop: Alternating Auto-Flip | Power: UPS & Generator Link" }
  ];

  const valueCards = [
    { title: "End-to-End Responsibility", desc: "One trusted engineering interface from thermodynamics audit to validation handover. No vendor finger-pointing." },
    { title: "No Brand Sourcing Lock-In", desc: "We select components from Danfoss, Bitzer, Copeland, and Carrier based on your specs, not brand loyalty." },
    { title: "Compliant Validation Packs", desc: "All pharma & food chambers are engineered CDSCO/FSSAI audit-ready, with complete IQ/OQ/PQ records." },
    { title: "Energy-Optimized Heat Sizing", desc: "We calculate heat transmission coefficients to right-size compressors, keeping electricity bills optimized." },
    { title: "24/7 Priority SLA Response", desc: "Critical refrigeration system issues receive rapid response dispatch, safeguarding inventory integrity." },
    { title: "Proven B2B Integration Track", desc: "Over 250 successful cold installations completed across dairy cooperatives, exporters, and public health units." }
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
              <span className="text-slate-600">Solutions</span>
            </div>

            <ScrollReveal variant="fadeUp">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-dark-navy leading-tight tracking-tight">
                Integrated Cold <br />
                <span className="text-primary-blue">Infrastructure</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                We custom design, source, and build high-performance cooling environments. Check our core solution specifications, process timeline, and case studies portfolio.
              </p>
            </ScrollReveal>
          </div>

          {/* Right: Cooling Unit representation image frame */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="scaleIn" delay={0.2}>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-lg relative">
                <div className="w-full aspect-video bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-center items-center p-6 relative overflow-hidden">
                  <div className="absolute inset-0 map-grid-pattern opacity-30 pointer-events-none" />
                  {/* Evaporator drawing */}
                  <svg viewBox="0 0 100 60" className="w-24 h-24 text-primary-blue mb-2">
                    <rect x="10" y="10" width="80" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="30" cy="25" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
                    <circle cx="70" cy="25" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
                    <line x1="10" y1="40" x2="90" y2="40" stroke="currentColor" strokeWidth="1" />
                  </svg>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Carrier Evaporator Coil Profile</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. CORE SOLUTIONS GRID (8 items) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Chambers & Loops
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Refrigeration Solutions & Custom Chambers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreSolutions.map((sol, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:border-primary-blue/40 hover:bg-white transition-all shadow-sm">
                <div className="flex flex-col gap-3 text-left">
                  <h3 className="font-display font-bold text-base text-dark-navy">{sol.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">{sol.desc}</p>
                </div>
                <div className="bg-slate-100/50 border border-slate-200 p-3 rounded-lg mt-5 text-left">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Engineering Spec:</span>
                  <span className="text-[10px] text-primary-blue font-bold block">{sol.spec}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STEPPER PROCESS (Dark navy row) */}
      <section className="bg-dark-navy text-white py-20 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-accent-cyan bg-primary-blue/20 border border-primary-blue/30 px-3 py-1 rounded-full">
              Project Execution
            </span>
            <h2 className="font-display font-black text-3xl text-white tracking-tight">
              Our Six-Phase Turnkey Stepper
            </h2>
          </div>

          <InteractiveProcess />
        </div>
      </section>

      {/* 4. WHY PARTNER (6 cards) */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Sourcing Value
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Why Operations Leaders Partner With Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {valueCards.map((val, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-primary-blue/40 hover:shadow-md transition-all flex flex-col gap-3 text-left">
                <div className="w-8 h-8 rounded-full bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 text-primary-blue" />
                </div>
                <h4 className="font-display font-bold text-base text-dark-navy">{val.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS CAROUSEL (Case study previews) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Real Impact
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Real Projects. Real Impact.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((p, idx) => (
              <div key={p.id} className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-primary-blue/30 hover:bg-white transition-all shadow-sm text-left">
                <div className="flex flex-col gap-3">
                  <span className="text-[9px] font-bold text-primary-blue bg-primary-blue/5 border border-primary-blue/10 px-2 py-0.5 rounded w-fit">
                    {p.industry} Case Study
                  </span>
                  <h3 className="font-display font-bold text-base text-dark-navy leading-snug">{p.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-4"><strong>Challenge:</strong> {p.challenge}</p>
                </div>
                <Link
                  href={`/projects#${p.id}`}
                  className="flex items-center gap-1 text-xs font-bold text-primary-blue mt-5 hover:translate-x-1 transition-transform"
                >
                  Read Review
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
