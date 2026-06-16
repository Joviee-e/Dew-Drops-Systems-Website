"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare, ArrowRight, BookOpen, ChevronRight, Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ui/ContactForm";
import Accordion from "@/components/ui/Accordion";
import { faqs } from "@/lib/data/readmeData";

type FaqCategory = "fundamentals" | "operational" | "refrigeration" | "compliance";

export default function ContactPage() {
  const [activeFaqCat, setActiveFaqCat] = useState<FaqCategory>("fundamentals");

  const officeLocations = [
    {
      city: "Corporate Head Office (Pune)",
      type: "Project Sizing & Engineering HQ",
      address: "Logistics Tower, Sector 15, Hinjewadi Biotech Park, Pune, MH - 411057",
      phone: "+91 20 6689 7400",
      email: "pune@dewdropssystems.com"
    },
    {
      city: "South India Office (Bengaluru)",
      type: "Regional Cold Chain Sourcing Center",
      address: "Krishi Bhavan Complex, MG Road, Bengaluru, KA - 560001",
      phone: "+91 80 4910 8800",
      email: "south@dewdropssystems.com"
    },
    {
      city: "West India Office (Gujarat)",
      type: "Dairy & Marine Industrial Integrator",
      address: "Industrial GIDC Area, Phase 3, Anand, GJ - 388001",
      phone: "+91 2692 249 700",
      email: "west@dewdropssystems.com"
    }
  ];

  const getFaqItems = () => {
    return faqs[activeFaqCat] || [];
  };

  const faqItems = getFaqItems();
  const leftColFaqs = faqItems.filter((_, idx) => idx % 2 === 0);
  const rightColFaqs = faqItems.filter((_, idx) => idx % 2 === 1);

  return (
    <div className="w-full bg-white text-slate-800 overflow-hidden">
      
      {/* 1. HERO SECTION WITH BREADCRUMB */}
      <section className="bg-slate-50 pt-8 pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-6 flex flex-col gap-5 text-left">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Link href="/" className="hover:text-primary-blue transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-600">Contact Us</span>
            </div>

            <ScrollReveal variant="fadeUp">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-dark-navy leading-tight tracking-tight">
                Connect With <br />
                <span className="text-primary-blue">Our Team</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal variant="fadeUp" delay={0.1}>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Submit your project parameters to request a call back or schedule an on-site thermodynamic heat-load diagnostic audit.
              </p>
            </ScrollReveal>
          </div>

          {/* Right Sizing: Contact form right here */}
          <div className="lg:col-span-6">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 2. WHATSAPP BOX & 4 CONNECT POINTS */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#25D366]/5 border border-[#25D366]/20 p-6 sm:p-8 rounded-3xl">
            
            {/* Left green box */}
            <div className="lg:col-span-4 flex flex-col gap-4 text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-dark-navy text-base">Quick Sizing Chat</h3>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5">Skip the forms and chat directly on WhatsApp.</p>
                </div>
              </div>
              <a
                href="https://wa.me/912249763200?text=Hi%20Dew%20Drops%20Systems!%20I'm%2520interested%2520in%2520discussing%2520a%2520cold%2520storage%2520installation."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md shadow-green-500/10"
              >
                Launch WhatsApp Chat
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Right 4 columns of connect points */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left border-t lg:border-t-0 lg:border-l border-slate-200 pt-6 lg:pt-0 lg:pl-8">
              {[
                { label: "Agri Storage", desc: "Fresh produce sizing & CA scrubbers advice." },
                { label: "Dairy & Chilling", desc: "Bulk tanks rapid chill engineering guides." },
                { label: "Pharma Validation", desc: "CDSCO DQ/IQ/OQ/PQ validation protocol support." },
                { label: "Emergency Service", desc: "24/7 technical dispatch SLA contracts." }
              ].map((point, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <strong className="text-xs font-bold text-dark-navy">{point.label}</strong>
                  <span className="text-[10px] text-slate-500 leading-normal font-semibold">{point.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OFFICES COORDINATES & MAP */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full">
              Offices
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Our Corporate Offices
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Coordinates list */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {officeLocations.map((loc, idx) => (
                <div key={idx} className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col gap-3 text-left shadow-sm hover:border-primary-blue/30 transition-colors">
                  <div>
                    <h3 className="font-display font-black text-base text-dark-navy">{loc.city}</h3>
                    <span className="text-[9px] text-primary-blue uppercase tracking-wider font-extrabold block mt-0.5">{loc.type}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">{loc.address}</p>
                  <div className="flex flex-col sm:flex-row gap-4 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-600">
                    <a href={`tel:${loc.phone.replace(/\s+/g, "")}`} className="flex items-center gap-1.5 hover:text-primary-blue transition-colors">
                      <Phone className="w-3.5 h-3.5 text-primary-blue" /> {loc.phone}
                    </a>
                    <a href={`mailto:${loc.email}`} className="flex items-center gap-1.5 hover:text-primary-blue transition-colors">
                      <Mail className="w-3.5 h-3.5 text-primary-blue" /> {loc.email}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Map Placeholder */}
            <div className="lg:col-span-5 bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 map-grid-pattern opacity-40 pointer-events-none" />
              
              {/* SVG Map mock representing national coverage */}
              <div className="w-full h-full max-w-sm relative opacity-60 flex items-center justify-center pointer-events-none select-none">
                <svg className="w-full h-full text-slate-200" viewBox="0 0 200 200" fill="currentColor">
                  <path d="M60,20 L80,10 L110,5 L140,15 L145,45 L130,55 L140,75 L125,90 L110,120 L95,140 L90,145 L85,125 L75,110 L65,100 L60,75 L55,60 L60,40 Z" />
                </svg>
                {/* Dots indicating regional hubs */}
                <div className="absolute top-[60%] left-[45%] w-3.5 h-3.5 bg-primary-blue rounded-full animate-ping" />
                <div className="absolute top-[60%] left-[45%] w-2 h-2 bg-primary-blue rounded-full" />
                <div className="absolute top-[55%] left-[40%] w-2 h-2 bg-primary-blue rounded-full" />
                <div className="absolute top-[68%] left-[50%] w-2 h-2 bg-primary-blue rounded-full" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-dark-navy text-white text-[10px] font-bold p-3 rounded-xl shadow-md border border-slate-800 text-left">
                National Maintenance & SLA support loops coverage actively maintained.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ ACCORDION (Categorized columns grid) */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center flex flex-col items-center gap-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-blue bg-primary-blue/10 px-3 py-1 rounded-full flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> Reference Center
            </span>
            <h2 className="font-display font-black text-3xl text-dark-navy tracking-tight">
              Frequently Answered Questions
            </h2>
          </div>

          {/* Categorized Tab Nav */}
          <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto no-scrollbar pb-2">
            {[
              { id: "fundamentals", label: "Cold Room Basics" },
              { id: "operational", label: "Operating Directives" },
              { id: "refrigeration", label: "Thermodynamics Loop" },
              { id: "compliance", label: "CDSCO & FSSAI Audits" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFaqCat(cat.id as FaqCategory)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeFaqCat === cat.id
                    ? "bg-primary-blue/10 text-primary-blue border border-primary-blue/20"
                    : "bg-slate-50 text-slate-500 border border-slate-200 hover:border-slate-350 hover:text-dark-navy"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* 2-column Accordions layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
            <ScrollReveal variant="fadeLeft">
              <Accordion items={leftColFaqs} />
            </ScrollReveal>
            <ScrollReveal variant="fadeRight">
              <Accordion items={rightColFaqs} />
            </ScrollReveal>
          </div>
        </div>
      </section>

    </div>
  );
}
