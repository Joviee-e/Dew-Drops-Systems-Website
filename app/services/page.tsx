"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Target, Hammer, Laptop, Cpu, PhoneCall, Award } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { services } from "@/lib/data/readmeData";

export default function ServicesPage() {
  const getIcon = (id: string) => {
    switch (id) {
      case "cold-room-installation":
        return <Hammer className="w-5 h-5 text-[#009DFF]" />;
      case "refrigeration-systems":
        return <Cpu className="w-5 h-5 text-[#009DFF]" />;
      case "turnkey-projects":
        return <Target className="w-5 h-5 text-[#009DFF]" />;
      case "warehousing-solutions":
        return <ShieldCheck className="w-5 h-5 text-[#009DFF]" />;
      case "machinery-procurement":
        return <Cpu className="w-5 h-5 text-[#009DFF]" />;
      case "consultation-services":
        return <Laptop className="w-5 h-5 text-[#009DFF]" />;
      case "maintenance-support":
        return <PhoneCall className="w-5 h-5 text-[#009DFF]" />;
      default:
        return <Cpu className="w-5 h-5 text-[#009DFF]" />;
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
              Our Services
            </span>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              Refrigeration Sourcing <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                & Integration Portfolio
              </span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-3xl">
              We manage all parameters of the cold chain, taking responsibility for layout designs, equipment order matching, civil panel setups, CDSCO validations, and 24/7 technical SLAs.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. DETAILED SERVICES SECTION */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-16">
          {services.map((service, idx) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start scroll-mt-28 border-b border-slate-900 pb-16 last:border-0 last:pb-0 ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Left Column: Heading and description */}
              <div className={`lg:col-span-5 flex flex-col gap-5 text-left ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <ScrollReveal variant="fadeUp">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                    {getIcon(service.id)}
                  </div>
                  <h2 className="font-display font-bold text-2xl text-white mt-4">
                    {service.title}
                  </h2>
                  <p className="text-xs text-[#00D4FF] font-semibold uppercase tracking-widest mt-1">
                    Phase 0{idx + 1} Sourcing Service
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed mt-4">
                    {service.longDesc}
                  </p>
                  <Link
                    href={`/contact?requirement=${service.id}`}
                    className="inline-flex items-center gap-2 bg-[#009DFF]/10 text-[#00D4FF] hover:bg-[#009DFF] hover:text-white border border-[#009DFF]/30 hover:border-[#009DFF] px-6 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all mt-6 shadow-[0_0_15px_rgba(0,157,255,0.05)]"
                  >
                    Request {service.title} Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </ScrollReveal>
              </div>

              {/* Right Column: Key tasks list */}
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <ScrollReveal variant="fadeUp" delay={0.1}>
                  <div className="bg-slate-900/35 border border-slate-800 p-8 rounded-2xl premium-border text-left">
                    <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#00D4FF]" /> Sourcing Deliverables Checklist
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {service.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-350 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ADVANTAGES SECTION */}
      <section className="py-24 bg-grid-pattern relative border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/2 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Our Value Add
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Dew Drops Engineering Advantages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
            {[
              { title: "Turnkey Responsibility", desc: "We are your single interface. We design layouts, order machinery, manage on-site panel construction crews, and handle validations, avoiding multi-contractor finger-pointing." },
              { title: "Thermodynamic Sizing", desc: "No generic packages. We size cooling loads based on regional thermal levels, cargo turnover frequencies, and room structures, preventing oversized electricity bills." },
              { title: "24/7 Response SLAs", desc: "Your refrigeration lines run continuously, so our support operates 24/7. Critical alarms receive rapid troubleshooting and priority diagnostic dispatches." }
            ].map((adv, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.1}>
                <div className="h-full bg-slate-900/30 border border-slate-800 p-8 rounded-2xl flex flex-col gap-4 hover:border-slate-700 transition-colors premium-border">
                  <div className="w-10 h-10 rounded-full bg-[#009DFF]/15 border border-[#009DFF]/40 flex items-center justify-center">
                    <Award className="w-5 h-5 text-[#009DFF]" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white mt-1">{adv.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2">{adv.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="py-24 bg-grid-pattern relative">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Schedule a Free 30-Minute Sizing Consultation
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Skip the guesswork. Let our engineering team analyze your storage requirements, temperature benchmarks, and electrical grid capacities.
          </p>
          <Link
            href="/contact"
            className="bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all mt-2"
          >
            Start Sizing Study
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
