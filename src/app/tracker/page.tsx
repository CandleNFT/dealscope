"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

interface TrackedProduct {
  id: string;
  title: string;
  currentPrice: number;
  lowestPrice: number;
  highestPrice: number;
  targetPrice: number | null;
  priceHistory: { date: string; price: number }[];
  lastUpdated: string;
  priceChange: number;
}

const mockTrackedProducts: TrackedProduct[] = [
  {
    id: "1",
    title: "Apple AirPods Pro (2nd Generation) Wireless Earbuds",
    currentPrice: 189.99,
    lowestPrice: 169.00,
    highestPrice: 249.00,
    targetPrice: 175.00,
    priceHistory: [
      { date: "Jan 1", price: 249.00 },
      { date: "Jan 15", price: 229.00 },
      { date: "Feb 1", price: 199.00 },
      { date: "Feb 10", price: 189.99 },
    ],
    lastUpdated: "2 hours ago",
    priceChange: -5.2,
  },
  {
    id: "2",
    title: "Sony WH-1000XM5 Wireless Premium Noise Canceling Headphones",
    currentPrice: 328.00,
    lowestPrice: 298.00,
    highestPrice: 399.99,
    targetPrice: 299.00,
    priceHistory: [
      { date: "Jan 1", price: 399.99 },
      { date: "Jan 15", price: 378.00 },
      { date: "Feb 1", price: 348.00 },
      { date: "Feb 10", price: 328.00 },
    ],
    lastUpdated: "1 hour ago",
    priceChange: -6.1,
  },
  {
    id: "3",
    title: "Samsung 65-Inch Class OLED 4K S90C Series Smart TV",
    currentPrice: 1597.99,
    lowestPrice: 1497.99,
    highestPrice: 1999.99,
    targetPrice: 1400.00,
    priceHistory: [
      { date: "Jan 1", price: 1999.99 },
      { date: "Jan 15", price: 1799.99 },
      { date: "Feb 1", price: 1697.99 },
      { date: "Feb 10", price: 1597.99 },
    ],
    lastUpdated: "30 mins ago",
    priceChange: -5.9,
  },
];

