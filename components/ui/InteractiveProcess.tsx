"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, Layers, Cpu, Wrench, ShieldCheck, LifeBuoy } from "lucide-react";

interface Step {
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  tasks: string[];
}

export default function InteractiveProcess() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: Step[] = [
    {
      num: "01",
      title: "Discovery & Planning",
      desc: "We begin with a comprehensive site audit to evaluate space limits, electrical grid capacity, crop loading temperatures, and CDSCO/FSSAI regulatory rules.",
      icon: <ClipboardList className="w-5 h-5" />,
      tasks: [
        "Comprehensive needs assessment and product matching",
        "Utility capacity audit (electrical power, water drainage)",
        "Regulatory compliance pathway identification",
        "Preliminary space planning & capacity layouts"
      ]
    },
    {
      num: "02",
      title: "Design & Engineering",
      desc: "Our engineering team drafts custom 3D space layouts, computes thermal load curves, selects compatible compressor units, and layouts optimal airflow patterns.",
      icon: <Layers className="w-5 h-5" />,
      tasks: [
        "3D structural designs and heat transmission mapping",
        "Air distribution calculations to prevent warm pockets",
        "Redundancy loops and electrical circuit schematics",
        "Sourcing list generation from multiple partner brands"
      ]
    },
    {
      num: "03",
      title: "Equipment Procurement",
      desc: "We source matching compressors (Bitzer/Copeland), control panels (Danfoss), and evaporators (Carrier) at competitive B2B rates directly from global partners.",
      icon: <Cpu className="w-5 h-5" />,
      tasks: [
        "Machinery sourcing matching design requirements",
        "Pre-delivery testing and performance certification checks",
        "Warranties verification and logistics tracking",
        "Acoustic silencing enclosure selections"
      ]
    },
    {
      num: "04",
      title: "Installation & Integration",
      desc: "Certified crews construct insulated walls, install high-speed sliding doors, layout refrigerant pipes, wire electrical systems, and plug in digital controllers.",
      icon: <Wrench className="w-5 h-5" />,
      tasks: [
        "Airtight PU panel wall & ceiling assembly",
        "Copper refrigerant pipe layout and pressure checks",
        "Electrical wiring and sensor position alignments",
        "Safety relief systems and auto-curtains installations"
      ]
    },
    {
      num: "05",
      title: "Commissioning & Validation",
      desc: "We run pull-down performance tests, calibrate sensors, program controllers, conduct mapping audits, and deliver CDSCO/FSSAI compliance packs.",
      icon: <ShieldCheck className="w-5 h-5" />,
      tasks: [
        "System startups and thermal load pull-down tests",
        "Precision sensor calibration and alarms testing",
        "Temperature mapping validation report generation",
        "Operational training for client facilities teams"
      ]
    },
    {
      num: "06",
      title: "Ongoing Support & SLA",
      desc: "We provide 24/7 technical assistance, scheduled preventive checkups, leak diagnostic reviews, and immediate priority emergency technician dispatches.",
      icon: <LifeBuoy className="w-5 h-5" />,
      tasks: [
        "Monthly visual checks and filter cleaning schedules",
        "Quarterly compressor diagnostics and performance tuning",
        "Annual validation audits and sensor calibrations",
        "24/7 priority emergency response loops"
      ]
    }
  ];

  return (
    <div className="w-full flex flex-col gap-10">
      {/* Steps Header Nav */}
      <div className="relative flex items-center justify-between overflow-x-auto pb-4 no-scrollbar">
        {/* Connection Line */}
        <div className="absolute top-[28px] left-0 right-0 h-[2px] bg-slate-800 z-0 hidden lg:block" />
        
        {/* Glowing Progress Line */}
        <div
          className="absolute top-[28px] left-0 h-[2px] bg-primary-blue transition-all duration-500 z-10 hidden lg:block"
          style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, idx) => {
          const isActive = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <button
              key={step.num}
              onClick={() => setActiveStep(idx)}
              className="flex flex-col items-center gap-3 relative z-20 shrink-0 px-4 group"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isActive
                    ? "border-accent-cyan bg-dark-navy text-accent-cyan shadow-[0_0_15px_rgba(0,212,255,0.3)]"
                    : isDone
                    ? "border-primary-blue bg-primary-blue text-white"
                    : "border-slate-800 bg-slate-900 text-slate-500 hover:border-slate-700 hover:text-slate-400"
                }`}
              >
                {step.icon}
              </div>
              <span
                className={`text-xs font-display font-semibold transition-colors ${
                  isActive ? "text-accent-cyan" : "text-slate-400 group-hover:text-slate-200"
                }`}
              >
                {step.title}
              </span>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest -mt-1">
                Phase {step.num}
              </span>
            </button>
          );
        })}
      </div>

      {/* Step Info Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-slate-900 border border-slate-800 rounded-3xl p-6 lg:p-10 relative overflow-hidden">
        {/* Decorative corner light */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-blue/10 to-transparent blur-xl pointer-events-none" />
        
        {/* Description */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-4">
          <span className="font-display font-black text-6xl text-slate-800 tracking-tighter">
            PHASE {steps[activeStep].num}
          </span>
          <h4 className="font-display font-bold text-2xl text-white">
            {steps[activeStep].title}
          </h4>
          <p className="text-sm text-slate-400 leading-relaxed max-w-xl">
            {steps[activeStep].desc}
          </p>
        </div>

        {/* Deliverables Checklist */}
        <div className="lg:col-span-5 bg-dark-navy/60 border border-slate-800 p-6 rounded-2xl flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-cyan">
            Key Engineering Tasks
          </span>
          <ul className="flex flex-col gap-3">
            {steps[activeStep].tasks.map((task, index) => (
              <li key={index} className="flex items-start gap-3 text-xs text-slate-300">
                <div className="w-4 h-4 rounded-full bg-primary-blue/20 border border-primary-blue/40 flex items-center justify-center shrink-0 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
                </div>
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
