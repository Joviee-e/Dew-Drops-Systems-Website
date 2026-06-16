"use client";
import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function TermsPage() {
  return (
    <div className="w-full bg-white py-16 sm:py-24 min-h-[70vh] flex items-center text-slate-800">
      <div className="max-w-3xl mx-auto px-6 text-left relative z-10">
        <ScrollReveal variant="fadeUp">
          <h1 className="font-display font-black text-3xl sm:text-4xl text-dark-navy mb-4">Terms of Service</h1>
          <p className="text-xs text-slate-400 mb-8 font-semibold">Last Updated: June 16, 2026</p>
          <div className="flex flex-col gap-6 text-sm text-slate-600 leading-relaxed font-medium">
            <p>
              Welcome to the corporate portal of Dew Drops Systems (www.dewdropssystems.com). These Terms govern your access to and review of our online calculators, project portfolio documents, and engineering services descriptions.
            </p>
            
            <h2 className="font-display font-bold text-lg text-dark-navy mt-4">Estimator Limitations</h2>
            <p>
              The calculations, dimensions, and project prices computed by our online Cold Room Estimator are initial approximations for scoping discussions. They do not constitute a fixed commercial contract or structural guarantee until our engineers conduct a physical site audit and deliver an official signed contract.
            </p>
            
            <h2 className="font-display font-bold text-lg text-dark-navy mt-4">Intellectual Property</h2>
            <p>
              All case studies, custom SVG visualizations, layout parameters, and compliance timelines shown on this website remain the intellectual property of Dew Drops Systems and may not be copied for secondary commercial contract bidding without written consent.
            </p>
            
            <h2 className="font-display font-bold text-lg text-dark-navy mt-4">Limitation of Liability</h2>
            <p>
              While we engineering compliant spaces, final certifications are subject to state milk cooperative checks, CDSCO inspections, and local FSSAI reviews. We are not liable for business operational delays arising prior to final official agency signoffs.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
