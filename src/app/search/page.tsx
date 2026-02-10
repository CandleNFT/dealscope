"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { ProductCard } from "@/components/ui/ProductCard";
import { SearchSkeletons } from "@/components/ui/SkeletonLoader";

interface Product {
  product_title: string;
  product_url: string;
  rating_score: number;
  review_count: number;
  monthly_sales?: number;
  current_price: number;
  list_price?: number;
  delivery_info?: string;
  is_best_seller?: boolean;
  is_available_for_purchase?: boolean;
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchStatus, setSearchStatus] = useState("");
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setHasSearched(true);
    setError("");
    setSearchStatus("Starting Amazon search...");
    setProducts([]);

    try {
      const params = new URLSearchParams({
        q: searchQuery,
        brand: brand,
        limit: "20"
      });

      setSearchStatus("Scanning Amazon (this takes ~2 min)...");
      
      const response = await fetch(`/api/search?${params}`);
      const data = await response.json();

      if (data.error) {
        setError(data.error);
        setProducts([]);
      } else {
        setProducts(data.products || []);
        setSearchStatus("");
      }
    } catch (err) {
      setError("Search failed. Please try again.");
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      {/* Search Header */}
      <div className="relative pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="gradient-text">Product Search</span>
            </h1>
            <p className="text-lg text-muted max-w-xl mx-auto">
              Search millions of Amazon products with real-time prices and data
            </p>
          </motion.div>
          
          {/* Search Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSearch}
            className="max-w-4xl mx-auto"
          >
            <div className="relative">
              {/* Glow effect */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-purple-500/50 rounded-2xl blur-xl opacity-50"
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              
              <div className="relative bg-card/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  {/* Main search input */}
                  <div className="flex-1 relative group">
                    <svg
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted group-focus-within:text-purple-400 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search Amazon products (e.g., wireless earbuds, gaming mouse)"
                      className="w-full h-14 pl-12 pr-4 rounded-xl bg-white/5 border border-transparent focus:border-purple-500/50 focus:bg-white/10 outline-none transition-all text-white placeholder:text-muted"
                    />
                  </div>
                  
                  {/* Brand filter */}
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Brand (optional)"
                    className="w-full sm:w-44 h-14 px-4 rounded-xl bg-white/5 border border-transparent focus:border-purple-500/50 outline-none text-white placeholder:text-muted"
                  />
                  
                  {/* Search button */}
                  <motion.button
                    type="submit"
                    disabled={isSearching}
                    whileHover={{ scale: isSearching ? 1 : 1.02 }}
                    whileTap={{ scale: isSearching ? 1 : 0.98 }}
                    className="h-14 px-8 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold disabled:opacity-50 relative overflow-hidden group"
                  >
                    {/* Shine effect */}
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                    />
                    
                    {isSearching ? (
                      <span className="relative flex items-center gap-2">
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Searching...
                      </span>
                    ) : (
                      <span className="relative">Search</span>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Search status */}
            <AnimatePresence>
              {isSearching && searchStatus && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 flex items-center justify-center gap-2 text-purple-400"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  </motion.div>
                  <span>{searchStatus}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
          
          {/* Quick search suggestions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-2 mt-6"
          >
            <span className="text-sm text-muted">Popular:</span>
            {["AirPods Pro", "Gaming Mouse", "Mechanical Keyboard", "4K Monitor"].map((term, i) => (
              <motion.button
                key={term}
                onClick={() => setSearchQuery(term)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-muted hover:text-white hover:border-purple-500/50 transition-all"
              >
                {term}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Results */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6 flex items-center gap-3"
            >
              <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="text-red-400">{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!hasSearched && (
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </motion.div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">Search Amazon Products</h2>
            <p className="text-muted max-w-md mx-auto mb-6">
              Enter a keyword to search millions of Amazon products with real prices, ratings, and sales data.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Powered by BrowserAct • Real-time data • No hallucinations
            </div>
          </motion.div>
        )}

        {/* Loading state */}
        {isSearching && (
          <div className="py-8">
            <SearchSkeletons />
          </div>
        )}

        {/* Results */}
        {!isSearching && products.length > 0 && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between mb-8"
            >
              <p className="text-muted">
                Found <span className="text-foreground font-semibold">{products.length}</span> results for{" "}
                <span className="text-foreground font-semibold">&quot;{searchQuery}&quot;</span>
              </p>
              
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted">Sort by:</span>
                <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-foreground outline-none focus:border-purple-500/50">
                  <option>Relevance</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Rating</option>
                </select>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <ProductCard key={index} product={product} index={index} />
              ))}
            </div>
          </>
        )}

        {/* No results */}
        {!isSearching && hasSearched && products.length === 0 && !error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-card flex items-center justify-center">
              <span className="text-6xl">🔍</span>
            </div>
            <h2 className="text-2xl font-bold mb-4 text-foreground">No Results Found</h2>
            <p className="text-muted max-w-md mx-auto">
              Try a different search term or remove the brand filter.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
