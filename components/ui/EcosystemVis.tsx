"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, Network, Settings, ShieldCheck, HeartPulse, Sparkles, Activity } from "lucide-react";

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
      details: "The central engineering integrator. We take complete project responsibility from thermodynamic design and machinery sourcing to FSSAI/CDSCO validation audits.",
      icon: <Network className="w-6 h-6 text-white" />
    },
    // Strategic Sourcing Partners
    {
      id: "compressors",
      label: "Heavy Compressors",
      category: "partner",
      x: 200,
      y: 120,
      details: "Sourcing premium reciprocating, screw & scroll compressors from global brands like Bitzer, Copeland, and Danfoss to ensure raw reliability in Indian climates.",
      icon: <Settings className="w-4 h-4 text-primary-blue" />
    },
    {
      id: "controls",
      label: "Danfoss Control Systems",
      category: "partner",
      x: 150,
      y: 260,
      details: "Electronic controllers, expansion valves, and automated regulation systems. Key for maintaining tight temperature limits of ±1°C.",
      icon: <Settings className="w-4 h-4 text-primary-blue" />
    },
    {
      id: "condensers",
      label: "Condensers & Evaporators",
      category: "partner",
      x: 220,
      y: 450,
      details: "High-efficiency heat exchangers and fans optimized for tropical heat, copper fins, and epoxy corrosion protection for marine/coastal setups.",
      icon: <Settings className="w-4 h-4 text-primary-blue" />
    },
    // Compliance & Audits
    {
      id: "cdsco",
      label: "CDSCO Compliance",
      category: "compliance",
      x: 650,
      y: 150,
      details: "Compliance engineering for pharmaceutical storage and medical warehouses. Validation documents (IQ/OQ/PQ) pass strict national drug rules.",
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />
    },
    {
      id: "fssai",
      label: "FSSAI Food Safety",
      category: "compliance",
      x: 600,
      y: 280,
      details: "Structuring agricultural, dairy, and food processing walk-in chambers to meet hygiene guidelines and air changes per hour.",
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />
    },
    // Core Industries
    {
      id: "pharma",
      label: "Pharma Cold Chains",
      category: "industry",
      x: 350,
      y: 100,
      details: "Life-saving medicines, vaccine storage, and biological labs requiring multi-sensor logs and dual redundancy failover loops.",
      icon: <HeartPulse className="w-4 h-4 text-red-600" />
    },
    {
      id: "agri",
      label: "Agri Cooperatives",
      category: "industry",
      x: 480,
      y: 500,
      details: "Large-capacity modular cold stores (100 to 500+ MT) with humidity sensors to extend shelf life for fruits and vegetables.",
      icon: <HeartPulse className="w-4 h-4 text-red-600" />
    },
    // Competency
    {
      id: "monitoring",
      label: "24/7 Remote Monitoring",
      category: "competency",
      x: 580,
      y: 430,
      details: "Real-time cellular/WiFi tracking systems sending SMS and email alerts for temperature excursions or power trips.",
      icon: <Activity className="w-4 h-4 text-primary-blue" />
    }
  ];

  const getActiveNodeData = () => {
    return nodes.find((n) => n.id === activeNode) || nodes[0];
  };

  const getLineColor = (node: NodeItem) => {
    if (activeNode === node.id) {
      if (node.category === "partner") return "#0066FF";
      if (node.category === "compliance") return "#10B981";
      if (node.category === "industry") return "#EF4444";
      return "#0066FF";
    }
    return "#E2E8F0"; // Default light dim line
  };

  return (
    <div className="w-full bg-white border border-slate-200 rounded-3xl p-6 lg:p-10 shadow-lg relative overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        
        {/* Left: Interactive Canvas */}
        <div className="w-full lg:w-3/5 aspect-[4/3] relative bg-slate-50 border border-slate-200/60 rounded-2xl flex items-center justify-center overflow-hidden">
          {/* Map Grid Pattern */}
          <div className="absolute inset-0 map-grid-pattern opacity-40 pointer-events-none" />
          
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
                      opacity={0.15}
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
                    strokeDasharray={node.category === "compliance" ? "4,4" : undefined}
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
                      r={isCenter ? 46 : 28}
                      fill={
                        node.category === "partner" ? "rgba(0,102,255,0.1)" :
                        node.category === "compliance" ? "rgba(16,185,129,0.1)" :
                        node.category === "industry" ? "rgba(239,68,68,0.08)" :
                        "rgba(0,102,255,0.1)"
                      }
                      className="animate-ping"
                      style={{ animationDuration: isCenter ? "3.5s" : "2s" }}
                    />
                  )}

                  {/* Main Node Circle */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isCenter ? 36 : 18}
                    fill={isCenter ? "#0066FF" : isSelected ? "#F8FAFC" : "#FFFFFF"}
                    stroke={
                      isCenter ? "#0066FF" :
                      node.category === "partner" ? "#0066FF" :
                      node.category === "compliance" ? "#10B981" :
                      node.category === "industry" ? "#EF4444" :
                      "#94A3B8"
                    }
                    strokeWidth={isSelected || isCenter ? 2.5 : 1.5}
                    className="transition-all duration-300 drop-shadow-sm"
                  />

                  {/* Node Label Text */}
                  <text
                    x={node.x}
                    y={node.y + (isCenter ? 50 : 32)}
                    textAnchor="middle"
                    fill={isCenter ? "#0066FF" : isSelected ? "#0F172A" : "#64748B"}
                    fontSize={isCenter ? 12 : 10}
                    fontWeight={isCenter || isSelected ? "bold" : "600"}
                    className="select-none transition-all duration-300 pointer-events-none font-sans"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Icon Overlay Centering */}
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
        <div className="w-full lg:w-2/5 flex flex-col gap-5">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 relative min-h-[280px] flex flex-col justify-between shadow-sm">
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary-blue/5 to-transparent blur-md rounded-tr-2xl pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode || "none"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-3.5"
              >
                <div>
                  <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                    getActiveNodeData().category === "center" ? "bg-primary-blue/15 text-primary-blue" :
                    getActiveNodeData().category === "partner" ? "bg-blue-50 text-primary-blue border border-blue-100" :
                    getActiveNodeData().category === "compliance" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                    getActiveNodeData().category === "industry" ? "bg-red-50 text-red-600 border border-red-100" :
                    "bg-slate-100 text-slate-600"
                  }`}>
                    {getActiveNodeData().category === "center" ? "CORE INTEGRATOR" : getActiveNodeData().category.toUpperCase()}
                  </span>
                </div>

                <h4 className="font-display font-bold text-dark-navy text-lg lg:text-xl">
                  {getActiveNodeData().label}
                </h4>

                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {getActiveNodeData().details}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="border-t border-slate-200 pt-4 mt-6 flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <Info className="w-3.5 h-3.5 text-primary-blue" />
              <span>Hover or tap on nodes to trace the connection architecture.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
