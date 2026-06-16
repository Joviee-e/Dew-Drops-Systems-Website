"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Target, Eye, ShieldCheck, Award, Zap, HeartHandshake } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { coreInfo } from "@/lib/data/readmeData";

export default function AboutPage() {
  const values = coreInfo.coreValues;
  const differentiators = coreInfo.differentiators;

  const timelineSteps = [
    { year: "Phase 1", title: "Discovery & Site Audit", desc: "Detailed feasibility studies of physical space, power supply limits, and local FSSAI or CDSCO rules." },
    { year: "Phase 2", title: "Engineering & CAD Layouts", desc: "Precision 3D space plotting, thermal load computations, airflow setups, and multi-brand equipment matching." },
    { year: "Phase 3", title: "Machinery Sourcing", desc: "Procuring compressors, evaporator coils, and sensor loops from vetted global technology leaders (Bitzer, Danfoss, Carrier)." },
    { year: "Phase 4", title: "Installation Assembly", desc: "Certified engineering crews construct wall panels, wire electrical boxes, layout piping, and seal sliding cold doors." },
    { year: "Phase 5", title: "Commissioning & Validation", desc: "Thermal pull-down trials, controller sensor calibration, mapping logs auditing, and staff operations handover." },
    { year: "Phase 6", title: "24/7 SLA Support", desc: "Scheduled preventive tune-ups, monthly leak check checks, and immediate response dispatch for critical alarms." }
  ];

  const leadership = [
    { name: "Vikram R. Nair", role: "Managing Director", desc: "Over 20 years of B2B refrigeration engineering experience leading national cold chain rollouts." },
    { name: "Dr. Ananya Sen", role: "Head of Project Engineering", desc: "Specialist in thermal physics and pharmaceutical CDSCO/WHO cleanroom design compliance." },
    { name: "Rahul Deshmukh", role: "Director of Installation Operations", desc: "Manages on-site technician crews, panel logistics, and mechanical safety commissioning." },
    { name: "Neha K. Kapoor", role: "Head of Customer Support & SLAs", desc: "Orchestrates our 24/7 priority technician dispatch loops and quarterly calibrations." }
  ];

  return (
    <div className="w-full bg-[#0F172A] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 bg-grid-pattern border-b border-slate-900">
        <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <ScrollReveal variant="fadeDown">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Our Identity
            </span>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              Engineering Cold Chain <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                Infrastructure
              </span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-3xl">
              We do not manufacture machinery. We are system solutions integrators. We design, source, build, and support high-performing refrigeration environments that B2B buyers trust.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. COMPANY STORY */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <ScrollReveal variant="fadeLeft">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Complete Sourcing, Design, & Support Ownership
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed mt-4">
                {coreInfo.introduction}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed mt-3">
                {coreInfo.modelDescription}
              </p>
              <p className="text-sm text-[#00D4FF] font-medium leading-relaxed mt-3 italic border-l-2 border-[#009DFF] pl-4">
                "We successes when our customers succeed. We take the complexity out of cold storage, acting as your single engineering interface."
              </p>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Mission & Vision cards */}
            <ScrollReveal variant="fadeRight" delay={0.1}>
              <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex gap-4 premium-border">
                <div className="w-10 h-10 rounded-full bg-[#009DFF]/10 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-[#009DFF]" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-bold text-white text-lg mb-2">Our Mission</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{coreInfo.mission}</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fadeRight" delay={0.2}>
              <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex gap-4 premium-border">
                <div className="w-10 h-10 rounded-full bg-[#00D4FF]/10 flex items-center justify-center shrink-0">
                  <Eye className="w-5 h-5 text-[#00D4FF]" />
                </div>
                <div className="text-left">
                  <h3 className="font-display font-bold text-white text-lg mb-2">Our Vision</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{coreInfo.vision}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="py-24 bg-grid-pattern relative border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/2 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Our Standards
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Values That Drive Precision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.08}>
                <div className="h-full bg-slate-900/30 border border-slate-800/80 p-6 rounded-2xl flex flex-col gap-3 hover:border-[#009DFF]/40 transition-all duration-300 premium-border">
                  <h3 className="font-display font-bold text-lg text-white">{v.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{v.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROCESS TIMELINE */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Our Framework
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              How We Build Solutions
            </h2>
          </div>

          <div className="relative border-l border-slate-800 max-w-3xl mx-auto pl-8 flex flex-col gap-12">
            {timelineSteps.map((step, idx) => (
              <ScrollReveal key={idx} variant="fadeLeft" delay={idx * 0.1} className="relative">
                {/* Bullet */}
                <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-[#009DFF] flex items-center justify-center shadow-[0_0_10px_rgba(0,157,255,0.4)]">
                  <div className="w-2 h-2 rounded-full bg-[#00D4FF]" />
                </div>
                <span className="text-[10px] font-bold text-[#00D4FF] uppercase tracking-widest bg-[#009DFF]/10 px-2 py-0.5 rounded">
                  {step.year}
                </span>
                <h3 className="font-display font-bold text-lg text-white mt-2 mb-1">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP SECTION */}
      <section className="py-24 bg-grid-pattern relative border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Leadership
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Refrigeration Engineering Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((l, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.1}>
                <div className="h-full bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl flex flex-col gap-3 hover:border-slate-700 transition-all duration-300 premium-border">
                  <div className="w-12 h-12 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center mb-2">
                    <span className="font-display font-black text-sm text-[#009DFF]">
                      {l.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-white">{l.name}</h3>
                  <span className="text-[10px] text-[#00D4FF] font-semibold uppercase tracking-wider -mt-1">{l.role}</span>
                  <p className="text-xs text-slate-400 leading-relaxed mt-2">{l.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPLIANCE & CERTIFICATIONS */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Trust & Standards
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Audit-Ready Engineering Compliance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
            {[
              { title: "CDSCO (Pharma)", desc: "Fully qualified layout validations (DQ/IQ/OQ/PQ) ensuring zero temperature excursion spikes." },
              { title: "FSSAI (Food)", desc: "Airtight wall panels assembly & clean-in-place sanitary materials keeping food safety ratings high." },
              { title: "BIS Standards", desc: "Procuring only Bureau of Indian Standards qualified electronics, coils, and compressor frames." },
              { title: "WHO GMP Rules", desc: "Dual redundant compressor integrations built to prevent vaccine storage power shutdowns." },
            ].map((cert, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.08} className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-full bg-[#009DFF]/15 border border-[#009DFF]/40 flex items-center justify-center mx-auto mb-2">
                  <ShieldCheck className="w-5 h-5 text-[#00D4FF]" />
                </div>
                <h3 className="font-display font-bold text-sm text-white">{cert.title}</h3>
                <p className="text-[11px] text-slate-500 leading-relaxed">{cert.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="py-24 bg-grid-pattern relative">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
            Work With a Trusted Sourcing Integrator
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Skip the complexity of managing multiple machinery retailers, builders, and loggers. We take full engineering responsibility from concept to SLA.
          </p>
          <Link
            href="/contact"
            className="bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all mt-2"
          >
            Connect With Our Engineers
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
