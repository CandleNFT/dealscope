"use client";

import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export function AnimatedCounter({ 
  value, 
  suffix = "", 
  prefix = "",
  duration = 2 
}: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const spring = useSpring(0, { 
    damping: 30, 
    stiffness: 100,
    duration: duration * 1000 
  });
  
  const display = useTransform(spring, (latest) => {
    if (latest >= 1000000) {
      return `${prefix}${(latest / 1000000).toFixed(1)}M${suffix}`;
    }
    if (latest >= 1000) {
      return `${prefix}${(latest / 1000).toFixed(latest >= 10000 ? 0 : 1)}K${suffix}`;
    }
    return `${prefix}${Math.floor(latest)}${suffix}`;
  });

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {display}
    </motion.span>
  );
}

interface StatCardProps {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
  delay?: number;
}

export function StatCard({ value, label, suffix, prefix, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="text-center p-6"
    >
      <motion.div 
        className="text-4xl sm:text-5xl font-bold gradient-text mb-2"
        whileHover={{ scale: 1.05 }}
      >
        <AnimatedCounter value={value} suffix={suffix} prefix={prefix} />
      </motion.div>
      <p className="text-muted text-sm uppercase tracking-wider">{label}</p>
    </motion.div>
  );
}
