"use client";
import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function PrivacyPage() {
  return (
    <div className="w-full bg-white py-16 sm:py-24 min-h-[70vh] flex items-center text-slate-800">
      <div className="max-w-3xl mx-auto px-6 text-left relative z-10">
        <ScrollReveal variant="fadeUp">
          <h1 className="font-display font-black text-3xl sm:text-4xl text-dark-navy mb-4">Privacy Policy</h1>
          <p className="text-xs text-slate-400 mb-8 font-semibold">Last Updated: June 16, 2026</p>
          <div className="flex flex-col gap-6 text-sm text-slate-600 leading-relaxed font-medium">
            <p>
              At Dew Drops Systems, accessible from www.dewdropssystems.com, one of our main priorities is the privacy of our B2B clients and visitors. This Privacy Policy document details the types of information we collect and how we utilize it.
            </p>
            
            <h2 className="font-display font-bold text-lg text-dark-navy mt-4">Inquiry Information We Collect</h2>
            <p>
              When you submit a consultation request through our Cold Room Estimator or Contact Form, we collect details including your full name, company name, industry sector, phone number, email address, and specific storage requirements.
            </p>
            
            <h2 className="font-display font-bold text-lg text-dark-navy mt-4">How We Use Your Details</h2>
            <p>
              We process this data solely to prepare thermodynamic cooling load calculations, draft custom layout options, verify compliance audits, and coordinate direct B2B proposal reviews. We do not sell or lease client details to external marketing agencies.
            </p>
            
            <h2 className="font-display font-bold text-lg text-dark-navy mt-4">Data Security</h2>
            <p>
              We implement industry-standard database encryptions and secure sockets layers (SSL) to protect all submitted client information and engineering project plans against unauthorized access.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
