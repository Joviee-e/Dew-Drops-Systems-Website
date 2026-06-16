"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Thermometer, ShieldCheck, Laptop, Wrench, Grid, Layers } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import InteractiveProcess from "@/components/ui/InteractiveProcess";
import { services } from "@/lib/data/readmeData";

export default function SolutionsPage() {
  const getIcon = (id: string) => {
    switch (id) {
      case "cold-room-installation":
        return <Layers className="w-5 h-5 text-[#009DFF]" />;
      case "refrigeration-systems":
        return <Cpu className="w-5 h-5 text-[#009DFF]" />;
      case "turnkey-projects":
        return <Grid className="w-5 h-5 text-[#009DFF]" />;
      case "warehousing-solutions":
        return <ShieldCheck className="w-5 h-5 text-[#009DFF]" />;
      case "machinery-procurement":
        return <Thermometer className="w-5 h-5 text-[#009DFF]" />;
      case "consultation-services":
        return <Laptop className="w-5 h-5 text-[#009DFF]" />;
      case "maintenance-support":
        return <Wrench className="w-5 h-5 text-[#009DFF]" />;
      default:
        return <Cpu className="w-5 h-5 text-[#009DFF]" />;
    }
  };

  const coolingSolutions = [
    {
      id: "cold-rooms",
      title: "Walk-In Cold Rooms",
      desc: "Precision temperature-controlled modular rooms. Sized between 50 m³ and 2,000+ m³ for commercial produce holding, dairy unions, and kitchen inventories.",
      spec: "Temp: -2°C to 10°C | Controls: Automated Danfoss | Panel: PU 100mm"
    },
    {
      id: "blast-freezers",
      title: "Industrial Blast Freezers",
      desc: "Rapid cooling chambers engineered to drop core temperature to -35°C in under 4 hours. Minimizes cellular ice crystallization, preserving fish/meat textures.",
      spec: "Temp: -30°C to -45°C | Airflow: High-velocity axial | Panel: PU 150mm"
    },
    {
      id: "ripening-chambers",
      title: "Banana & Mango Ripening Chambers",
      desc: "Ethylene gas injection rooms with precise multi-stage temperature curves to control fruit ripening speeds and prevent post-harvest cargo rejection.",
      spec: "Temp: 14°C to 20°C | Ethylene level: 100-150 ppm | Humidity: 90% RH"
    },
    {
      id: "insulated-panels",
      title: "Hygienic Insulated Panels",
      desc: "Prefabricated Polyurethane (PU) wall and ceiling panels with camlock interlocking connectors. Clad with food-safe steel or anti-bacterial coatings.",
      spec: "Density: 40 kg/m³ | Standard Fire Rating: B-s2, d0 | Joints: Airtight camlocks"
    }
  ];

  return (
    <div className="w-full bg-[#0F172A] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 bg-grid-pattern border-b border-slate-900">
        <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <ScrollReveal variant="fadeDown">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Our Capabilities
            </span>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              Engineering Solutions <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                & Infrastructure
              </span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-3xl">
              We design and coordinate complete cold infrastructure solutions. Explore our customized setup types, process flow frameworks, and sourcing services portfolio.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. SPECIFIC SETUP TYPES */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Cooling Environments
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Custom-Engineered Chambers & Enclosures
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coolingSolutions.map((sol, idx) => (
              <ScrollReveal key={sol.id} variant="fadeUp" delay={idx * 0.1}>
                <div className="h-full bg-slate-900/35 border border-slate-800 p-8 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-all duration-300 premium-border">
                  <div className="flex flex-col gap-3 text-left">
                    <h3 className="font-display font-bold text-xl text-white">{sol.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mt-2">{sol.desc}</p>
                  </div>
                  <div className="bg-[#0b0f19] border border-slate-850 p-4 rounded-xl mt-6">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold block mb-1">Standard Specs:</span>
                    <span className="text-xs text-[#00D4FF] font-semibold">{sol.spec}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROCESS FLOW DIAGRAM */}
      <section className="py-24 bg-grid-pattern relative border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/2 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Execution Roadmap
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Turnkey Process Flow Lifecycle
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              We manage all six phases of the project lifecycle, coordinating design inputs, global sourcing logistics, panel installation, and compliance handovers.
            </p>
          </div>

          <ScrollReveal variant="scaleIn">
            <InteractiveProcess />
          </ScrollReveal>
        </div>
      </section>

      {/* 4. SOURCING SERVICES PORTFOLIO */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Sourcing Portfolio
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              End-to-End Solutions Sourced for You
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ScrollReveal key={service.id} variant="fadeUp" className="h-full">
                <div id={service.id} className="h-full bg-slate-900/30 border border-slate-800 p-8 rounded-2xl flex flex-col justify-between hover:border-[#009DFF]/40 hover:bg-slate-900/50 transition-all duration-300 group premium-border">
                  <div className="flex flex-col gap-4 text-left">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-850 flex items-center justify-center shrink-0">
                      {getIcon(service.id)}
                    </div>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#00D4FF] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {service.longDesc}
                    </p>
                    <div className="flex flex-col gap-2 mt-2 border-t border-slate-900 pt-4">
                      {service.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00D4FF] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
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
            Design Your Engineering Specifications With Us
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Get in touch to schedule a free 30-minute site audit. We will size your cooling load requirements and compile a detailed project roadmap.
          </p>
          <Link
            href="/contact"
            className="bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all mt-2"
          >
            Start Your Sizing Study
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
