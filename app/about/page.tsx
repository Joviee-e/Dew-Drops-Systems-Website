"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, Target, Shield, Lock, Award, Users, Leaf, ChevronRight, Check, Play } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { coreInfo } from "@/lib/data/readmeData";

export default function AboutPage() {
  const values = coreInfo.coreValues.slice(0, 6); // 6 values card

  const timelineSteps = [
    { num: "01", title: "Site Assessment & Consult", desc: "Detailed engineering audits of physical space, power supply limits, and local FSSAI or CDSCO rules." },
    { num: "02", title: "CAD Layouts & Design", desc: "Precision 3D space plotting, thermal load computations, airflow setups, and multi-brand equipment matching." },
    { num: "03", title: "Machinery Procurement", desc: "Sourcing premium compressors, coils, and smart controls from vetted partners (Bitzer, Danfoss, Carrier)." },
    { num: "04", title: "Precision Assembly", desc: "Certified engineering crews construct airtight wall panels, wire electrical systems, and lay pipelines." },
    { num: "05", title: "Commissioning & Audit", desc: "Thermal pull-down trials, controller sensor calibration, mapping logs auditing, and staff operations handover." },
    { num: "06", title: "24/7 SLA Support", desc: "Preventive monthly checkups, compressor tuning, sensor calibrations, and rapid emergency response dispatches." }
  ];

  const leadership = [
    { name: "Vikram R. Nair", role: "MD & Founder", desc: "Over 20 years of B2B refrigeration engineering experience leading national cold chain rollouts." },
    { name: "Dr. Ananya Sen", role: "Head of Project Engineering", desc: "Specialist in thermal physics and pharmaceutical CDSCO/WHO cleanroom design compliance." },
    { name: "Rahul Deshmukh", role: "Director of Installation Ops", desc: "Manages on-site technician crews, panel logistics, and mechanical safety commissioning." },
    { name: "Neha K. Kapoor", role: "Head of Customer Support", desc: "Orchestrates our 24/7 priority technician dispatch loops and quarterly calibrations." }
  ];

  const valueIcons = [
    <Target className="w-5 h-5 text-primary-blue" />,
    <Shield className="w-5 h-5 text-primary-blue" />,
    <Lock className="w-5 h-5 text-primary-blue" />,
    <Award className="w-5 h-5 text-primary-blue" />,
    <Users className="w-5 h-5 text-primary-blue" />,
    <Leaf className="w-5 h-5 text-primary-blue" />
  ];

  return (
    <div className="w-full bg-white text-slate-800 overflow-hidden">
      
      {/* 1. HERO SECTION WITH BREADCRUMB */}
      <section className="bg-slate-50 pt-8 pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Link href="/" className="hover:text-primary-blue transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-600">About Us</span>
            </div>

            <ScrollReveal variant="fadeUp">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-dark-navy leading-tight tracking-tight">
                Our Engineering <br />
                <span className="text-primary-blue">Integrity</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                We do not manufacture refrigeration machinery. We take 100% turnkey project ownership of your cold storage. We design, source, install, and support high-performing cold rooms.
              </p>
            </ScrollReveal>

            {/* 4 horizontal badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-200 pt-5 mt-2">
              {[
                { tag: "CDSCO qualified", desc: "Pharma Grade" },
                { tag: "FSSAI compliant", desc: "Food Safety" },
                { tag: "ISO 9001:2015", desc: "Design Control" },
                { tag: "24/7 SLA Uptime", desc: "Emergency Care" }
              ].map((badge, bidx) => (
                <div key={bidx} className="flex flex-col border-l-2 border-primary-blue pl-3">
                  <span className="text-xs font-bold text-dark-navy leading-tight">{badge.tag}</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{badge.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Right Graphic Frame */}
          <div className="lg:col-span-5 relative">
            <ScrollReveal variant="scaleIn" delay={0.2}>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-lg relative">
                {/* SVG Blueprint grid chamber representing About page */}
                <div className="w-full aspect-video bg-slate-50 rounded-2xl border border-slate-100/80 flex items-center justify-center p-6 relative overflow-hidden">
                  <div className="absolute inset-0 map-grid-pattern opacity-30 pointer-events-none" />
                  
                  <svg viewBox="0 0 160 100" className="w-full h-full text-slate-300">
                    <rect x="5" y="5" width="150" height="90" rx="4" fill="none" stroke="currentColor" strokeWidth="1" />
                    <line x1="80" y1="5" x2="80" y2="95" stroke="currentColor" strokeWidth="0.75" />
                    {/* Air conditioning unit */}
                    <rect x="65" y="15" width="30" height="10" rx="2" fill="#0066FF" opacity="0.8" />
                    <circle cx="80" cy="50" r="15" fill="none" stroke="#00D4FF" strokeWidth="1" strokeDasharray="3,3" />
                  </svg>

                  {/* Overlaid quote badge */}
                  <div className="absolute bottom-3 left-3 bg-dark-navy text-white text-[10px] font-bold py-1.5 px-3 rounded-lg shadow-md border border-slate-800">
                    "Precision Sourcing. Zero Vendor Lock-in."
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. STORY & 2x3 METRICS PANEL */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Story text */}
          <div className="lg:col-span-6 flex flex-col gap-5 text-left">
            <ScrollReveal variant="fadeLeft">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-dark-navy tracking-tight">
                Complete Turnkey Project Ownership
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mt-2 font-medium">
                {coreInfo.introduction}
              </p>
              <p className="text-sm text-slate-500 leading-relaxed font-semibold">
                {coreInfo.modelDescription}
              </p>
              <div className="bg-slate-50 border-l-4 border-primary-blue p-4 rounded-r-xl mt-2">
                <p className="text-xs text-slate-600 leading-relaxed italic font-bold">
                  "Unlike generic retailers, we take complete responsibility for validation reports, FSSAI layouts, and 24/7 service backup. You operate your business; we manage the cold."
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right 2x3 Metrics Panel */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { val: "15+", label: "Years Experience" },
              { val: "250+", label: "Completed Projects" },
              { val: "1500+", label: "Installations" },
              { val: "100%", label: "CDSCO Compliance" },
              { val: "5+", label: "Global Tech Brands" },
              { val: "24/7", label: "Operations SLA" }
            ].map((metric, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-center shadow-sm hover:border-primary-blue/30 transition-colors">
                <span className="font-display font-black text-2xl sm:text-3xl text-primary-blue block">
                  {metric.val}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 block">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES (6 horizontal cards) */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Our Foundations
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Values That Drive Precision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.08}>
                <div className="bg-white border border-slate-200/80 p-5 rounded-xl flex items-start gap-4 hover:border-primary-blue/30 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-lg bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center shrink-0">
                    {valueIcons[idx] || <Target className="w-5 h-5 text-primary-blue" />}
                  </div>
                  <div className="text-left flex flex-col gap-1">
                    <h3 className="font-display font-bold text-base text-dark-navy">{v.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">{v.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROCESS TIMELINE STEPS */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Engineering Workflow
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Our Turnkey Integration Timeline
            </h2>
          </div>

          {/* Stepper Vertical Layout */}
          <div className="relative border-l-2 border-slate-100 max-w-3xl mx-auto pl-8 flex flex-col gap-10">
            {timelineSteps.map((step, idx) => (
              <ScrollReveal key={idx} variant="fadeLeft" delay={idx * 0.08} className="relative">
                {/* Bullet circle */}
                <div className="absolute -left-[42px] top-1 w-6 h-6 rounded-full bg-white border-2 border-primary-blue flex items-center justify-center shadow-sm">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-blue" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold text-primary-blue uppercase tracking-widest bg-primary-blue/5 border border-primary-blue/10 px-2 py-0.5 rounded">
                    Phase {step.num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-dark-navy mt-1.5 mb-1">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">{step.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP PROFILE CARDS */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Key Experts
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Refrigeration Engineering Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((l, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.1}>
                <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col justify-between h-full hover:shadow-lg transition-all group">
                  <div className="flex flex-col gap-3">
                    {/* Initial Circle placeholder */}
                    <div className="w-12 h-12 rounded-full bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center">
                      <span className="font-display font-black text-sm text-primary-blue">
                        {l.name.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <div className="text-left">
                      <h3 className="font-display font-bold text-base text-dark-navy leading-none">{l.name}</h3>
                      <span className="text-[10px] text-primary-blue font-extrabold uppercase tracking-wide mt-1 block">{l.role}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1 font-semibold">{l.desc}</p>
                  </div>
                  <div className="border-t border-slate-100 pt-3 mt-4 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 font-bold">Engineering Active</span>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary-blue transition-colors">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPLIANCES */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Trust & Qualifications
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Audit-Ready Engineering Compliances
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center max-w-5xl mx-auto">
            {[
              { code: "ISO 9001:2015", label: "Quality System" },
              { code: "ISO 14001:2015", label: "Environmental Mgt" },
              { code: "ISO 45001:2018", label: "Health & Safety" },
              { code: "CE Certified", label: "Machinery Safety" },
              { code: "NSIC Registered", label: "Government Vendor" },
              { code: "MSME Registered", label: "National Enterprise" }
            ].map((c, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col items-center justify-center gap-1 shadow-sm">
                <Award className="w-6 h-6 text-primary-blue mb-1" />
                <span className="text-xs font-bold text-dark-navy block">{c.code}</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER (Large dark B2B banner with video preview block representation) */}
      <section className="bg-dark-navy text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
              Avoid Project Deficiencies. <br />
              <span className="text-accent-cyan">Trust Sourcing Specialists.</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-xl">
              We audit physical spaces, compute heat-transmission coefficients, coordinate machinery delivery across multiple global suppliers, perform pull-down test runs, and issue FSSAI/CDSCO manuals.
            </p>
            <div className="mt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary-blue hover:bg-white hover:text-dark-navy text-white px-7 py-3.5 rounded-xl text-xs font-bold tracking-wide transition-colors shadow-lg shadow-primary-blue/20"
              >
                Connect With An Engineer
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Video preview representation */}
          <div className="lg:col-span-5">
            <div className="w-full aspect-video bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center relative group cursor-pointer overflow-hidden">
              <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.5))" }} />
              
              {/* Play symbol */}
              <div className="w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center relative z-10 shadow-lg group-hover:scale-115 transition-transform duration-300">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </div>
              <span className="absolute bottom-3 left-3 text-[10px] text-slate-400 font-bold uppercase tracking-widest z-10 bg-slate-950/80 px-2 py-0.5 rounded">
                Watch Sourcing Walkthrough
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
