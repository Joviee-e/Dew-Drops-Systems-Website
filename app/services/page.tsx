"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Target, Hammer, Laptop, Cpu, PhoneCall, Award, ChevronRight, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import InteractiveProcess from "@/components/ui/InteractiveProcess";
import { services } from "@/lib/data/readmeData";

export default function ServicesPage() {
  const getIcon = (id: string) => {
    switch (id) {
      case "cold-room-installation":
        return <Hammer className="w-5 h-5 text-primary-blue" />;
      case "refrigeration-systems":
        return <Cpu className="w-5 h-5 text-primary-blue" />;
      case "turnkey-projects":
        return <Target className="w-5 h-5 text-primary-blue" />;
      case "warehousing-solutions":
        return <ShieldCheck className="w-5 h-5 text-primary-blue" />;
      case "machinery-procurement":
        return <Cpu className="w-5 h-5 text-primary-blue" />;
      case "consultation-services":
        return <Laptop className="w-5 h-5 text-primary-blue" />;
      case "maintenance-support":
        return <PhoneCall className="w-5 h-5 text-primary-blue" />;
      default:
        return <Cpu className="w-5 h-5 text-primary-blue" />;
    }
  };

  const advantages = [
    { title: "Single Integrator Responsibility", desc: "No coordination headaches across sub-contractors. We design, source, build, and support your facilities." },
    { title: "Thermodynamic Load Audits", desc: "We compute regional heat transmission indexes to right-size compressors, saving up to 25% on power bills." },
    { title: "Strategic Brand Sourcing", desc: "Access to Bitzer, Danfoss, Copeland, and Carrier models with zero locked-in brand bias." },
    { title: "B2B Cost Efficiencies", desc: "We coordinate factory logistics, container shipping, and site delivery, passing on wholesale B2B pricing." },
    { title: "Audit-Ready Validation", desc: "All pharma and food chambers include full IQ/OQ/PQ validation packs to pass strict inspector checks." },
    { title: "24/7 SLA Response Dispatch", desc: "Critical refrigeration alarms route immediately to our support center for immediate technician dispatches." }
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
              <span className="text-slate-600">Services</span>
            </div>

            <ScrollReveal variant="fadeUp">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-dark-navy leading-tight tracking-tight">
                Our Sourcing <br />
                <span className="text-primary-blue">& Services</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                From heat-load sizing calculations to turnkey assembly and CDSCO compliant certifications, we take complete engineering ownership.
              </p>
            </ScrollReveal>
          </div>

          {/* Right side representation of Chamber */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="scaleIn" delay={0.2}>
              <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-lg relative">
                <div className="w-full aspect-video bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-center items-center p-6 relative overflow-hidden">
                  <div className="absolute inset-0 map-grid-pattern opacity-30 pointer-events-none" />
                  
                  {/* Chamber schematic */}
                  <svg viewBox="0 0 100 60" className="w-24 h-24 text-primary-blue mb-2">
                    <rect x="5" y="5" width="90" height="50" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    <line x1="50" y1="5" x2="50" y2="55" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2,2" />
                    <path d="M 15 15 L 35 35 M 85 15 L 65 35" stroke="currentColor" strokeWidth="1" />
                  </svg>
                  
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Turnkey Chamber Design Blueprint</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. SERVICES GRID (6 services checklist cards) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Deliverables
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Our Sourcing & Integration Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, idx) => (
              <div key={service.id} className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-primary-blue/40 hover:bg-white transition-all shadow-sm text-left">
                <div className="flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center shrink-0">
                    {getIcon(service.id)}
                  </div>
                  <h3 className="font-display font-bold text-lg text-dark-navy leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    {service.shortDesc}
                  </p>
                  
                  {/* Tasks bullet list */}
                  <ul className="flex flex-col gap-2 mt-2 border-t border-slate-200/60 pt-4">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Key Deliverables:</span>
                    {service.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs text-slate-600 flex items-start gap-1.5 font-medium">
                        <Check className="w-3.5 h-3.5 text-primary-blue shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/contact?requirement=${service.id}`}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary-blue mt-6 hover:translate-x-1 transition-transform"
                >
                  Request Service Consultation
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STEPPER (Dark navy row) */}
      <section className="bg-dark-navy text-white py-20 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-accent-cyan bg-primary-blue/20 border border-primary-blue/30 px-3 py-1 rounded-full">
              Process Flow
            </span>
            <h2 className="font-display font-black text-3xl text-white tracking-tight">
              Turnkey Project Milestones Timeline
            </h2>
          </div>

          <InteractiveProcess />
        </div>
      </section>

      {/* 4. CHOOSE US / ADVANTAGES (6 items) */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Why Us
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Our Sourcing & Integration Advantages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-primary-blue/40 hover:shadow-md transition-all flex flex-col gap-3 text-left">
                <div className="w-8 h-8 rounded-full bg-primary-blue/5 border border-primary-blue/10 flex items-center justify-center shrink-0">
                  <Award className="w-4.5 h-4.5 text-primary-blue" />
                </div>
                <h4 className="font-display font-bold text-base text-dark-navy">{adv.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
