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
    <div className="w-full bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl relative overflow-hidden shadow-lg">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-blue/5 to-transparent blur-md rounded-tr-2xl pointer-events-none" />

      {isSubmitted ? (
        <div className="flex flex-col items-center justify-center text-center py-10 px-4">
          <CheckCircle className="w-16 h-16 text-emerald-500 mb-5 animate-bounce" />
          <h3 className="font-display font-bold text-dark-navy text-2xl mb-2">Inquiry Submitted</h3>
          <p className="text-sm text-slate-600 max-w-sm mb-6 leading-relaxed font-medium">
            Thank you, <strong>{formData.name}</strong>. Our engineering solutions team has received your request and will contact you within 24 business hours to discuss <strong>{formData.company}</strong>'s cold storage needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              onClick={handleWhatsAppRedirect}
              className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white py-3 rounded-xl text-xs font-bold tracking-wide shadow-md transition-colors"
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
              className="flex-1 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 py-3 rounded-xl text-xs font-bold transition-colors"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Rajesh Kumar"
                className={`bg-slate-50 border text-sm text-slate-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-blue focus:bg-white transition-all ${
                  errors.name ? "border-red-500" : "border-slate-200"
                }`}
              />
              {errors.name && <span className="text-[10px] text-red-500 font-semibold">{errors.name}</span>}
            </div>

            {/* Company Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Company Name</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. Sahyadri Agro Ltd"
                className={`bg-slate-50 border text-sm text-slate-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-blue focus:bg-white transition-all ${
                  errors.company ? "border-red-500" : "border-slate-200"
                }`}
              />
              {errors.company && <span className="text-[10px] text-red-500 font-semibold">{errors.company}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. +91 98765 43210"
                className={`bg-slate-50 border text-sm text-slate-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-blue focus:bg-white transition-all ${
                  errors.phone ? "border-red-500" : "border-slate-200"
                }`}
              />
              {errors.phone && <span className="text-[10px] text-red-500 font-semibold">{errors.phone}</span>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. info@company.com"
                className={`bg-slate-50 border text-sm text-slate-800 rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-blue focus:bg-white transition-all ${
                  errors.email ? "border-red-500" : "border-slate-200"
                }`}
              />
              {errors.email && <span className="text-[10px] text-red-500 font-semibold">{errors.email}</span>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Industry Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Industry Sector</label>
              <select
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="bg-slate-50 border border-slate-200 text-sm text-slate-850 rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-blue focus:bg-white cursor-pointer font-semibold"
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
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Requirement Type</label>
              <select
                value={formData.requirementType}
                onChange={(e) => setFormData({ ...formData, requirementType: e.target.value })}
                className="bg-slate-50 border border-slate-200 text-sm text-slate-850 rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-blue focus:bg-white cursor-pointer font-semibold"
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
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wide">Requirement Details</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Describe your facility specifications, room volume, target temperature, and timelines..."
              rows={4}
              className={`bg-slate-50 border text-sm text-slate-850 rounded-xl px-4 py-2.5 focus:outline-none focus:border-primary-blue focus:bg-white transition-all resize-none ${
                errors.message ? "border-red-500" : "border-slate-200"
              }`}
            />
            {errors.message && <span className="text-[10px] text-red-500 font-semibold">{errors.message}</span>}
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-primary-blue hover:bg-dark-navy text-white py-3.5 rounded-xl text-sm font-bold tracking-wide transition-colors mt-2 shadow-md shadow-primary-blue/10"
          >
            Submit Sourcing Inquiry
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}
