"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Solutions", path: "/solutions" },
    { name: "Industries", path: "/industries" },
    { name: "Projects", path: "/projects" },
    { name: "Partners", path: "/partners" },
    { name: "Services", path: "/services" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-800 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 flex items-center justify-between">
            <span className="absolute inset-0 bg-[#009DFF] opacity-20 blur-sm rounded-full group-hover:opacity-40 transition-opacity"></span>
            {/* SVG Logo Mark representing Dew Drops */}
            <svg
              className="w-8 h-8 text-[#00D4FF] relative z-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
              <path d="M12 12v3" />
              <path d="M11 15h2" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-wider text-white">
              DEW DROPS
            </span>
            <span className="text-[10px] tracking-[0.25em] text-[#009DFF] font-semibold uppercase -mt-1">
              SYSTEMS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`text-sm tracking-wide font-medium relative py-1 transition-colors ${
                    isActive ? "text-[#00D4FF]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#009DFF] to-[#00D4FF]" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="h-4 w-[1px] bg-slate-800" />

          <Link
            href="/contact"
            className="flex items-center gap-1.5 bg-[#009DFF]/10 text-[#00D4FF] hover:text-white hover:bg-[#009DFF] border border-[#009DFF]/30 hover:border-[#009DFF] px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 shadow-[0_0_15px_rgba(0,157,255,0.1)] hover:shadow-[0_0_20px_rgba(0,157,255,0.3)]"
          >
            Schedule Consultation
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-300 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 top-[73px] bg-[#0F172A] border-t border-slate-900 z-40 transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-6 p-8 h-full bg-grid-pattern">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium py-2 border-b border-slate-800/50 transition-colors ${
                  isActive ? "text-[#00D4FF] font-semibold" : "text-slate-300 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white py-3 rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-[#009DFF]/20 hover:shadow-[#009DFF]/30 transition-all duration-300 mt-4"
          >
            Schedule Consultation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
