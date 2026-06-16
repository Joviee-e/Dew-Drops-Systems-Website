"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone, Mail } from "lucide-react";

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
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Top bar with contact details */}
      <div className="bg-dark-navy text-white text-[11px] font-medium py-2 px-6 border-b border-slate-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+912249763200" className="flex items-center gap-1.5 hover:text-accent-cyan transition-colors">
              <Phone className="w-3 h-3 text-[#009DFF]" />
              <span>+91 22 4976 3200</span>
            </a>
            <a href="mailto:info@dewdropssystems.com" className="flex items-center gap-1.5 hover:text-accent-cyan transition-colors">
              <Mail className="w-3 h-3 text-[#009DFF]" />
              <span>info@dewdropssystems.com</span>
            </a>
          </div>
          <div>
            <span className="text-[#00D4FF]">CDSCO, FSSAI & WHO WHO-GMP Compliant Engineering</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-md border-b border-slate-200 py-3"
            : "bg-white/60 backdrop-blur-sm border-b border-slate-200/50 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 flex items-center justify-center">
              <span className="absolute inset-0 bg-[#0066FF] opacity-10 blur-sm rounded-full group-hover:opacity-25 transition-opacity"></span>
              <svg
                className="w-8 h-8 text-primary-blue relative z-10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-11-7-11S5 10.7 5 15a7 7 0 0 0 7 7z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-lg tracking-wider text-dark-navy">
                DEW DROPS
              </span>
              <span className="text-[10px] tracking-[0.25em] text-primary-blue font-extrabold uppercase -mt-1">
                SYSTEMS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`text-sm tracking-wide font-semibold relative py-1 transition-colors ${
                      isActive ? "text-primary-blue" : "text-slate-700 hover:text-primary-blue"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary-blue rounded-full animate-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="h-5 w-[1px] bg-slate-200" />

            <Link
              href="/contact"
              className="flex items-center gap-1.5 bg-primary-blue text-white hover:bg-dark-navy px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all duration-300 shadow-md shadow-primary-blue/10 hover:shadow-lg"
            >
              Get a Quick Quote
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-800 hover:text-primary-blue transition-colors p-1"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`fixed inset-0 top-[60px] md:hidden bg-white border-t border-slate-100 z-40 transition-all duration-300 ${
            isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex flex-col gap-5 p-8 h-full bg-grid-pattern overflow-y-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-bold py-2.5 border-b border-slate-100 transition-colors ${
                    isActive ? "text-primary-blue border-primary-blue/30" : "text-slate-800 hover:text-primary-blue"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="flex flex-col gap-4 mt-6">
              <a href="tel:+912249763200" className="flex items-center gap-3 text-slate-700 py-2 font-medium">
                <Phone className="w-5 h-5 text-primary-blue" />
                <span>+91 22 4976 3200</span>
              </a>
              <a href="mailto:info@dewdropssystems.com" className="flex items-center gap-3 text-slate-700 py-2 font-medium">
                <Mail className="w-5 h-5 text-primary-blue" />
                <span>info@dewdropssystems.com</span>
              </a>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-primary-blue hover:bg-dark-navy text-white py-3.5 rounded-full text-sm font-bold tracking-wide transition-colors duration-300 mt-4 shadow-lg shadow-primary-blue/20"
              >
                Get a Quick Quote
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
