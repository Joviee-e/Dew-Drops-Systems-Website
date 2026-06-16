"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Thermometer, Zap, Award, FlameKindling, LayoutGrid } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import LogoMarquee from "@/components/ui/LogoMarquee";
import Estimator from "@/components/ui/Estimator";
import StatCounter from "@/components/ui/StatCounter";
import { coreInfo, services, industries, projects, testimonials, metrics } from "@/lib/data/readmeData";

export default function HomePage() {
  // Take first 3 services for Home highlights
  const featuredServices = services.slice(0, 3);
  // Take first 4 industries for Home highlights
  const featuredIndustries = industries.slice(0, 4);
  // Take first 3 projects for case study previews
  const featuredProjects = projects.slice(0, 3);
  // Take first 3 testimonials
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <div className="w-full bg-[#0F172A] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 bg-grid-pattern relative">
        {/* Glow leaks */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#009DFF]/10 blur-[130px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#00D4FF]/5 blur-[120px] rounded-full pointer-events-none translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          {/* Hero Content */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <ScrollReveal variant="fadeDown" delay={0.1}>
              <div className="inline-flex items-center gap-2 bg-[#009DFF]/10 border border-[#009DFF]/30 px-3 py-1 rounded-full text-xs font-semibold text-[#00D4FF] tracking-wider uppercase">
                <Award className="w-3.5 h-3.5" /> Complete Refrigeration Solution Provider
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.2}>
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
                Cold Storage <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                  Done Right
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.3}>
              <p className="text-base sm:text-lg text-slate-300 font-semibold tracking-wide leading-relaxed max-w-2xl">
                Your products demand precision. Your business demands reliability. We deliver both.
              </p>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mt-2">
                Dew Drops Systems engineers, installs, and supports complete cold room solutions designed specifically for your requirements. From farm-fresh produce to pharmaceutical compounds, from dairy products to seafood inventory—we create temperature-controlled environments that preserve quality, ensure compliance, and optimize your operational costs.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.4}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-4">
                <Link
                  href="/contact"
                  className="bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#009DFF]/20 hover:shadow-[#009DFF]/30 transition-all duration-300 hover:scale-[1.02]"
                >
                  Schedule a Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/solutions"
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center transition-all duration-300"
                >
                  Discover Our Solutions
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Hero Graphic / Interactive Specs Preview */}
          <div className="lg:col-span-5 hidden lg:block relative">
            <ScrollReveal variant="scaleIn" delay={0.3}>
              <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl backdrop-blur-md relative overflow-hidden shadow-2xl premium-border">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#009DFF]/20 to-transparent blur-md pointer-events-none" />
                
                <h3 className="font-display font-bold text-white text-lg border-b border-slate-800 pb-3 flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-[#00D4FF]" />
                  System Architectures
                </h3>
                
                <div className="flex flex-col gap-4 mt-6">
                  {[
                    { label: "Design Approach", val: "Custom Engineered (No generic packages)" },
                    { label: "Equipment Sourcing", val: "Bitzer, Danfoss, Copeland, Daikin, Carrier" },
                    { label: "Target Sectors", val: "Food Processing, Agri, Pharma, Dairy" },
                    { label: "Redundancy Loops", val: "Auto Lead-Lag Dual Systems (WHO GMP Compliant)" },
                  ].map((spec, idx) => (
                    <div key={idx} className="flex justify-between items-start gap-4 text-xs">
                      <span className="text-slate-400 shrink-0">{spec.label}</span>
                      <span className="text-white font-semibold text-right">{spec.val}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-[#0b0f19]/80 border border-slate-850 p-4 rounded-xl mt-6 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#00D4FF]" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-white">Full Turnkey Execution</p>
                    <p className="text-[10px] text-slate-500">Design + Machinery Procurement + Installation + SLA Support</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. TRUST INDICATORS & PARTNERS */}
      <section className="bg-slate-950/30 border-y border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#009DFF] mb-8">
            Trusted by Leading Enterprises & Sourcing from Global Technology Leaders
          </p>
          <LogoMarquee />
        </div>
      </section>

      {/* 3. SOLUTIONS OVERVIEW */}
      <section className="py-24 bg-grid-pattern relative">
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-[#009DFF]/2 blur-[150px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              What We Do
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Engineering Refrigeration Solutions
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              We design, source, build, and maintain integrated cold environments. We are system solutions providers, not machinery retailers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, idx) => (
              <ScrollReveal key={service.id} variant="fadeUp" delay={idx * 0.15}>
                <div className="h-full bg-slate-900/30 border border-slate-800 p-8 rounded-2xl flex flex-col justify-between hover:border-[#009DFF]/40 hover:bg-slate-900/60 transition-all duration-300 group premium-border">
                  <div className="flex flex-col gap-4">
                    <span className="font-display font-black text-3xl text-[#009DFF]/20 group-hover:text-[#00D4FF]/30 transition-colors">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display font-bold text-xl text-white group-hover:text-[#00D4FF] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                  <Link
                    href={`/services#${service.id}`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#00D4FF] group-hover:text-white mt-6 transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors"
            >
              Explore all cooling & storage solution types
              <ArrowRight className="w-4 h-4 animate-pulse" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES OVERVIEW */}
      <section className="py-24 bg-slate-950/30 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
            <div className="flex flex-col gap-4 text-left">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full w-fit">
                Who We Serve
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                Industry-Specific Custom Architectures
              </h2>
            </div>
            <p className="text-slate-400 text-sm max-w-md text-left leading-relaxed">
              Every vertical carries unique regulatory rules and biological load challenges. We engineer custom designs tailored to your specific product parameters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredIndustries.map((industry, idx) => (
              <ScrollReveal key={industry.id} variant="fadeUp" delay={idx * 0.1}>
                <div className="h-full bg-slate-900/20 border border-slate-900 p-6 rounded-2xl flex flex-col justify-between hover:border-slate-800 hover:bg-slate-900/40 transition-all duration-300 group premium-border">
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#00D4FF] transition-colors">
                      {industry.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {industry.challenges[0]}
                    </p>
                    <div className="border-t border-slate-900 pt-3 mt-2">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Typical Range:</span>
                      <p className="text-xs text-slate-300 font-medium mt-0.5">{industry.tempRanges[0].range}</p>
                    </div>
                  </div>
                  <Link
                    href={`/industries#${industry.id}`}
                    className="flex items-center gap-1 text-xs text-[#009DFF] group-hover:text-white mt-6 transition-colors"
                  >
                    View Setup Details
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors"
            >
              Explore all industries served (Pharma, Seafood, Hospitality, etc)
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. COLD ROOM ESTIMATOR */}
      <section className="py-24 bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Sizing Calculator
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Interactive Capacity & Budget Estimator
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Right-sizing refrigeration prevents machinery bottlenecking and keeps operational energy costs optimized. Estimate your parameters below.
            </p>
          </div>

          <ScrollReveal variant="scaleIn">
            <Estimator />
          </ScrollReveal>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section className="py-24 bg-slate-950/30 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Case Studies
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Refrigeration Projects That Deliver Results
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              We help agricultural hubs, dairy networks, and medical manufacturers extend shelf lives, eliminate product spoilages, and secure compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} variant="fadeUp" delay={idx * 0.15}>
                <div className="h-full bg-slate-900/30 border border-slate-800/80 p-8 rounded-2xl flex flex-col justify-between hover:border-[#009DFF]/40 transition-all duration-300 group premium-border">
                  <div className="flex flex-col gap-4">
                    <span className="text-[10px] font-bold text-[#00D4FF] uppercase tracking-widest bg-[#00D4FF]/10 px-2.5 py-1 rounded-full w-fit">
                      {project.industry} Case Study
                    </span>
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-[#00D4FF] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-4">
                      {project.challenge}
                    </p>

                    {/* Result Metrics Grid */}
                    <div className="grid grid-cols-3 gap-2 bg-[#0b0f19]/60 border border-slate-850 p-4 rounded-xl mt-2 text-center">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="flex flex-col">
                          <span className="text-[9px] text-slate-500 uppercase font-semibold">{m.label}</span>
                          <span className="text-xs font-bold text-white mt-0.5">{m.after}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/projects#${project.id}`}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#009DFF] group-hover:text-white mt-6 transition-colors"
                  >
                    View Full Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors"
            >
              Browse all B2B projects & metrics reports
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. STATISTICS SECTION */}
      <section className="py-24 bg-grid-pattern relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { val: metrics.years, label: "Years of Operation", suffix: "+ Years" },
              { val: metrics.projectsCompleted, label: "Completed Projects", suffix: "+" },
              { val: metrics.installations, label: "Active Installations", suffix: "+" },
              { val: metrics.activeCustomers, label: "Happy Client Partners", suffix: "+" },
            ].map((stat, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.1} className="text-center flex flex-col gap-2">
                <StatCounter
                  value={stat.val}
                  suffix={stat.suffix}
                  className="font-display font-black text-4xl sm:text-5xl text-[#00D4FF] glow-text"
                />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {stat.label}
                </span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-24 bg-slate-950/30 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Testimonials
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Trusted by Operations Leaders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTestimonials.map((t, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={idx * 0.15}>
                <div className="h-full bg-slate-900/30 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between hover:border-slate-700 hover:bg-slate-900/40 transition-all duration-300 premium-border">
                  <p className="text-sm text-slate-300 italic leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div className="border-t border-slate-900/80 pt-4 mt-6">
                    <p className="text-sm font-bold text-white">{t.name}</p>
                    <p className="text-xs text-slate-500 font-medium">
                      {t.title}, <span className="text-slate-400">{t.organization}</span>
                    </p>
                    <span className="inline-block text-[9px] text-[#00D4FF] uppercase tracking-widest font-semibold mt-1">
                      {t.industry} Sector
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA SECTION */}
      <section className="py-28 bg-grid-pattern relative">
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-8">
          <ScrollReveal variant="fadeDown">
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              Ready to Design Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                Cold Storage Infrastructure?
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.1}>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              One trusted partner. Complete refrigeration engineering responsibility. From initial heat-load calculations through CDSCO/FSSAI compliance certifications to 24/7 technical support.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
              <Link
                href="/contact"
                className="w-full sm:w-auto bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#009DFF]/20 hover:shadow-[#009DFF]/30 transition-all duration-300 hover:scale-[1.02]"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/partners"
                className="w-full sm:w-auto bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl flex items-center justify-center transition-all duration-300"
              >
                Learn About Sourcing Partners
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
