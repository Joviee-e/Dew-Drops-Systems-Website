"use client";
import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ChevronRight, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Our Solutions", path: "/solutions" },
    { name: "Industries Served", path: "/industries" },
    { name: "Featured Projects", path: "/projects" },
    { name: "Partners Ecosystem", path: "/partners" },
    { name: "Services Portfolio", path: "/services" },
  ];

  const industries = [
    { name: "Agriculture & Cold Chain", path: "/industries#agriculture" },
    { name: "Dairy & Chilling Centers", path: "/industries#dairy" },
    { name: "Pharmaceutical Storage", path: "/industries#pharmaceutical" },
    { name: "Food Processing Plants", path: "/industries#food-processing" },
    { name: "Hospitality & Walk-Ins", path: "/industries#hospitality" },
    { name: "Seafood Blast Freezers", path: "/industries#seafood" },
  ];

  const servicesList = [
    { name: "Cold Room Installation", path: "/services#cold-room-installation" },
    { name: "Refrigeration Systems", path: "/services#refrigeration-systems" },
    { name: "Turnkey Project Management", path: "/services#turnkey-projects" },
    { name: "Warehousing Architecture", path: "/services#warehousing-solutions" },
    { name: "Maintenance & 24/7 Support", path: "/services#maintenance-support" },
  ];

  return (
    <footer className="bg-[#0b0f19] border-t border-slate-900 text-slate-400 pt-20 pb-10 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#009DFF]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#00D4FF]/2 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Brief */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <svg
                className="w-7 h-7 text-[#00D4FF]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
              </svg>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base tracking-wider text-white">
                  DEW DROPS
                </span>
                <span className="text-[9px] tracking-[0.25em] text-[#009DFF] font-semibold uppercase -mt-1">
                  SYSTEMS
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Custom-engineered industrial refrigeration & cold room solution integrators. Empowering food, pharma, and agricultural enterprises across India with precision temperature control.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-[#009DFF]/20 hover:border-[#00D4FF] hover:text-white transition-all" aria-label="LinkedIn">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-[#009DFF]/20 hover:border-[#00D4FF] hover:text-white transition-all" aria-label="Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-[#009DFF]/20 hover:border-[#00D4FF] hover:text-white transition-all" aria-label="Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white tracking-wide text-sm uppercase">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-sm hover:text-white flex items-center gap-1 group transition-colors">
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-[#00D4FF] transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Services & Industries */}
          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white tracking-wide text-sm uppercase">Core Industries</h3>
            <ul className="flex flex-col gap-3">
              {industries.map((ind) => (
                <li key={ind.name}>
                  <Link href={ind.path} className="text-sm hover:text-white flex items-center gap-1 group transition-colors">
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-[#00D4FF] transition-colors" />
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-6">
            <h3 className="font-display font-bold text-white tracking-wide text-sm uppercase">Corporate Office</h3>
            <ul className="flex flex-col gap-4 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#009DFF] shrink-0 mt-0.5" />
                <span>
                  Dew Drops Systems HQ,<br />
                  Logistics & Engineering Tower, Sector 15,<br />
                  Vashi, Navi Mumbai, Maharashtra - 400703
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#009DFF] shrink-0" />
                <a href="tel:+912249763200" className="hover:text-white transition-colors">
                  +91 22 4976 3200
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#009DFF] shrink-0" />
                <a href="mailto:info@dewdropssystems.com" className="hover:text-white transition-colors">
                  info@dewdropssystems.com
                </a>
              </li>
            </ul>
            <div className="bg-slate-900/40 border border-slate-800 p-3.5 rounded-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#00D4FF]" />
              <span className="text-xs text-slate-400">
                100% CDSCO, FSSAI, & WHO standards compliant engineering.
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-slate-900 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>© {currentYear} Dew Drops Systems. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <span className="text-slate-700">|</span>
            <span className="flex items-center gap-1.5 text-slate-500">
              Technology Partners: 
              <span className="text-slate-400">Bitzer · Danfoss · Copeland · Daikin · Carrier</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
