"use client";
import React from "react";

export default function LogoMarquee() {
  const partnersList = [
    { name: "Bitzer", desc: "Compressor Systems" },
    { name: "Danfoss", desc: "Smart Controls" },
    { name: "Copeland", desc: "Scroll Technology" },
    { name: "Daikin", desc: "Inverter Cooling" },
    { name: "Carrier", desc: "Heavy Evaporators" },
  ];

  // Duplicate the list multiple times to allow infinite seamless scrolling
  const marqueeItems = [...partnersList, ...partnersList, ...partnersList, ...partnersList];

  return (
    <div className="w-full overflow-hidden py-10 relative bg-[#0F172A]">
      {/* Gradients to fade out edges */}
      <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-[#0F172A] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-[#0F172A] to-transparent z-10 pointer-events-none" />

      {/* Marquee Container */}
      <div className="flex w-max animate-marquee gap-8">
        {marqueeItems.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex flex-col items-center justify-center px-10 py-5 bg-slate-900/30 border border-slate-800/60 rounded-xl min-w-[200px] hover:border-[#009DFF]/40 hover:bg-slate-900/60 transition-all duration-300 group select-none relative"
          >
            <div className="absolute inset-0 bg-radial-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl" />
            <span className="font-display font-black text-xl tracking-wider text-slate-300 group-hover:text-white transition-colors duration-300 relative z-10">
              {item.name.toUpperCase()}
            </span>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest mt-1 font-semibold group-hover:text-[#00D4FF] transition-colors duration-300 relative z-10">
              {item.desc}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
