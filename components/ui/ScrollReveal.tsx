"use client";
import React from "react";
import { motion } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: "fadeUp" | "fadeDown" | "fadeLeft" | "fadeRight" | "scaleIn";
  delay?: number;
  duration?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  variant = "fadeUp",
  delay = 0,
  duration = 0.6,
  className = "",
}: ScrollRevealProps) {
  const variants = {
    fadeUp: {
      hidden: { y: 30, opacity: 0 },
      visible: { y: 0, opacity: 1 },
    },
    fadeDown: {
      hidden: { y: -30, opacity: 0 },
      visible: { y: 0, opacity: 1 },
    },
    fadeLeft: {
      hidden: { x: 30, opacity: 0 },
      visible: { x: 0, opacity: 1 },
    },
    fadeRight: {
      hidden: { x: -30, opacity: 0 },
      visible: { x: 0, opacity: 1 },
    },
    scaleIn: {
      hidden: { scale: 0.95, opacity: 0 },
      visible: { scale: 1, opacity: 1 },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      variants={variants[variant]}
      className={className}
    >
      {children}
    </motion.div>
  );
}
