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

  const marqueeItems = [...partnersList, ...partnersList, ...partnersList, ...partnersList];

  return (
    <div className="w-full overflow-hidden py-8 relative bg-white border-y border-slate-100">
      {/* Gradients to fade out edges */}
      <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      {/* Marquee Container */}
      <div className="flex w-max animate-marquee gap-8">
        {marqueeItems.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex flex-col items-center justify-center px-10 py-4 bg-slate-50 border border-slate-200/60 rounded-xl min-w-[200px] hover:border-primary-blue/40 hover:bg-white transition-all duration-300 group select-none shadow-sm"
          >
            <span className="font-display font-black text-xl tracking-wider text-slate-700 group-hover:text-primary-blue transition-colors duration-300">
              {item.name.toUpperCase()}
            </span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1 font-bold group-hover:text-dark-navy transition-colors duration-300">
              {item.desc}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
