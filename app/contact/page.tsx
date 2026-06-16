"use client";
import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageSquare, ArrowRight, BookOpen } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";
import Accordion from "@/components/ui/Accordion";
import { faqs } from "@/lib/data/readmeData";

type FaqCategory = "fundamentals" | "operational" | "refrigeration" | "compliance";

export default function ContactPage() {
  const [activeFaqCat, setActiveFaqCat] = useState<FaqCategory>("fundamentals");

  const officeLocations = [
    {
      city: "Navi Mumbai (HQ)",
      type: "Corporate & Project Engineering",
      address: "Logistics & Engineering Tower, Sector 15, Vashi, Navi Mumbai, MH - 400703",
      phone: "+91 22 4976 3200",
      email: "hq@dewdropssystems.com"
    },
    {
      city: "Nasik Regional Office",
      type: "Agricultural Sourcing Hub",
      address: "Krishi Vikas Complex, Trimbak Road, Nasik, MH - 422007",
      phone: "+91 253 268 4500",
      email: "nasik@dewdropssystems.com"
    },
    {
      city: "Pune Service Center",
      type: "Pharma Compliance & Redundancy SLAs",
      address: "Biotech Corridor, Phase 2, Hinjewadi, Pune, MH - 411057",
      phone: "+91 20 6689 7400",
      email: "pune@dewdropssystems.com"
    }
  ];

  const getFaqItems = () => {
    return faqs[activeFaqCat];
  };

  return (
    <div className="w-full bg-[#0F172A] overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-16 bg-grid-pattern border-b border-slate-900">
        <div className="absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-[#009DFF]/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center flex flex-col items-center gap-6">
          <ScrollReveal variant="fadeDown">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Get In Touch
            </span>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
              Let's Build Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009DFF] to-[#00D4FF] glow-text">
                Cold Solution
              </span>
            </h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-3xl">
              Connect with our project engineering team. Submit your layout specifications and thermodynamic goals below to request an official quote.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. FORM & LOCATIONS */}
      <section className="py-24 bg-slate-950/20 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="fadeLeft">
              <ContactForm />
            </ScrollReveal>
          </div>

          {/* Right Column: Office coordinates & WhatsApp */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            <ScrollReveal variant="fadeRight">
              <h2 className="font-display font-bold text-xl text-white border-b border-slate-900 pb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#00D4FF]" /> Our Corporate Coordinates
              </h2>
              <div className="flex flex-col gap-6 mt-4">
                {officeLocations.map((loc, idx) => (
                  <div key={idx} className="bg-slate-900/30 border border-slate-800 p-5 rounded-xl premium-border">
                    <h3 className="font-display font-bold text-white text-base">{loc.city}</h3>
                    <span className="text-[10px] text-[#009DFF] uppercase tracking-wider font-semibold block mt-0.5">{loc.type}</span>
                    <p className="text-xs text-slate-400 leading-relaxed mt-3">{loc.address}</p>
                    <div className="flex flex-col gap-1.5 mt-4 pt-4 border-t border-slate-900 text-xs">
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[#009DFF]" />
                        <a href={`tel:${loc.phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">{loc.phone}</a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#009DFF]" />
                        <a href={`mailto:${loc.email}`} className="hover:text-white transition-colors">{loc.email}</a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp Floating-like layout banner */}
              <div className="bg-[#25D366]/10 border border-[#25D366]/30 p-6 rounded-2xl flex flex-col gap-4 mt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm">Need a Fast Assessment?</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">Chat directly with a solution designer on WhatsApp.</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/912249763200?text=Hi%20Dew%20Drops%20Systems!%20I'm%20interested%20in%20learning%2520more%2520about%2520cold%2520storage%2520solutions."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold tracking-wide py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  Launch WhatsApp Chat
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. GOOGLE MAPS PLACEHOLDER */}
      <section className="py-24 bg-grid-pattern relative border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full">
              Locations
            </span>
            <h2 className="font-display font-bold text-2xl text-white tracking-tight">
              Interactive Sourcing Networks
            </h2>
          </div>

          <ScrollReveal variant="scaleIn">
            {/* Styled dark SVG map overlay representing HQ & regional sites */}
            <div className="w-full aspect-[21/9] bg-[#0b0f19] border border-slate-800 rounded-3xl relative overflow-hidden flex items-center justify-center p-4 shadow-xl">
              <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
              
              {/* Graphic map mockup */}
              <div className="w-full h-full max-w-2xl relative opacity-40 flex items-center justify-center pointer-events-none select-none">
                <svg className="w-full h-full text-slate-800" viewBox="0 0 400 300" fill="currentColor">
                  {/* Simplified India boundary points path */}
                  <path d="M120,40 L160,20 L220,10 L280,30 L290,90 L260,110 L280,150 L250,180 L220,240 L190,280 L180,290 L170,250 L150,220 L130,200 L120,150 L110,120 L120,80 Z" />
                </svg>
                {/* Location markers */}
                <div className="absolute top-[60%] left-[45%] w-3 h-3 bg-[#009DFF] rounded-full animate-ping" />
                <div className="absolute top-[60%] left-[45%] w-2 h-2 bg-[#009DFF] rounded-full" />
                <div className="absolute top-[52%] left-[42%] w-2 h-2 bg-[#00D4FF] rounded-full" />
                <div className="absolute top-[68%] left-[49%] w-2 h-2 bg-[#00D4FF] rounded-full" />
              </div>

              {/* Float badge */}
              <div className="absolute bottom-6 left-6 bg-slate-900/95 border border-slate-850 p-4 rounded-xl text-left shadow-lg max-w-xs relative z-10">
                <p className="text-xs font-bold text-white">Indian Service Centers Coverage</p>
                <p className="text-[10px] text-slate-400 mt-1">
                  Our network supports 24/7 technical assistance SLAs in all major logistics corridors and agricultural districts across India.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. FAQ ACCORDION */}
      <section className="py-24 bg-slate-950/20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#00D4FF] bg-[#00D4FF]/10 px-3 py-1 rounded-full flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> FAQs
            </span>
            <h2 className="font-display font-bold text-3xl text-white tracking-tight">
              Frequently Answered Questions
            </h2>
          </div>

          {/* Categorized Tab Nav */}
          <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto no-scrollbar pb-2">
            {[
              { id: "fundamentals", label: "Cold Room Basics" },
              { id: "operational", label: "Operational Rules" },
              { id: "refrigeration", label: "Refrigeration Loop" },
              { id: "compliance", label: "Audit Compliance" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFaqCat(cat.id as FaqCategory)}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeFaqCat === cat.id
                    ? "bg-[#009DFF]/15 text-[#00D4FF] border border-[#009DFF]/40"
                    : "bg-slate-900/20 text-slate-400 border border-slate-900 hover:border-slate-800 hover:text-slate-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ Accordion container */}
          <ScrollReveal variant="fadeUp">
            <Accordion items={getFaqItems()} />
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
