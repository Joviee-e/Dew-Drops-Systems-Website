"use client";
import React, { useState } from "react";
import { Calculator, Check, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function Estimator() {
  // Inputs
  const [industry, setIndustry] = useState("agriculture");
  const [targetTemp, setTargetTemp] = useState("4");
  const [length, setLength] = useState(12);
  const [width, setWidth] = useState(8);
  const [height, setHeight] = useState(4);

  // Outputs state calculated on demand or automatically
  const [calculated, setCalculated] = useState(true);

  // Calculations
  const volume = length * width * height;
  const capacityMT = Math.round(volume / 4.5);

  let tempFactor = 0.08;
  const tempVal = parseFloat(targetTemp);
  if (tempVal <= -18) {
    tempFactor = 0.16;
  } else if (tempVal <= 0) {
    tempFactor = 0.12;
  } else {
    tempFactor = 0.08;
  }

  const coolingLoadTR = parseFloat(((volume * tempFactor * 1.2) / 12).toFixed(1));
  
  let panelThick = "100mm PU Panels";
  if (tempVal <= -15) {
    panelThick = "150mm PU Panels";
  } else if (tempVal <= 0) {
    panelThick = "120mm PU Panels";
  }

  // Cost estimates
  const baseRate = tempVal <= 0 ? 10500 : 8500;
  const minCost = volume * baseRate * 0.9;
  const maxCost = volume * baseRate * 1.15;

  const formatCurrency = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(1)} Lakhs`;
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setCalculated(true);
  };

  // SVG dimensions mapped for isometric rendering
  // Center is roughly 200, 200
  // Scale factor based on box sizes to keep it in bound
  const scale = Math.min(1.5, 12 / Math.max(length, width, height, 6));
  const lScaled = length * scale * 12;
  const wScaled = width * scale * 12;
  const hScaled = height * scale * 15;

  return (
    <div id="estimator" className="w-full bg-white border border-slate-200 rounded-3xl p-6 lg:p-10 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Form Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 text-primary-blue mb-1.5">
              <Calculator className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Engineering Configurator</span>
            </div>
            <h3 className="font-display font-black text-2xl lg:text-3xl text-dark-navy tracking-tight">
              Calculate Your Cold Storage Load
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Enter your dimensional preferences and refrigeration targets to dynamically simulate the system architecture.
            </p>
          </div>

          <form onSubmit={handleCalculate} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 1. Industry Category */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Industry Sector
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-semibold focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue"
              >
                <option value="agriculture">Agriculture & Fresh Produce</option>
                <option value="dairy">Dairy & Chilling Centers</option>
                <option value="pharma">Pharmaceutical (CDSCO Specs)</option>
                <option value="food-processing">Food Processing & Ready Meals</option>
                <option value="hospitality">Hospitality & Walk-In Chambers</option>
                <option value="seafood">Seafood & Marine Export</option>
              </select>
            </div>

            {/* 2. Target Temperature */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Target Temp (°C)
              </label>
              <select
                value={targetTemp}
                onChange={(e) => setTargetTemp(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-semibold focus:outline-none focus:border-primary-blue focus:ring-1 focus:ring-primary-blue"
              >
                <option value="12">10°C to 15°C (Tropical Fruits)</option>
                <option value="4">2°C to 8°C (Dairy & Pharma)</option>
                <option value="0">0°C (Onions / Root Crops)</option>
                <option value="-18">-18°C to -22°C (Frozen Meats)</option>
                <option value="-35">-35°C to -40°C (Blast Freezing)</option>
              </select>
            </div>

            {/* Dimensional Inputs Grid (3, 4, 5) */}
            <div className="sm:col-span-2 grid grid-cols-3 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Length (m)
                </label>
                <input
                  type="number"
                  min="3"
                  max="100"
                  value={length}
                  onChange={(e) => setLength(Math.max(3, parseInt(e.target.value) || 3))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-semibold focus:outline-none focus:border-primary-blue"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Width (m)
                </label>
                <input
                  type="number"
                  min="3"
                  max="100"
                  value={width}
                  onChange={(e) => setWidth(Math.max(3, parseInt(e.target.value) || 3))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-semibold focus:outline-none focus:border-primary-blue"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                  Height (m)
                </label>
                <input
                  type="number"
                  min="2.4"
                  max="15"
                  step="0.5"
                  value={height}
                  onChange={(e) => setHeight(Math.max(2, parseFloat(e.target.value) || 2))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-semibold focus:outline-none focus:border-primary-blue"
                />
              </div>
            </div>

            <button
              type="submit"
              className="sm:col-span-2 w-full py-3 px-4 bg-primary-blue text-white rounded-xl text-sm font-bold tracking-wide hover:bg-dark-navy transition-all flex items-center justify-center gap-2 shadow-md shadow-primary-blue/10 mt-2"
            >
              Update Engineering Model
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* 3 Checkmark Layouts below the form */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-100 pt-6 mt-2">
            {[
              "CDSCO & FSSAI Compliant Design",
              "Energy-Optimized PU Insulation",
              "Dual-Redundancy Failover Sourcing"
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <span className="text-[11px] font-bold text-slate-600 leading-tight">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Output Column with SVG Mockup */}
        <div className="lg:col-span-5 flex flex-col gap-5 bg-slate-50 border border-slate-200 p-5 rounded-2xl relative">
          <h4 className="font-display font-bold text-dark-navy text-base flex items-center gap-2 border-b border-slate-200 pb-3">
            <ShieldCheck className="w-4.5 h-4.5 text-primary-blue" />
            Simulated Specifications
          </h4>

          {/* Isometric room mockup drawing */}
          <div className="w-full h-44 bg-slate-100/50 border border-slate-200 rounded-xl flex items-center justify-center relative overflow-hidden">
            {/* Grid Pattern */}
            <div className="absolute inset-0 map-grid-pattern opacity-40 pointer-events-none" />

            <svg viewBox="0 0 400 200" className="w-full h-full">
              {/* Isometric box coordinates projection:
                  x_iso = x - y
                  y_iso = (x + y)/2
              */}
              <g transform="translate(200, 120)">
                {/* Floor Grid */}
                <polygon
                  points={`0,0 ${-wScaled},${-wScaled/2} ${lScaled - wScaled},${(lScaled - wScaled)/2 - wScaled/2} ${lScaled},${lScaled/2}`}
                  fill="#E2E8F0"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />

                {/* Left Wall */}
                <polygon
                  points={`${-wScaled},${-wScaled/2} 0,0 0,${-hScaled} ${-wScaled},${-wScaled/2 - hScaled}`}
                  fill="#94A3B8"
                  stroke="#64748B"
                  strokeWidth="1"
                />

                {/* Right Wall */}
                <polygon
                  points={`0,0 ${lScaled},${lScaled/2} ${lScaled},${lScaled/2 - hScaled} 0,${-hScaled}`}
                  fill="#CBD5E1"
                  stroke="#94A3B8"
                  strokeWidth="1"
                />

                {/* Ceiling/Roof */}
                <polygon
                  points={`0,${-hScaled} ${-wScaled},${-wScaled/2 - hScaled} ${lScaled - wScaled},${(lScaled - wScaled)/2 - wScaled/2 - hScaled} ${lScaled},${lScaled/2 - hScaled}`}
                  fill="#F1F5F9"
                  stroke="#CBD5E1"
                  strokeWidth="1"
                />

                {/* Evaporator Unit on Left Wall */}
                <polygon
                  points={`${-wScaled*0.6},${-wScaled*0.3 - hScaled*0.6} ${-wScaled*0.3},${-wScaled*0.15 - hScaled*0.6} ${-wScaled*0.3},${-wScaled*0.15 - hScaled*0.9} ${-wScaled*0.6},${-wScaled*0.3 - hScaled*0.9}`}
                  fill="#0066FF"
                  opacity="0.8"
                />
                
                {/* Cold air arrows */}
                <path d={`M ${-wScaled*0.3} ${-wScaled*0.15 - hScaled*0.75} Q ${-wScaled*0.1} ${-wScaled*0.05 - hScaled*0.5} ${lScaled*0.3} ${lScaled*0.15 - hScaled*0.4}`}
                  fill="none"
                  stroke="#00D4FF"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                  className="animate-pulse"
                />

                {/* Dimension Guides */}
                {/* Length (L) label */}
                <line x1="10" y1="15" x2={`${lScaled + 10}`} y2={`${lScaled/2 + 15}`} stroke="#64748B" strokeWidth="1" strokeDasharray="2,2" />
                <text x={`${lScaled/2 + 15}`} y={`${lScaled/4 + 25}`} fill="#334155" fontSize="10" fontWeight="bold" textAnchor="middle">
                  L: {length}m
                </text>

                {/* Width (W) label */}
                <line x1="-10" y1="5" x2={`${-wScaled - 10}`} y2={`${-wScaled/2 + 5}`} stroke="#64748B" strokeWidth="1" strokeDasharray="2,2" />
                <text x={`${-wScaled/2 - 20}`} y={`${-wScaled/4 + 15}`} fill="#334155" fontSize="10" fontWeight="bold" textAnchor="middle">
                  W: {width}m
                </text>

                {/* Height (H) label */}
                <line x1={`${lScaled + 15}`} y1={`${lScaled/2}`} x2={`${lScaled + 15}`} y2={`${lScaled/2 - hScaled}`} stroke="#64748B" strokeWidth="1" strokeDasharray="2,2" />
                <text x={`${lScaled + 25}`} y={`${lScaled/2 - hScaled/2}`} fill="#334155" fontSize="10" fontWeight="bold">
                  H: {height}m
                </text>
              </g>
            </svg>

            {/* Dynamic temperature tag */}
            <div className="absolute top-2 right-2 bg-primary-blue text-white px-2 py-0.5 rounded text-[10px] font-bold">
              Target: {targetTemp}°C
            </div>
          </div>

          {/* Details list */}
          <div className="flex flex-col gap-3 text-xs border-b border-slate-200 pb-4">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Internal Volume</span>
              <strong className="text-dark-navy">{volume} m³ (Cubic Meters)</strong>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Estimated Capacity</span>
              <strong className="text-dark-navy">{capacityMT} Metric Tons (MT)</strong>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Refrigeration Power Req.</span>
              <strong className="text-primary-blue font-extrabold">{coolingLoadTR} TR (Tons)</strong>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 font-medium">Recommended Insulation</span>
              <strong className="text-dark-navy">{panelThick}</strong>
            </div>
          </div>

          {/* Price Range Box */}
          <div className="bg-slate-200/50 border border-slate-300/60 p-4 rounded-xl flex flex-col gap-1 text-center">
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">
              Project Budget Range
            </span>
            <span className="font-display font-black text-2xl text-dark-navy tracking-tight">
              {formatCurrency(minCost)} - {formatCurrency(maxCost)}
            </span>
            <span className="text-[9px] text-slate-500">
              *Approximate cost representing PU structure assembly & standard refrigeration machinery commissioning.
            </span>
          </div>

          <a
            href={`/contact?industry=${industry}&length=${length}&width=${width}&height=${height}&temp=${targetTemp}`}
            className="flex items-center justify-center gap-1.5 w-full bg-primary-blue hover:bg-dark-navy text-white py-3 rounded-xl text-xs font-bold tracking-wide transition-colors duration-300 shadow-md shadow-primary-blue/10"
          >
            Request Official Proposal
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
