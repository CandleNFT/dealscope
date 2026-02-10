"use client";

import { motion } from "framer-motion";
import { AnimatedButton } from "./AnimatedButton";

interface PricingCardProps {
  name: string;
  price: number;
  period?: string;
  description: string;
  features: string[];
  popular?: boolean;
  delay?: number;
}

export function PricingCard({
  name,
  price,
  period = "/month",
  description,
  features,
  popular = false,
  delay = 0,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`relative group ${popular ? "scale-105 z-10" : ""}`}
    >
      {/* Popular badge */}
      {popular && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium">
          Most Popular
        </div>
      )}
      
      {/* Background glow for popular */}
      {popular && (
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/20 to-pink-500/20 rounded-3xl blur-xl" />
      )}
      
      <div className={`relative h-full bg-card/80 backdrop-blur-xl rounded-2xl p-8 border transition-all duration-300 ${
        popular 
          ? "border-purple-500/50 shadow-[0_0_40px_rgba(139,92,246,0.2)]" 
          : "border-white/5 hover:border-white/10"
      }`}>
        <div className="mb-6">
          <h3 className={`text-xl font-semibold mb-2 ${popular ? "gradient-text" : "text-foreground"}`}>
            {name}
          </h3>
          <p className="text-muted text-sm">{description}</p>
        </div>
        
        <div className="mb-8">
          <span className="text-5xl font-bold text-foreground">
            ${price}
          </span>
          <span className="text-muted">{period}</span>
        </div>
        
        <ul className="space-y-4 mb-8">
          {features.map((feature, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: delay + i * 0.1 }}
              className="flex items-start gap-3"
            >
              <svg 
                className={`w-5 h-5 mt-0.5 flex-shrink-0 ${popular ? "text-purple-400" : "text-secondary"}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-foreground/80">{feature}</span>
            </motion.li>
          ))}
        </ul>
        
        <AnimatedButton
          href="/search"
          variant={popular ? "primary" : "secondary"}
          size="lg"
          className="w-full"
        >
          Get Started
        </AnimatedButton>
      </div>
    </motion.div>
  );
}
