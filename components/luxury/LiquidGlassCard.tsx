"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function LiquidGlassCard({
  children,
  className = "",
  delay = 0,
}: LiquidGlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group ${className}`}
    >
      {/* Background glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cta/20 to-white/5 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:border-cta/40 hover:bg-white/10">
        {/* Subtle Inner Highlight */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none"></div>
        
        <div className="relative px-8 py-10">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
