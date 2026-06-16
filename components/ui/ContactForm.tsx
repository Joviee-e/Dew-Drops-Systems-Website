"use client";
import React, { useState } from "react";
import { Send, CheckCircle, ArrowRight, MessageSquareCode } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    industry: "agriculture",
    requirementType: "installation",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required.";
    if (!formData.company.trim()) tempErrors.company = "Company name is required.";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid phone number.";
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) tempErrors.message = "Message requirements are required.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const handleWhatsAppRedirect = () => {
    const formattedMessage = encodeURIComponent(
      `Hi Dew Drops Systems!\n\nI am *${formData.name}* from *${formData.company}*.\n*Industry:* ${formData.industry.toUpperCase()}\n*Requirement:* ${formData.requirementType.toUpperCase()}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n\n*Message:* ${formData.message}`
    );
    window.open(`https://wa.me/912249763200?text=${formattedMessage}`, "_blank");
  };

  return (
    <div className="w-full bg-slate-900/40 border border-slate-800 p-8 rounded-2xl relative overflow-hidden premium-border">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#00D4FF]/10 to-transparent blur-md rounded-tr-2xl pointer-events-none" />

      {isSubmitted ? (
        <div className="flex flex-col items-center justify-center text-center py-12 px-4">
          <CheckCircle className="w-16 h-16 text-[#00D4FF] mb-6 animate-bounce" />
          <h3 className="font-display font-bold text-white text-2xl mb-3">Inquiry Submitted Successfully</h3>
          <p className="text-sm text-slate-400 max-w-sm mb-8 leading-relaxed">
            Thank you, <strong>{formData.name}</strong>. Our engineering solutions team has received your request and will contact you within 24 business hours to discuss <strong>{formData.company}</strong>'s cold storage needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <button
              onClick={handleWhatsAppRedirect}
              className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white py-3.5 rounded-xl text-sm font-semibold tracking-wide shadow-lg shadow-green-500/10 transition-all"
            >
              <MessageSquareCode className="w-4 h-4" />
              Chat on WhatsApp
            </button>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: "",
                  company: "",
                  phone: "",
                  email: "",
                  industry: "agriculture",
                  requirementType: "installation",
                  message: "",
                });
              }}
              className="flex-1 border border-slate-800 bg-slate-950 hover:bg-slate-900 text-white py-3.5 rounded-xl text-sm font-semibold transition-all"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Rajesh Kumar"
                className={`bg-slate-950/80 border text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#009DFF] transition-all ${
                  errors.name ? "border-red-500" : "border-slate-850"
                }`}
              />
              {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
            </div>

            {/* Company Name */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Company Name</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Sahyadri Agro Ltd"
                className={`bg-slate-950/80 border text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#009DFF] transition-all ${
                  errors.company ? "border-red-500" : "border-slate-850"
                }`}
              />
              {errors.company && <span className="text-xs text-red-500">{errors.company}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. +91 98765 43210"
                className={`bg-slate-950/80 border text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#009DFF] transition-all ${
                  errors.phone ? "border-red-500" : "border-slate-850"
                }`}
              />
              {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. info@company.com"
                className={`bg-slate-950/80 border text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#009DFF] transition-all ${
                  errors.email ? "border-red-500" : "border-slate-850"
                }`}
              />
              {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Industry Dropdown */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Industry Sector</label>
              <select
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="bg-slate-950/80 border border-slate-850 text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#009DFF] cursor-pointer"
              >
                <option value="agriculture">Agriculture & Logistics</option>
                <option value="dairy">Dairy Processing</option>
                <option value="pharma">Pharmaceutical & Healthcare</option>
                <option value="food-processing">Food Manufacturing</option>
                <option value="hospitality">Hospitality & Food Services</option>
                <option value="seafood">Seafood Exporters</option>
                <option value="other">Other / Custom Sizing</option>
              </select>
            </div>

            {/* Requirement Type */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Requirement Type</label>
              <select
                value={formData.requirementType}
                onChange={(e) => setFormData({ ...formData, requirementType: e.target.value })}
                className="bg-slate-950/80 border border-slate-850 text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#009DFF] cursor-pointer"
              >
                <option value="installation">Complete Cold Room Installation</option>
                <option value="refrigeration">Refrigeration Machinery Sourcing</option>
                <option value="turnkey">Turnkey Project Sourcing & Management</option>
                <option value="maintenance">Preventive Maintenance Contract</option>
                <option value="consulting">Design & Compliance Consultation</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Requirement Details</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Please describe your facility parameters, target temperature, required room volume, and timelines..."
              rows={4}
              className={`bg-slate-950/80 border text-sm text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#009DFF] transition-all resize-none ${
                errors.message ? "border-red-500" : "border-slate-850"
              }`}
            />
            {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#009DFF] to-[#00D4FF] hover:from-[#00D4FF] hover:to-[#009DFF] text-white py-4 rounded-xl text-sm font-semibold tracking-wide shadow-lg shadow-[#009DFF]/20 transition-all mt-2"
          >
            Submit Sourcing Inquiry
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}
