"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Thermometer, Zap, Award, Check, Play, UserCheck, Phone, Mail, FileText } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import LogoMarquee from "@/components/ui/LogoMarquee";
import Estimator from "@/components/ui/Estimator";
import StatCounter from "@/components/ui/StatCounter";
import ContactForm from "@/components/ui/ContactForm";
import { coreInfo, services, industries, projects, testimonials, metrics } from "@/lib/data/readmeData";

export default function HomePage() {
  const featuredServices = services.slice(0, 3);
  const featuredIndustries = industries.slice(0, 6); // 6 detailed vertical cards
  const featuredProjects = projects.slice(0, 4); // Nashik, Pune, Hyderabad, Kochi case studies
  const featuredTestimonials = testimonials.slice(0, 4); // 4 columns grid

  // Solutions grid data (8 items)
  const solutionsGrid = [
    { title: "Modular Cold Chambers", desc: "Polyurethane insulated spaces (100-150mm panels) for high efficiency.", icon: <LayersIcon /> },
    { title: "Industrial Blast Freezers", desc: "Rapid pull-down from -35°C to preserve cellular texture in seafood & meats.", icon: <SnowflakeIcon /> },
    { title: "Controlled Atmosphere (CA) Rooms", desc: "Nitrogen, carbon, and humidity scrubber loops extending fresh fruit shelf lives.", icon: <WindIcon /> },
    { title: "Rapid Milk Chilling Systems", desc: "Vessel integrations chilling dairy harvests from 35°C to 4°C within 2 hours.", icon: <MilkIcon /> },
    { title: "Multi-Zone Facilities", desc: "Large logistics warehousing dividing frozen storage from tempered zones.", icon: <LayoutGridIcon /> },
    { title: "Ripening Chambers", desc: "Automated ethylene gas dosing and temperature profiles for uniform ripening.", icon: <SunIcon /> },
    { title: "Process Hall Ventilation", desc: "Hygiene-compliant airflow systems preserving processing line safety.", icon: <ActivityIcon /> },
    { title: "Ongoing Support & SLAs", desc: "Preventive maintenance, sensor audits, and priority emergency dispatches.", icon: <ShieldIcon /> },
  ];

  return (
    <div className="w-full bg-white overflow-hidden text-slate-800">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-8 md:pt-16 pb-16 bg-[#F8FAFC]">
        {/* Soft layout highlights */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary-blue/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-accent-cyan/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          {/* Hero Content */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <ScrollReveal variant="fadeDown" delay={0.1}>
              <div className="inline-flex items-center gap-2 bg-primary-blue/10 border border-primary-blue/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-primary-blue tracking-wide uppercase">
                <Award className="w-4 h-4 shrink-0" /> Complete Refrigeration Solutions Integrator
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.2}>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-dark-navy leading-[1.08] tracking-tight">
                Cold Storage <br />
                <span className="text-primary-blue">Done Right</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.3}>
              <p className="text-base sm:text-lg text-slate-600 font-semibold leading-relaxed max-w-2xl">
                Your products demand precision. Your business demands reliability. We deliver both.
              </p>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-2xl mt-1">
                Dew Drops Systems engineers, installs, and supports integrated cold storage solutions. From farm-fresh produce to CDSCO-compliant vaccine storage, from bulk milk chilling to seafood blast freezers—we create temperature-controlled environments that reduce risk, ensure audit compliance, and optimize your operating costs.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.4}>
              <div className="flex flex-wrap items-center gap-4 mt-2">
                <Link
                  href="#estimator"
                  className="bg-primary-blue hover:bg-dark-navy text-white font-bold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-primary-blue/10 transition-colors"
                >
                  Get Project Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/solutions"
                  className="bg-white border border-slate-200 hover:border-slate-350 text-slate-700 hover:text-dark-navy font-bold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
                >
                  <Play className="w-4 h-4 fill-slate-500 text-slate-500 group-hover:fill-dark-navy" />
                  Explore Solutions
                </Link>
              </div>
            </ScrollReveal>

            {/* 4 horizontal badges */}
            <ScrollReveal variant="fadeUp" delay={0.5}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-200/60 pt-6 mt-4">
                {[
                  { tag: "CDSCO Compliant", desc: "WHO-GMP Certified" },
                  { tag: "FSSAI Aligned", desc: "Hygienic Clean Room" },
                  { tag: "ISO 9001:2015", desc: "Quality Standard" },
                  { tag: "Strategic Sourcing", desc: "No Brand Lock-in" }
                ].map((badge, bidx) => (
                  <div key={bidx} className="flex flex-col border-l-2 border-primary-blue pl-3">
                    <span className="text-xs font-bold text-dark-navy">{badge.tag}</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{badge.desc}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Hero Chamber Diagram Graphics */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <ScrollReveal variant="scaleIn" delay={0.3}>
              <div className="bg-white border border-slate-200/80 p-6 rounded-3xl relative overflow-hidden shadow-xl">
                {/* SVG Blueprint representation of Cold Room */}
                <div className="w-full aspect-square bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between p-5 relative">
                  <div className="absolute top-2 right-2 bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded text-[10px] font-bold">
                    System Active
                  </div>
                  
                  {/* Blueprint Graphic */}
                  <svg viewBox="0 0 200 150" className="w-full flex-grow text-slate-300">
                    <rect x="10" y="10" width="180" height="130" rx="5" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="10" y1="75" x2="190" y2="75" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="100" y1="10" x2="100" y2="140" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                    
                    {/* Airflow cycles */}
                    <path d="M 30 40 Q 100 20 170 40 Q 180 80 170 110 Q 100 130 30 110 Q 20 80 30 40" fill="none" stroke="#0066FF" strokeWidth="1.5" strokeDasharray="2,2" opacity="0.6" />
                    
                    {/* Sensor circles */}
                    <circle cx="50" cy="50" r="4" fill="#00D4FF" className="animate-ping" />
                    <circle cx="50" cy="50" r="2.5" fill="#0066FF" />
                    
                    <circle cx="150" cy="100" r="4" fill="#00D4FF" className="animate-ping" style={{ animationDelay: "1s" }} />
                    <circle cx="150" cy="100" r="2.5" fill="#0066FF" />

                    <text x="100" y="80" fill="#64748B" fontSize="8" fontWeight="bold" textAnchor="middle">
                      THERMO-CYCLE DIAGRAM
                    </text>
                  </svg>

                  {/* Floating Specs Card */}
                  <div className="bg-dark-navy text-white border border-slate-800 p-4 rounded-xl shadow-lg flex flex-col gap-1.5 relative mt-3">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-800 pb-1">
                      <span>CHAMBER LOAD SPEC</span>
                      <span className="text-primary-blue font-bold">ACTIVE LOCK</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Target Range</span>
                      <span className="text-[#00D4FF]">-20°C to +15°C</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Coil GWP Index</span>
                      <span>Eco Low-Emission</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Hero Footer Pill Overlay - Design/Supply/Install/Support */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 border border-slate-200 shadow-md rounded-full px-6 py-2.5 hidden md:flex items-center gap-6 z-20 text-xs font-bold text-slate-600">
          <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-primary-blue" /> Thermodynamic Design</span>
          <span className="text-slate-200">|</span>
          <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-primary-blue" /> Equipment Procurement</span>
          <span className="text-slate-200">|</span>
          <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-primary-blue" /> Precision Installation</span>
          <span className="text-slate-200">|</span>
          <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-primary-blue" /> Scheduled Maintenance & SLA</span>
        </div>
      </section>

      {/* 2. PARTNERS MARQUEE */}
      <section className="bg-white py-10 border-b border-slate-150">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6">
            Leveraging Strategic Partnerships with Global Technology Leaders
          </p>
          <LogoMarquee />
        </div>
      </section>

      {/* 3. INDUSTRIES (6 Detailed Cards) */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Sectors Served
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-dark-navy tracking-tight">
              Tailored Environments for Key Industries
            </h2>
            <p className="text-slate-500 text-sm max-w-xl">
              Every vertical carries unique regulatory requirements and load characteristics. We custom engineer systems matched specifically to your operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredIndustries.map((ind, idx) => (
              <ScrollReveal key={ind.id} variant="fadeUp" delay={idx * 0.1}>
                <div className="bg-white border border-slate-200/80 rounded-2xl p-6 hover:border-primary-blue hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full group">
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <h3 className="font-display font-black text-lg text-dark-navy group-hover:text-primary-blue transition-colors">
                        {ind.name}
                      </h3>
                      {/* Sub-tag indicating range */}
                      <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded">
                        {ind.tempRanges[0]?.range || "Variable Temp"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                      {ind.challenges[0]}
                    </p>
                    <ul className="flex flex-col gap-1.5 mt-2 border-t border-slate-100 pt-3">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Solution Blueprint:</span>
                      {ind.solutions.slice(0, 2).map((sol, sIdx) => (
                        <li key={sIdx} className="text-xs text-slate-600 flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-primary-blue shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={`/industries#${ind.id}`}
                    className="flex items-center gap-1 text-xs font-bold text-primary-blue mt-6 group-hover:translate-x-1 transition-transform"
                  >
                    View Operational Setup
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SOLUTIONS GRID (2x4 layout) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-5 flex flex-col gap-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full w-fit">
                Refrigeration Engineering
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-dark-navy tracking-tight leading-tight">
                Our Solutions Portfolio
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                We design and integrate standard-compliant cold storage facilities. We focus on low-GWP refrigerants, high heat pull-down efficiency, and failover redundancy.
              </p>
              <div className="mt-2">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-primary-blue text-white font-bold text-xs px-5 py-3 rounded-lg transition-colors"
                >
                  View Solution Specifications
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
            
            {/* 2x4 grid of solutions */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {solutionsGrid.map((sol, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200/80 p-5 rounded-xl flex gap-3 hover:bg-white hover:border-primary-blue/40 transition-colors shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-primary-blue/5 border border-primary-blue/15 flex items-center justify-center shrink-0 text-primary-blue">
                    {sol.icon}
                  </div>
                  <div className="flex flex-col gap-1 text-left">
                    <h4 className="text-sm font-bold text-dark-navy">{sol.title}</h4>
                    <p className="text-xs text-slate-500 leading-normal">{sol.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. DYNAMIC CALCULATOR */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal variant="scaleIn">
            <Estimator />
          </ScrollReveal>
        </div>
      </section>

      {/* 6. PROJECTS (Case studies grid with tags) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Proof in Execution
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-dark-navy tracking-tight">
              Case Studies & Commissioned Facilities
            </h2>
            <p className="text-slate-500 text-sm max-w-xl">
              Real metrics from actual cold room operations. We take responsibility for system validation, FSSAI clearance, and operational efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {featuredProjects.map((p, idx) => (
              <ScrollReveal key={p.id} variant="fadeUp" delay={idx * 0.1}>
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 hover:border-primary-blue/40 hover:bg-white transition-all duration-300 flex flex-col justify-between h-full shadow-sm">
                  <div className="flex flex-col gap-3.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-primary-blue uppercase tracking-widest bg-primary-blue/5 border border-primary-blue/10 px-2.5 py-1 rounded-full">
                        {p.industry} Sector
                      </span>
                      <span className="text-[10px] font-bold text-slate-400">
                        Timeline: {p.timeline}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-dark-navy leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      <strong>Challenge:</strong> {p.challenge}
                    </p>

                    {/* Dynamic Capacity Tags & Results */}
                    <div className="grid grid-cols-3 gap-2 bg-white border border-slate-200/60 p-3 rounded-xl mt-2 text-center shadow-inner">
                      {p.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="flex flex-col">
                          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{m.label}</span>
                          <span className="text-xs font-black text-dark-navy mt-0.5">{m.after}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Link
                    href={`/projects#${p.id}`}
                    className="flex items-center gap-1.5 text-xs font-bold text-primary-blue mt-5 hover:translate-x-1 transition-transform"
                  >
                    View Project Review
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STATS BAR (Dark Row with 4 counters) */}
      <section className="bg-dark-navy text-white py-16 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {[
            { val: metrics.years, label: "Years of Engineering Experience", suffix: "+ Yrs" },
            { val: metrics.projectsCompleted, label: "Cold Facilities Built", suffix: "+" },
            { val: metrics.installations, label: "Active Cooling Zones", suffix: "+" },
            { val: metrics.activeCustomers, label: "National Corporate Clients", suffix: "+" },
          ].map((stat, idx) => (
            <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.1} className="text-center flex flex-col gap-1.5">
              <StatCounter
                value={stat.val}
                suffix={stat.suffix}
                className="font-display font-black text-3xl sm:text-4xl text-accent-cyan"
              />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {stat.label}
              </span>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 8. TESTIMONIALS (4 columns grid) */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Client Reviews
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-dark-navy tracking-tight">
              Operational Performance Feedback
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTestimonials.map((t, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.1}>
                <div className="bg-white border border-slate-200/80 p-5 rounded-2xl flex flex-col justify-between h-full shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    {/* 5-star rating */}
                    <div className="flex gap-0.5 text-amber-500 mb-3">
                      {"★★★★★".split("").map((star, sIdx) => (
                        <span key={sIdx} className="text-sm">{star}</span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-600 italic leading-relaxed font-medium">
                      "{t.quote}"
                    </p>
                  </div>
                  <div className="border-t border-slate-100 pt-3.5 mt-5">
                    <p className="text-xs font-bold text-dark-navy leading-none">{t.name}</p>
                    <p className="text-[10px] text-slate-500 font-semibold mt-1">
                      {t.title}, <span className="text-slate-400 font-medium">{t.organization}</span>
                    </p>
                    <span className="inline-block text-[9px] text-primary-blue uppercase tracking-widest font-extrabold mt-1">
                      {t.industry} Sector
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT BANNER (Split layout banner, left coordinates, right callback form) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-md">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-blue/5 blur-[100px] rounded-full pointer-events-none" />

            {/* Left Contact Details & Coordinates */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary-blue">Request Callback</span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-dark-navy tracking-tight mt-1">
                  Ready to Start Your Cooling Project?
                </h3>
                <p className="text-slate-500 text-sm mt-2 leading-relaxed">
                  Fill out our short questionnaire. An engineering manager will call you back within 24 business hours to arrange a diagnostic heat-load audit.
                </p>
              </div>

              <div className="flex flex-col gap-4 border-y border-slate-200/60 py-6 my-2 text-xs text-slate-600 font-semibold">
                <a href="tel:+912249763200" className="flex items-center gap-3 hover:text-primary-blue transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+91 22 4976 3200 (Engineering HQ)</span>
                </a>
                <a href="mailto:info@dewdropssystems.com" className="flex items-center gap-3 hover:text-primary-blue transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>info@dewdropssystems.com</span>
                </a>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <span>WHO CDSCO & FSSAI Compliance Guarantee</span>
                </div>
              </div>
            </div>

            {/* Right Callback Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// Simple temporary icon components to avoid missing imports
function LayersIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m12 3-10 5 10 5 10-5-10-5Z" />
      <path d="m2 17 10 5 10-5" />
      <path d="m2 12 10 5 10-5" />
    </svg>
  );
}
function SnowflakeIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12h20M12 2v20M20 16l-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4" />
    </svg>
  );
}
function WindIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
    </svg>
  );
}
function MilkIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 18h12M6 22h12M12 2v4M8 6h8v12H8z" />
    </svg>
  );
}
function LayoutGridIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  );
}
function SunIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}
function ActivityIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
