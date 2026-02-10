"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";

interface CompareProduct {
  id: string;
  asin: string;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  availability: string;
  seller: string;
  features: string[];
  prime: boolean;
}

const mockCompareProducts: CompareProduct[] = [
  {
    id: "1",
    asin: "B0D1XD1ZV3",
    title: "Apple AirPods Pro (2nd Gen)",
    price: 189.99,
    rating: 4.7,
    reviews: 125847,
    availability: "In Stock",
    seller: "Amazon.com",
    features: [
      "Active Noise Cancellation",
      "Adaptive Transparency",
      "Personalized Spatial Audio",
      "Up to 6 hours listening time",
      "MagSafe Charging Case",
    ],
    prime: true,
  },
  {
    id: "2",
    asin: "B0C8PSMPTH",
    title: "Sony WH-1000XM5",
    price: 328.00,
    rating: 4.6,
    reviews: 42156,
    availability: "In Stock",
    seller: "Amazon.com",
    features: [
      "Industry Leading NC",
      "30 hours battery life",
      "Multipoint Connection",
      "Speak-to-Chat",
      "Touch Controls",
    ],
    prime: true,
  },
  {
    id: "3",
    asin: "B0BXHFL8FD",
    title: "Bose QC Ultra Earbuds",
    price: 299.00,
    rating: 4.3,
    reviews: 5621,
    availability: "In Stock",
    seller: "Bose",
    features: [
      "Immersive Audio",
      "CustomTune Technology",
      "6 hours battery",
      "Touch Controls",
      "IPX4 Water Resistant",
    ],
    prime: false,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.svg
          key={star}
          className={`w-4 h-4 ${star <= Math.round(rating) ? "text-yellow-400" : "text-gray-600"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          whileHover={{ scale: 1.2 }}
          style={{ filter: star <= Math.round(rating) ? "drop-shadow(0 0 4px rgba(251, 191, 36, 0.5))" : "none" }}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </motion.svg>
      ))}
    </div>
  );
}

function ComparisonCell({ 
  children, 
  highlight = false,
  highlightColor = "purple" 
}: { 
  children: React.ReactNode; 
  highlight?: boolean;
  highlightColor?: "purple" | "green" | "yellow";
}) {
  const colorClasses = {
    purple: "border-purple-500/50 bg-purple-500/5",
    green: "border-green-500/50 bg-green-500/5",
    yellow: "border-yellow-500/50 bg-yellow-500/5",
  };

  return (
    <div className={`bg-card/60 backdrop-blur-xl border rounded-xl p-4 transition-all ${
      highlight ? colorClasses[highlightColor] : "border-white/5 hover:border-white/10"
    }`}>
      {children}
    </div>
  );
}

export default function ComparePage() {
  const [products, setProducts] = useState<CompareProduct[]>(mockCompareProducts);
  const [asinInput, setAsinInput] = useState("");

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asinInput.trim()) return;
    alert(`Adding ASIN: ${asinInput}`);
    setAsinInput("");
  };

  const handleRemoveProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const lowestPrice = Math.min(...products.map((p) => p.price));
  const highestRating = Math.max(...products.map((p) => p.rating));
  const mostReviews = Math.max(...products.map((p) => p.reviews));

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
              <span className="gradient-text">Product Comparison</span>
            </h1>
            <p className="text-lg text-muted max-w-xl mx-auto">
              Compare products side by side to find the best deal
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
              Add Product to Compare
            </h2>
            
            <form onSubmit={handleAddProduct} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative group">
                <input
                  type="text"
                  value={asinInput}
                  onChange={(e) => setAsinInput(e.target.value)}
                  placeholder="Enter ASIN (e.g., B0D1XD1ZV3) or paste Amazon URL..."
                  className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500/50 focus:bg-white/10 outline-none transition-all text-white placeholder:text-muted"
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
                <span className="relative">Add to Compare</span>
              </motion.button>
            </form>
            
            <p className="text-sm text-muted mt-3">
              Compare up to 5 products at once. Currently comparing{" "}
              <span className="text-purple-400 font-medium">{products.length}</span> products.
            </p>
          </div>
        </motion.div>

        {/* Comparison Table */}
        <AnimatePresence>
          {products.length > 0 ? (
            <div className="overflow-x-auto">
              <div className="min-w-[800px] space-y-3">
                {/* Product Headers */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product, i) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: i * 0.1 }}
                      className="group relative bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5 hover:border-purple-500/30 transition-all"
                    >
                      <motion.button
                        onClick={() => handleRemoveProduct(product.id)}
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 transition-colors text-muted hover:text-red-400"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </motion.button>
                      
                      <motion.div 
                        className="w-full h-36 bg-gradient-to-br from-card-hover to-card rounded-xl flex items-center justify-center mb-4 overflow-hidden"
                        whileHover={{ scale: 1.02 }}
                      >
                        <motion.span 
                          className="text-5xl"
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          📦
                        </motion.span>
                      </motion.div>
                      
                      <p className="text-xs text-muted mb-2 font-mono">ASIN: {product.asin}</p>
                      <h3 className="font-semibold text-sm line-clamp-2 text-foreground group-hover:text-white transition-colors">
                        {product.title}
                      </h3>
                    </motion.div>
                  ))}
                </div>

                {/* Price Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <ComparisonCell 
                      key={`price-${product.id}`}
                      highlight={product.price === lowestPrice}
                      highlightColor="green"
                    >
                      <p className="text-xs text-muted mb-2">Price</p>
                      <div className="flex items-center gap-2">
                        <motion.span 
                          className="text-2xl font-bold text-foreground"
                          key={product.price}
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                        >
                          ${product.price.toFixed(2)}
                        </motion.span>
                        {product.price === lowestPrice && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="px-2 py-0.5 rounded-full text-xs bg-green-500/20 text-green-400 font-medium border border-green-500/30"
                          >
                            Lowest
                          </motion.span>
                        )}
                      </div>
                    </ComparisonCell>
                  ))}
                </div>

                {/* Rating Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <ComparisonCell 
                      key={`rating-${product.id}`}
                      highlight={product.rating === highestRating}
                      highlightColor="yellow"
                    >
                      <p className="text-xs text-muted mb-2">Rating</p>
                      <div className="flex items-center gap-3">
                        <StarRating rating={product.rating} />
                        <span className="font-semibold text-foreground">{product.rating}</span>
                        {product.rating === highestRating && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="px-2 py-0.5 rounded-full text-xs bg-yellow-500/20 text-yellow-400 font-medium border border-yellow-500/30"
                          >
                            Best
                          </motion.span>
                        )}
                      </div>
                    </ComparisonCell>
                  ))}
                </div>

                {/* Reviews Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <ComparisonCell 
                      key={`reviews-${product.id}`}
                      highlight={product.reviews === mostReviews}
                      highlightColor="purple"
                    >
                      <p className="text-xs text-muted mb-2">Reviews</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-semibold text-foreground">{product.reviews.toLocaleString()}</span>
                        {product.reviews === mostReviews && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="px-2 py-0.5 rounded-full text-xs bg-purple-500/20 text-purple-400 font-medium border border-purple-500/30"
                          >
                            Most
                          </motion.span>
                        )}
                      </div>
                    </ComparisonCell>
                  ))}
                </div>

                {/* Availability Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <ComparisonCell key={`avail-${product.id}`}>
                      <p className="text-xs text-muted mb-2">Availability</p>
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${product.availability === "In Stock" ? "bg-green-400 animate-pulse" : "bg-red-400"}`} />
                        <p className={`font-medium ${product.availability === "In Stock" ? "text-green-400" : "text-red-400"}`}>
                          {product.availability}
                        </p>
                      </div>
                    </ComparisonCell>
                  ))}
                </div>

                {/* Seller Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <ComparisonCell key={`seller-${product.id}`}>
                      <p className="text-xs text-muted mb-2">Seller</p>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">{product.seller}</span>
                        {product.prime && (
                          <span className="px-2 py-0.5 rounded text-xs bg-blue-600 text-white font-bold">
                            Prime
                          </span>
                        )}
                      </div>
                    </ComparisonCell>
                  ))}
                </div>

                {/* Features Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <ComparisonCell key={`features-${product.id}`}>
                      <p className="text-xs text-muted mb-3">Key Features</p>
                      <ul className="space-y-2">
                        {product.features.map((feature, i) => (
                          <motion.li 
                            key={i} 
                            className="flex items-start gap-2 text-sm"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                          >
                            <svg className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-foreground/80">{feature}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </ComparisonCell>
                  ))}
                </div>

                {/* Actions Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <ComparisonCell key={`action-${product.id}`}>
                      <div className="flex flex-col gap-2">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium relative overflow-hidden"
                        >
                          <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                            whileHover={{ translateX: "100%" }}
                            transition={{ duration: 0.5 }}
                          />
                          <span className="relative">Track Price</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-foreground font-medium hover:bg-white/10 hover:border-purple-500/30 transition-all"
                        >
                          View on Amazon
                        </motion.button>
                      </div>
                    </ComparisonCell>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <motion.div
                className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <svg className="w-16 h-16 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </motion.div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">No Products to Compare</h2>
              <p className="text-muted max-w-md mx-auto">
                Add at least 2 products using their ASINs or Amazon URLs to start comparing.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