function AnimatedPriceChart({ data }: { data: { date: string; price: number }[] }) {
  const maxPrice = Math.max(...data.map((d) => d.price));
  const minPrice = Math.min(...data.map((d) => d.price));
  const range = maxPrice - minPrice || 1;

  return (
    <div className="h-32 flex items-end gap-2 p-4 bg-white/5 rounded-xl">
      {data.map((point, i) => {
        const height = ((point.price - minPrice) / range) * 100;
        const isLast = i === data.length - 1;
        return (
          <motion.div 
            key={i} 
            className="flex-1 flex flex-col items-center gap-2"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            style={{ transformOrigin: "bottom" }}
          >
            <motion.div
              className={`w-full rounded-t-lg transition-all cursor-pointer ${
                isLast 
                  ? "bg-gradient-to-t from-purple-600 to-pink-500" 
                  : "bg-gradient-to-t from-purple-600/30 to-purple-400/30"
              }`}
              style={{ height: `${Math.max(height, 10)}%` }}
              whileHover={{ 
                scale: 1.1, 
                boxShadow: isLast ? "0 0 20px rgba(139, 92, 246, 0.5)" : "none" 
              }}
            />
            <span className="text-xs text-muted">{point.date}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

function StatBox({ 
  label, 
  value, 
  icon, 
  color = "purple",
  delay = 0 
}: { 
  label: string; 
  value: string | number; 
  icon: React.ReactNode;
  color?: "purple" | "green" | "orange";
  delay?: number;
}) {
  const colorClasses = {
    purple: "from-purple-500/20 to-pink-500/20 text-purple-400",
    green: "from-green-500/20 to-emerald-500/20 text-green-400",
    orange: "from-orange-500/20 to-amber-500/20 text-orange-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.02 }}
      className="bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all"
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center`}>
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-sm text-muted">{label}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TrackerPage() {
  const [products] = useState<TrackedProduct[]>(mockTrackedProducts);
  const [newUrl, setNewUrl] = useState("");
  const [targetPrice, setTargetPrice] = useState("");

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Adding product: ${newUrl} with target: $${targetPrice}`);
    setNewUrl("");
    setTargetPrice("");
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      {/* Header */}
      <div className="relative pt-28 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Price Tracker</span>
            </h1>
            <p className="text-lg text-muted max-w-xl mx-auto">
              Track prices and get notified when they drop to your target
            </p>
          </motion.div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Add Product Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative mb-10"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/30 via-pink-500/30 to-purple-500/30 rounded-3xl blur-xl opacity-50" />
          
          <div className="relative bg-card/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </span>
              Track a New Product
            </h2>
            
            <form onSubmit={handleAddProduct} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative group">
                <input
                  type="text"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  placeholder="Paste Amazon product URL or ASIN..."
                  className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500/50 focus:bg-white/10 outline-none transition-all text-white placeholder:text-muted"
                />
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">$</span>
                <input
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(e.target.value)}
                  placeholder="Target price"
                  className="w-full sm:w-36 h-12 pl-8 pr-4 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500/50 outline-none transition-all text-white placeholder:text-muted"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold relative overflow-hidden"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                  whileHover={{ translateX: "100%" }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative">Start Tracking</span>
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <StatBox
            label="Products Tracked"
            value={products.length}
            color="purple"
            delay={0.2}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            }
          />
          <StatBox
            label="Avg. Price Drop"
            value="-5.7%"
            color="green"
            delay={0.3}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          />
          <StatBox
            label="Active Alerts"
            value={2}
            color="orange"
            delay={0.4}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            }
          />
        </div>

        {/* Tracked Products */}
        <div className="space-y-6">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-semibold"
          >
            Your Tracked Products
          </motion.h2>
          
          <AnimatePresence>
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                
                <div className="relative bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Product Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1 pr-4">
                          <h3 className="font-semibold text-lg mb-2 text-foreground group-hover:text-white transition-colors line-clamp-2">
                            {product.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            Last updated: {product.lastUpdated}
                          </div>
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.1, rotate: 10 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 rounded-lg hover:bg-red-500/10 transition-colors text-muted hover:text-red-400"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </motion.button>
                      </div>

                      {/* Price Stats */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                        <div className="bg-white/5 rounded-xl p-3">
                          <p className="text-xs text-muted mb-1">Current</p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-xl font-bold text-foreground">${product.currentPrice.toFixed(2)}</span>
                            <span className={`text-sm font-medium ${product.priceChange < 0 ? "text-green-400" : "text-red-400"}`}>
                              {product.priceChange > 0 ? "+" : ""}{product.priceChange}%
                            </span>
                          </div>
                        </div>
                        <div className="bg-white/5 rounded-xl p-3">
                          <p className="text-xs text-muted mb-1">Lowest</p>
                          <p className="text-xl font-bold text-green-400">${product.lowestPrice.toFixed(2)}</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-3">
                          <p className="text-xs text-muted mb-1">Highest</p>
                          <p className="text-xl font-bold text-red-400">${product.highestPrice.toFixed(2)}</p>
                        </div>
                        <div className="bg-white/5 rounded-xl p-3">
                          <p className="text-xs text-muted mb-1">Target</p>
                          <p className="text-xl font-bold text-orange-400">
                            {product.targetPrice ? `$${product.targetPrice.toFixed(2)}` : "Not set"}
                          </p>
                        </div>
                      </div>

                      {/* Target reached alert */}
                      {product.targetPrice && product.currentPrice <= product.targetPrice && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30 mb-4"
                        >
                          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div>
                            <p className="font-semibold text-green-400">🎉 Target price reached!</p>
                            <p className="text-sm text-green-400/70">Now&apos;s the perfect time to buy</p>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Price Chart */}
                    <div className="lg:w-80">
                      <p className="text-sm text-muted mb-3 font-medium">Price History</p>
                      <AnimatedPriceChart data={product.priceHistory} />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-white/5">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 text-purple-400 font-medium hover:from-purple-600 hover:to-pink-600 hover:text-white transition-all"
                    >
                      Set Alert
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-foreground font-medium hover:bg-white/10 hover:border-purple-500/30 transition-all"
                    >
                      View on Amazon
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-foreground font-medium hover:bg-white/10 hover:border-purple-500/30 transition-all"
                    >
                      Full History
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
