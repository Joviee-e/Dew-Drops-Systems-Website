"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Cpu, ArrowUpRight, ChevronRight, Settings, Activity } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import EcosystemVis from "@/components/ui/EcosystemVis";
import { partners } from "@/lib/data/readmeData";

export default function PartnersPage() {
  // 9 category cards data
  const ecosystemCategories = [
    { title: "Heavy Duty Compressors", desc: "Reciprocating and screw models selected for extreme cooling loads.", brand: "Bitzer / Copeland", link: "/solutions" },
    { title: "Electronic Controllers", desc: "Expansion valves and temperature controllers maintaining precision cooling.", brand: "Danfoss", link: "/solutions" },
    { title: "Industrial Evaporators", desc: "High-efficiency heat exchangers and copper fins with epoxy rust coating.", brand: "Carrier", link: "/solutions" },
    { title: "Interlocking PU Panels", desc: "Prefabricated interlocking panels providing thermal insulation.", brand: "Huntsman", link: "/solutions" },
    { title: "Humidification Loops", desc: "Digital humidifier nozzles keeping fresh food storage chambers at 90% RH.", brand: "Carel", link: "/solutions" },
    { title: "Switchgear & Panels", desc: "IP-rated electrical switchgears and automatic generator changeovers.", brand: "L&T / Siemens", link: "/solutions" },
    { title: "Remote Cell Monitors", desc: "Continuous sensor logging boxes sending cellular SMS temperature alerts.", brand: "Honeywell", link: "/solutions" },
    { title: "High-Speed Rolling Doors", desc: "Airtight strip curtains and motor doors reducing dock load drops.", brand: "Dorma", link: "/solutions" },
    { title: "Ethylene Gas Scrubbers", desc: "CA scrubber systems delaying banana/apple ripening seasons.", brand: "Absoger", link: "/solutions" }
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
              <span className="text-slate-600">Partners Ecosystem</span>
            </div>

            <ScrollReveal variant="fadeUp">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-dark-navy leading-tight tracking-tight">
                Our Strategic <br />
                <span className="text-primary-blue">Partners</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                We maintain active partnerships with world-leading refrigeration manufacturers, selecting components specifically matched to your project heat calculations.
              </p>
            </ScrollReveal>
          </div>

          {/* Right side representation */}
          <div className="lg:col-span-5 flex justify-center">
            <ScrollReveal variant="scaleIn" delay={0.2}>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-lg w-full max-w-sm">
                <div className="w-full aspect-video bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-center items-center p-6 relative overflow-hidden">
                  <div className="absolute inset-0 map-grid-pattern opacity-30 pointer-events-none" />
                  <Settings className="w-12 h-12 text-primary-blue mb-2 animate-spin" style={{ animationDuration: "12s" }} />
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Strategic Sourcing Network</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. CIRCULAR ECOSYSTEM VISUALIZATION */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Sourcing Hub
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Ecosystem Sourcing Visualizer
            </h2>
          </div>

          <ScrollReveal variant="scaleIn">
            <EcosystemVis />
          </ScrollReveal>
        </div>
      </section>

      {/* 3. ECOSYSTEM CATEGORIES GRID (9 items) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Components
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Ecosystem Component Categories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecosystemCategories.map((cat, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:border-primary-blue/40 hover:bg-white transition-all shadow-sm text-left">
                <div className="flex flex-col gap-3">
                  <h3 className="font-display font-bold text-base text-dark-navy">{cat.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">{cat.desc}</p>
                </div>
                <div className="border-t border-slate-200/60 pt-4 mt-5 flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-bold text-slate-400">Sourced Brand:</span>
                    <strong className="text-xs text-primary-blue font-bold">{cat.brand}</strong>
                  </div>
                  <Link href={cat.link} className="w-8 h-8 rounded-full bg-primary-blue/5 hover:bg-primary-blue hover:text-white flex items-center justify-center text-primary-blue transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SOURCING BENEFITS & EXTRAORDINARY BANNER */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-6 flex flex-col gap-5 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue">Engineering Value</span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-dark-navy tracking-tight leading-tight">
              Let's Build Extraordinary Refrigeration Infrastructure Together
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">
              We leverage our strong partner relationships to secure competitive B2B rates and priority factory order queues. Our certified engineers assemble and validate the hardware, delivering CDSCO/FSSAI compliance handovers.
            </p>
            <div className="mt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary-blue hover:bg-dark-navy text-white font-bold text-xs px-6 py-3.5 rounded-xl transition-colors"
              >
                Collaborate With Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 2x4 logos display representation */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {partners.map((p, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-4 rounded-xl text-center shadow-sm flex flex-col items-center justify-center">
                <span className="font-display font-black text-base text-dark-navy tracking-wider">{p.name.toUpperCase()}</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">Vetted Tech</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
