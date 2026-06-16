"use client";
import React, { useState, useEffect } from "react";
import { Calculator, ArrowRight, ShieldCheck, Thermometer, Box, Zap, IndianRupee } from "lucide-react";

type ProductType = "agriculture" | "dairy" | "pharma" | "meat" | "seafood";

export default function Estimator() {
  const [productType, setProductType] = useState<ProductType>("agriculture");
  const [capacity, setCapacity] = useState<number>(50); // in Metric Tons
  const [usageType, setUsageType] = useState<"standard" | "heavy" | "extreme">("standard");

  // Output variables
  const [volume, setVolume] = useState<number>(0);
  const [coolingLoad, setCoolingLoad] = useState<number>(0);
  const [panelThickness, setPanelThickness] = useState<string>("");
  const [recommendedTemp, setRecommendedTemp] = useState<string>("");
  const [dimensions, setDimensions] = useState<string>("");
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(0);

  useEffect(() => {
    // 1. Calculate Volume (Cubic meters)
    // 1 Metric Ton roughly requires 4.5 cubic meters of storage volume
    const calculatedVol = Math.round(capacity * 4.5);
    setVolume(calculatedVol);

    // 2. Temperature ranges & Panel thickness
    let tempRange = "";
    let thick = "";
    let tempFactor = 0.08;

    switch (productType) {
      case "agriculture":
        tempRange = "2°C to 8°C (85-95% RH)";
        thick = "100mm PU (Polyurethane) Panels";
        tempFactor = 0.08;
        break;
      case "dairy":
        tempRange = "2°C to 4°C";
        thick = "100mm PU (Polyurethane) Panels";
        tempFactor = 0.09;
        break;
      case "pharma":
        tempRange = "2°C to 8°C (CDSCO Precision)";
        thick = "100mm PU (Polyurethane) Panels";
        tempFactor = 0.10;
        break;
      case "meat":
        tempRange = "-18°C to -25°C";
        thick = "150mm PU (Polyurethane) Panels";
        tempFactor = 0.15;
        break;
      case "seafood":
        tempRange = "-18°C to -25°C (Blast hold)";
        thick = "150mm PU (Polyurethane) Panels";
        tempFactor = 0.17;
        break;
    }
    setRecommendedTemp(tempRange);
    setPanelThickness(thick);

    // 3. Cooling load in TR (Tons of Refrigeration)
    // Formula: (Volume * tempFactor * usageFactor) / 10
    let usageFactor = 1.0;
    if (usageType === "heavy") usageFactor = 1.25;
    if (usageType === "extreme") usageFactor = 1.45;

    const loadTR = (calculatedVol * tempFactor * usageFactor) / 12;
    setCoolingLoad(parseFloat(loadTR.toFixed(1)));

    // 4. Dimensions estimation (Assuming standard 3m ceiling height)
    // Width and Length assuming a rectangular shape
    const area = calculatedVol / 3;
    const width = Math.round(Math.sqrt(area));
    const length = Math.round(area / width);
    setDimensions(`${length}m (L) x ${width}m (W) x 3.0m (H)`);

    // 5. Cost estimation (INR) based on typical Rs. 8,000 to 12,000 per cubic meter
    const baseRateMin = productType === "meat" || productType === "seafood" ? 9500 : 7500;
    const baseRateMax = productType === "meat" || productType === "seafood" ? 13500 : 11500;

    let multiplier = 1.0;
    if (usageType === "heavy") multiplier = 1.15;
    if (usageType === "extreme") multiplier = 1.3;

    setMinPrice(Math.round(calculatedVol * baseRateMin * multiplier));
    setMaxPrice(Math.round(calculatedVol * baseRateMax * multiplier));

  }, [productType, capacity, usageType]);

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    return `₹${(price / 100000).toFixed(1)} Lakhs`;
  };

  return (
    <div className="w-full bg-[#0F172A] border border-slate-800 rounded-3xl p-8 lg:p-12 relative overflow-hidden shadow-2xl premium-border">
      {/* Light leaks background */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#009DFF]/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-[#00D4FF]/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        
        {/* Left column: Controls */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-2 text-[#00D4FF] mb-2">
              <Calculator className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-widest">Engineering Estimator</span>
            </div>
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-white">
              Configure Your Cold Space
            </h3>
            <p className="text-sm text-slate-400 mt-2">
              Adjust variables below to instantly compute storage dimensions, panel thicknesses, required refrigeration tonnage, and B2B budget estimates.
            </p>
          </div>

          {/* Product Type selector */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Product Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: "agriculture", label: "Fresh Produce", desc: "Agri Storage" },
                { id: "dairy", label: "Dairy Products", desc: "Milk Chilling" },
                { id: "pharma", label: "Pharmaceutical", desc: "CDSCO Precision" },
                { id: "meat", label: "Frozen Foods", desc: "-18°C Storage" },
                { id: "seafood", label: "Fresh Seafood", desc: "Blast Holding" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setProductType(item.id as ProductType)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                    productType === item.id
                      ? "border-[#009DFF] bg-[#009DFF]/10 text-white"
                      : "border-slate-800 bg-slate-900/30 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <span className="text-xs font-bold">{item.label}</span>
                  <span className="text-[9px] text-slate-500 mt-0.5">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Storage Capacity Slider */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-300">
                Required Storage Capacity
              </label>
              <span className="text-[#00D4FF] font-display font-black text-xl">
                {capacity} <span className="text-xs font-medium text-slate-400">Metric Tons (MT)</span>
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={capacity}
              onChange={(e) => setCapacity(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#009DFF]"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-semibold px-1">
              <span>10 MT (Retail/Boutique)</span>
              <span>250 MT (Mid-size processing)</span>
              <span>500 MT (Industrial logistics)</span>
            </div>
          </div>

          {/* Door Open Frequency / Usage rate */}
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Operational Intensity (Door Opening / Loading)
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "standard", label: "Standard", desc: "1-5 openings daily" },
                { id: "heavy", label: "Heavy Duty", desc: "Frequent batch turnover" },
                { id: "extreme", label: "Extreme Flow", desc: "Continuous processing line" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setUsageType(item.id as "standard" | "heavy" | "extreme")}
                  className={`flex flex-col p-4 rounded-xl border text-left transition-all ${
                    usageType === item.id
                      ? "border-[#009DFF] bg-[#009DFF]/5 text-white"
                      : "border-slate-800 bg-slate-900/10 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <span className="text-xs font-bold">{item.label}</span>
                  <span className="text-[9px] text-slate-500 mt-1">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Results */}
        <div className="lg:col-span-5 flex flex-col gap-6 bg-slate-900/50 border border-slate-800/80 p-6 lg:p-8 rounded-2xl relative">
          <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-[#009DFF]/20 to-transparent blur-lg pointer-events-none" />
          <h4 className="font-display font-bold text-white text-lg border-b border-slate-800 pb-3 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#00D4FF]" />
            Engineering Specifications
          </h4>

          <div className="flex flex-col gap-5 text-sm">
            <div className="flex items-start gap-3 justify-between">
              <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                <Thermometer className="w-4 h-4 text-[#009DFF]" /> Temperature Zone
              </span>
              <span className="text-white font-semibold text-right">{recommendedTemp}</span>
            </div>

            <div className="flex items-start gap-3 justify-between">
              <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                <Box className="w-4 h-4 text-[#009DFF]" /> Required Volume
              </span>
              <span className="text-white font-semibold text-right">
                {volume} m³ <span className="text-xs text-slate-500 font-medium">(Cubic Meters)</span>
              </span>
            </div>

            <div className="flex items-start gap-3 justify-between">
              <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                <Zap className="w-4 h-4 text-[#009DFF]" /> Cooling Power Req.
              </span>
              <span className="text-[#00D4FF] font-bold text-right">
                {coolingLoad} TR <span className="text-xs text-slate-400 font-medium">({Math.round(coolingLoad * 3.5)} kW)</span>
              </span>
            </div>

            <div className="flex items-start gap-3 justify-between">
              <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#009DFF]" /> Panel Insulation
              </span>
              <span className="text-white font-semibold text-right text-xs">{panelThickness}</span>
            </div>

            <div className="flex items-start gap-3 justify-between">
              <span className="text-slate-400 flex items-center gap-1.5 shrink-0">
                <Calculator className="w-4 h-4 text-[#009DFF]" /> Estimated Footprint
              </span>
              <span className="text-white font-semibold text-right text-xs">{dimensions}</span>
            </div>
          </div>

          <div className="bg-[#0b0f19]/80 border border-slate-800 p-5 rounded-xl flex flex-col gap-2 mt-4 text-center">
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-1">
              <IndianRupee className="w-3.5 h-3.5" /> Projected Project Budget
            </span>
            <span className="font-display font-black text-3xl text-white tracking-tight">
              {formatPrice(minPrice)} - {formatPrice(maxPrice)}
            </span>
            <span className="text-[10px] text-slate-500">
              *Approximate B2B estimate including panel assembly, refrigeration machinery sourcing, commissioning, and validation.
            </span>
          </div>

          <a
            href={`/contact?industry=${productType}&capacity=${capacity}&load=${coolingLoad}`}
            className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white py-3.5 rounded-xl text-sm font-semibold tracking-wide shadow-lg shadow-[#009DFF]/20 transition-all duration-300 hover:scale-[1.02]"
          >
            Request Official Proposal
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
