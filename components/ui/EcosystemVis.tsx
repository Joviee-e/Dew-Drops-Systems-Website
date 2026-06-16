"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, Network, Settings, ShieldCheck, HeartPulse, Sparkles } from "lucide-react";

interface NodeItem {
  id: string;
  label: string;
  category: "center" | "partner" | "compliance" | "industry" | "competency";
  x: number;
  y: number;
  details: string;
  icon: React.ReactNode;
}

export default function EcosystemVis() {
  const [activeNode, setActiveNode] = useState<string | null>("center");

  const nodes: NodeItem[] = [
    {
      id: "center",
      label: "Dew Drops Systems",
      category: "center",
      x: 400,
      y: 300,
      details: "The core engineering solutions orchestrator. We take full ownership of system design, equipment procurement, installation integration, commissioning compliance, and 24/7 technical support.",
      icon: <Network className="w-6 h-6 text-white" />
    },
    // Partners (Top Left quadrant)
    {
      id: "bitzer",
      label: "Bitzer Sourcing",
      category: "partner",
      x: 150,
      y: 120,
      details: "Sourcing heavy-duty reciprocating & screw compressors. Delivers high energy efficiency, robust durability in hot Indian climates, and precise capacity control.",
      icon: <Settings className="w-4 h-4 text-[#009DFF]" />
    },
    {
      id: "danfoss",
      label: "Danfoss Controls",
      category: "partner",
      x: 200,
      y: 200,
      details: "Electronic controllers, expansion valves, and automated regulation systems. Key for maintaining tight temperature limits of ±1°C and cloud-based auditing.",
      icon: <Settings className="w-4 h-4 text-[#009DFF]" />
    },
    {
      id: "copeland",
      label: "Copeland Units",
      category: "partner",
      x: 100,
      y: 220,
      details: "High-reliability scroll compressors and hermetic condensing packages. Sourced for medium capacity cold rooms and quiet commercial kitchen walk-ins.",
      icon: <Settings className="w-4 h-4 text-[#009DFF]" />
    },
    // Compliance (Top Right quadrant)
    {
      id: "cdsco",
      label: "CDSCO Compliance",
      category: "compliance",
      x: 650,
      y: 120,
      details: "Compliance engineering for pharmaceutical vaccine storage and medical warehouses. Automated log validations (DQ/IQ/OQ/PQ) pass strict national drug rules.",
      icon: <ShieldCheck className="w-4 h-4 text-[#00D4FF]" />
    },
    {
      id: "fssai",
      label: "FSSAI Standards",
      category: "compliance",
      x: 600,
      y: 200,
      details: "Ensuring all agricultural, dairy, and food processing walk-in chambers meet safety mandates, correct airflow indexes, and easy-clean material guidelines.",
      icon: <ShieldCheck className="w-4 h-4 text-[#00D4FF]" />
    },
    // Industries (Bottom Left quadrant)
    {
      id: "pharma",
      label: "Pharma Industry",
      category: "industry",
      x: 180,
      y: 420,
      details: "Life-saving medicines, vaccine cold chains, and biological labs requiring multi-sensor logs, dual redundancy failovers, and backup generators.",
      icon: <HeartPulse className="w-4 h-4 text-[#EAF8FF]" />
    },
    {
      id: "dairy",
      label: "Dairy Cooperatives",
      category: "industry",
      x: 250,
      y: 480,
      details: "Bulk milk chilling tanks (5k to 50k L) reducing temperature from 35°C to 4°C in 2 hours. Integrates collection lines to eliminate seasonal milk spoilages.",
      icon: <HeartPulse className="w-4 h-4 text-[#EAF8FF]" />
    },
    {
      id: "agri",
      label: "Agriculture Exporters",
      category: "industry",
      x: 120,
      y: 490,
      details: "Bulk modular cold storage (100 to 500+ MT) with humidity and ethylene sensors to extend apple, potato, and crop sell seasons by 3-4 months.",
      icon: <HeartPulse className="w-4 h-4 text-[#EAF8FF]" />
    },
    // Competency (Bottom Right quadrant)
    {
      id: "design",
      label: "System Design",
      category: "competency",
      x: 620,
      y: 420,
      details: "Precision 3D space layouts and heat-load engineering. We right-size compressors and cooling coils to optimize energy bills and installation costs.",
      icon: <Sparkles className="w-4 h-4 text-[#009DFF]" />
    },
    {
      id: "support",
      label: "24/7 Tech Support",
      category: "competency",
      x: 550,
      y: 480,
      details: "Continuous performance audits, scheduled tune-ups, filter cleanings, leak checks, and rapid technician dispatch for critical system alarms.",
      icon: <Sparkles className="w-4 h-4 text-[#009DFF]" />
    }
  ];

  const getActiveNodeData = () => {
    return nodes.find((n) => n.id === activeNode) || nodes[0];
  };

  const getLineColor = (node: NodeItem) => {
    if (activeNode === node.id) {
      if (node.category === "partner") return "#009DFF";
      if (node.category === "compliance") return "#00D4FF";
      if (node.category === "industry") return "#ffffff";
      return "#009DFF";
    }
    return "rgba(51, 65, 85, 0.4)"; // Default dim line
  };

  return (
    <div className="w-full bg-slate-950 border border-slate-900 rounded-3xl p-6 lg:p-10 relative overflow-hidden premium-border">
      <div className="flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left: Interactive Canvas */}
        <div className="w-full lg:w-3/5 aspect-[4/3] relative bg-[#0b0f19] rounded-2xl border border-slate-900/60 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
          
          <svg className="w-full h-full absolute inset-0 z-10" viewBox="0 0 800 600">
            {/* Draw connection lines */}
            {nodes.map((node) => {
              if (node.id === "center") return null;
              const isActive = activeNode === node.id || activeNode === "center";
              return (
                <g key={`line-${node.id}`}>
                  {/* Glowing background line */}
                  {isActive && (
                    <motion.line
                      x1={400}
                      y1={300}
                      x2={node.x}
                      y2={node.y}
                      stroke={getLineColor(node)}
                      strokeWidth={4}
                      strokeLinecap="round"
                      opacity={0.3}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  )}
                  {/* Base connector line */}
                  <line
                    x1={400}
                    y1={300}
                    x2={node.x}
                    y2={node.y}
                    stroke={getLineColor(node)}
                    strokeWidth={isActive ? 2 : 1}
                    strokeDasharray={node.category === "compliance" ? "5,5" : undefined}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                </g>
              );
            })}

            {/* Render Nodes */}
            {nodes.map((node) => {
              const isCenter = node.category === "center";
              const isSelected = activeNode === node.id;
              
              return (
                <g
                  key={node.id}
                  className="cursor-pointer group"
                  onClick={() => setActiveNode(node.id)}
                  onMouseEnter={() => setActiveNode(node.id)}
                >
                  {/* Outer Pulsing Glow */}
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isCenter ? 45 : 28}
                      fill={isCenter ? "rgba(0,157,255,0.15)" : "rgba(0,212,255,0.1)"}
                      className="animate-ping"
                      style={{ animationDuration: isCenter ? "3s" : "2s" }}
                    />
                  )}

                  {/* Main Node Circle */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isCenter ? 35 : 18}
                    fill={isCenter ? "#009DFF" : isSelected ? "#0F172A" : "#1E293B"}
                    stroke={isCenter ? "#00D4FF" : isSelected ? "#00D4FF" : "rgba(255,255,255,0.08)"}
                    strokeWidth={isSelected ? 2 : 1}
                    className="transition-all duration-300"
                  />

                  {/* Node Label Text */}
                  <text
                    x={node.x}
                    y={node.y + (isCenter ? 50 : 32)}
                    textAnchor="middle"
                    fill={isSelected ? "#00D4FF" : "#94A3B8"}
                    fontSize={isCenter ? 12 : 10}
                    fontWeight={isCenter || isSelected ? "bold" : "normal"}
                    className="select-none transition-all duration-300 pointer-events-none"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Floating UI Elements inside SVG Box */}
          {nodes.map((node) => {
            if (node.id === "center") return null;
            return (
              <div
                key={`icon-${node.id}`}
                className="absolute pointer-events-none z-20 flex items-center justify-center"
                style={{
                  left: `calc(${(node.x / 800) * 100}% - 12px)`,
                  top: `calc(${(node.y / 600) * 100}% - 12px)`,
                }}
              >
                <div className={`w-6 h-6 flex items-center justify-center rounded-full ${activeNode === node.id ? "scale-110" : "opacity-80"} transition-all`}>
                  {node.icon}
                </div>
              </div>
            );
          })}

          {/* Central Logo Overlay */}
          <div className="absolute left-[calc(50%-18px)] top-[calc(50%-18px)] z-20 pointer-events-none w-9 h-9 flex items-center justify-center">
            {nodes[0].icon}
          </div>
        </div>

        {/* Right: Info Card */}
        <div className="w-full lg:w-2/5 flex flex-col gap-6">
          <div className="bg-[#0b0f19] border border-slate-900 rounded-2xl p-6 relative min-h-[300px] flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-[#00D4FF]/10 to-transparent blur-md rounded-tr-2xl pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode || "none"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                    getActiveNodeData().category === "center" ? "bg-[#009DFF]/15 text-[#009DFF]" :
                    getActiveNodeData().category === "partner" ? "bg-amber-500/10 text-amber-500" :
                    getActiveNodeData().category === "compliance" ? "bg-[#00D4FF]/15 text-[#00D4FF]" :
                    "bg-slate-800 text-slate-300"
                  }`}>
                    {getActiveNodeData().category.toUpperCase()}
                  </span>
                </div>

                <h4 className="font-display font-bold text-white text-xl lg:text-2xl">
                  {getActiveNodeData().label}
                </h4>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {getActiveNodeData().details}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="border-t border-slate-900/80 pt-4 mt-6 flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Info className="w-3.5 h-3.5 text-[#009DFF]" />
              <span>Hover or tap on nodes to trace the connection architecture.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
