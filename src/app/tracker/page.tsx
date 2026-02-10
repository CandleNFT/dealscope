"use client";

import { useState } from "react";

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

function PriceChart({ data }: { data: { date: string; price: number }[] }) {
  const maxPrice = Math.max(...data.map((d) => d.price));
  const minPrice = Math.min(...data.map((d) => d.price));
  const range = maxPrice - minPrice || 1;

  return (
    <div className="h-32 flex items-end gap-1 p-4 bg-background rounded-lg">
      {data.map((point, i) => {
        const height = ((point.price - minPrice) / range) * 100;
        const isLast = i === data.length - 1;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={`w-full rounded-t transition-all ${
                isLast ? "bg-primary" : "bg-primary/30"
              }`}
              style={{ height: `${Math.max(height, 10)}%` }}
            />
            <span className="text-xs text-muted">{point.date}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function TrackerPage() {
  const [products] = useState<TrackedProduct[]>(mockTrackedProducts);
  const [newUrl, setNewUrl] = useState("");
  const [targetPrice, setTargetPrice] = useState("");

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would fetch product details and add to tracking
    alert(`Adding product: ${newUrl} with target: $${targetPrice}`);
    setNewUrl("");
    setTargetPrice("");
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-2">
            <span className="gradient-text">Price Tracker</span>
          </h1>
          <p className="text-muted">Track prices and get notified when they drop</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Product Form */}
        <div className="gradient-border p-6 rounded-xl mb-8">
          <h2 className="text-lg font-semibold mb-4">Track a New Product</h2>
          <form onSubmit={handleAddProduct} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="Paste Amazon product URL or ASIN..."
                className="w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>
            <div className="w-full sm:w-40">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">$</span>
                <input
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(e.target.value)}
                  placeholder="Target"
                  className="w-full h-12 pl-8 pr-4 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>
            <button
              type="submit"
              className="h-12 px-6 rounded-lg bg-gradient-to-r from-primary to-purple-500 text-white font-medium hover:opacity-90 transition-opacity"
            >
              Start Tracking
            </button>
          </form>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold">{products.length}</p>
                <p className="text-sm text-muted">Products Tracked</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">-5.7%</p>
                <p className="text-sm text-muted">Avg. Price Drop</p>
              </div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold">2</p>
                <p className="text-sm text-muted">Active Alerts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tracked Products */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Your Tracked Products</h2>
          
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Product Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                        {product.title}
                      </h3>
                      <p className="text-sm text-muted">Last updated: {product.lastUpdated}</p>
                    </div>
                    <button className="p-2 rounded-lg hover:bg-card-hover transition-colors text-muted hover:text-red-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted mb-1">Current</p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold">${product.currentPrice.toFixed(2)}</span>
                        <span className={`text-sm font-medium ${product.priceChange < 0 ? "text-secondary" : "text-red-500"}`}>
                          {product.priceChange > 0 ? "+" : ""}{product.priceChange}%
                        </span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Lowest</p>
                      <p className="text-xl font-semibold text-secondary">${product.lowestPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Highest</p>
                      <p className="text-xl font-semibold text-red-500">${product.highestPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Target</p>
                      <p className="text-xl font-semibold text-accent">
                        {product.targetPrice ? `$${product.targetPrice.toFixed(2)}` : "Not set"}
                      </p>
                    </div>
                  </div>

                  {product.targetPrice && product.currentPrice <= product.targetPrice && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/10 border border-secondary/20 mb-4">
                      <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-secondary font-medium">Target price reached! Time to buy!</span>
                    </div>
                  )}
                </div>

                {/* Price Chart */}
                <div className="lg:w-80">
                  <p className="text-sm text-muted mb-2">Price History</p>
                  <PriceChart data={product.priceHistory} />
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
                <button className="px-4 py-2 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary hover:text-white transition-colors">
                  Set Alert
                </button>
                <button className="px-4 py-2 rounded-lg bg-card-hover text-foreground font-medium hover:bg-primary/10 hover:text-primary transition-colors">
                  View on Amazon
                </button>
                <button className="px-4 py-2 rounded-lg bg-card-hover text-foreground font-medium hover:bg-primary/10 hover:text-primary transition-colors">
                  Full History
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
