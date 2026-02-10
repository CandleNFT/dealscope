"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedBackground, HeroGlow } from "@/components/ui/AnimatedBackground";
import { FeatureCard } from "@/components/ui/GlowingCard";
import { AnimatedButton, AnimatedArrow } from "@/components/ui/AnimatedButton";
import { StatCard } from "@/components/ui/AnimatedCounter";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { PricingCard } from "@/components/ui/PricingCard";

const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: "Smart Product Search",
    description: "Search millions of Amazon products instantly with AI-powered recommendations and real-time price data.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    ),
    title: "Price History Tracking",
    description: "Monitor price changes with beautiful charts. Know the perfect time to buy with historical insights.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Competitor Analysis",
    description: "Compare products side by side. Analyze pricing, ratings, and reviews to stay ahead.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    title: "Smart Alerts",
    description: "Set target prices and get instant notifications when deals drop. Never miss a sale again.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Real-time Data",
    description: "Live pricing and availability pulled directly from Amazon. Always accurate, always current.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Secure & Private",
    description: "Your data is encrypted and never shared. We respect your privacy completely.",
  },
];

const testimonials = [
  {
    quote: "DealScope saved me over $500 last month alone. The price alerts are incredibly accurate and timely.",
    author: "Sarah Chen",
    role: "Online Shopper",
    avatar: "S",
  },
  {
    quote: "As an Amazon seller, competitor analysis is crucial. DealScope gives me insights I can't find anywhere else.",
    author: "Marcus Johnson",
    role: "E-commerce Seller",
    avatar: "M",
  },
  {
    quote: "The interface is beautiful and the data is always accurate. It's like having a personal shopping assistant.",
    author: "Emily Rodriguez",
    role: "Deal Hunter",
    avatar: "E",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: 0,
    description: "Perfect for casual shoppers",
    features: [
      "10 product searches/day",
      "Basic price tracking",
      "5 tracked products",
      "Email alerts",
    ],
  },
  {
    name: "Pro",
    price: 9,
    description: "For serious deal hunters",
    features: [
      "Unlimited searches",
      "Advanced analytics",
      "50 tracked products",
      "Priority alerts",
      "Price history charts",
      "API access",
    ],
    popular: true,
  },
  {
    name: "Business",
    price: 29,
    description: "For sellers and teams",
    features: [
      "Everything in Pro",
      "Unlimited tracking",
      "Competitor monitoring",
      "Team collaboration",
      "Custom reports",
      "Dedicated support",
    ],
  },
];

export default function Home() {
  return (
    <div className="relative">
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <HeroGlow />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-8"
            >
              <motion.span 
                className="w-2 h-2 rounded-full bg-green-400"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm text-muted">Now tracking 10M+ products in real-time</span>
            </motion.div>
            
            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight mb-8"
            >
              <span className="text-foreground">Find the Best</span>
              <br />
              <span className="gradient-text">Amazon Deals</span>
            </motion.h1>
            
            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl sm:text-2xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              Track prices, analyze competitors, and never miss a deal. 
              <span className="text-foreground"> Make smarter shopping decisions.</span>
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <AnimatedButton href="/search" variant="primary" size="lg">
                Start Searching Free
                <AnimatedArrow />
              </AnimatedButton>
              <AnimatedButton href="/tracker" variant="secondary" size="lg">
                Track Prices
              </AnimatedButton>
            </motion.div>
            
            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex items-center justify-center gap-8 text-sm text-muted"
            >
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                100% free to start
              </span>
            </motion.div>
          </div>
          
          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-20 relative"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-cyan-500/20 blur-3xl -z-10" />
            
            {/* Browser window */}
            <div className="relative bg-card/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/10">
              {/* Window controls */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-card/50">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 rounded-lg bg-white/5 text-xs text-muted">
                    dealscope.app
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 sm:p-8">
                {/* Search bar */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-1 relative">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl blur-xl"
                      animate={{ opacity: [0.5, 0.8, 0.5] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <div className="relative flex items-center h-14 px-5 rounded-xl bg-card border border-white/10">
                      <svg className="w-5 h-5 text-muted mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <span className="text-muted">Search for any product...</span>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="px-8 h-14 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-medium"
                  >
                    Search
                  </motion.div>
                </div>
                
                {/* Product cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { name: "Wireless Earbuds Pro", price: "$89.99", discount: "32% OFF", delay: 0 },
                    { name: "Smart Watch Series X", price: "$299.00", discount: "15% OFF", delay: 0.1 },
                    { name: "4K Camera Bundle", price: "$549.00", discount: "20% OFF", delay: 0.2 },
                  ].map((product, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + product.delay }}
                      whileHover={{ y: -5, transition: { duration: 0.2 } }}
                      className="bg-card/50 border border-white/5 rounded-xl p-4 hover:border-purple-500/30 transition-all"
                    >
                      <div className="w-full h-24 bg-gradient-to-br from-card-hover to-card rounded-lg mb-3 flex items-center justify-center">
                        <span className="text-3xl">📦</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-green-400">{product.discount}</span>
                        <span className="text-xs text-yellow-400">★★★★★</span>
                      </div>
                      <p className="text-sm font-medium text-foreground/80 mb-1">{product.name}</p>
                      <p className="text-lg font-bold gradient-text">{product.price}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5], y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-2 rounded-full bg-white/50"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 border-y border-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-pink-500/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard value={10000000} label="Products Tracked" suffix="+" />
            <StatCard value={50000} label="Active Users" suffix="+" delay={0.1} />
            <StatCard value={2500000} label="Saved by Users" prefix="$" delay={0.2} />
            <StatCard value={99.9} label="Uptime" suffix="%" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Everything You Need to{" "}
              <span className="gradient-text">Save Money</span>
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Powerful tools designed to help you find the best deals and track prices effortlessly.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Loved by{" "}
              <span className="gradient-text">Smart Shoppers</span>
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Join thousands of users who save money every day with DealScope.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard
                key={testimonial.author}
                {...testimonial}
                delay={i * 0.15}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Simple,{" "}
              <span className="gradient-text">Transparent Pricing</span>
            </h2>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Start free. Upgrade when you need more power.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-4 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <PricingCard
                key={plan.name}
                {...plan}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-cyan-500/10" />
        <motion.div 
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/20 rounded-full blur-[150px]" />
        </motion.div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Ready to Start{" "}
            <span className="gradient-text">Saving?</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted mb-10 max-w-2xl mx-auto"
          >
            Join thousands of smart shoppers who use DealScope to find the best deals on Amazon.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <AnimatedButton href="/search" variant="primary" size="lg">
              Get Started Free
              <AnimatedArrow />
            </AnimatedButton>
            <AnimatedButton href="/compare" variant="secondary" size="lg">
              Compare Products
            </AnimatedButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
