"use client";

import { useState } from "react";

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
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-accent" : "text-muted"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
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
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-2">
            <span className="gradient-text">Competitor Analysis</span>
          </h1>
          <p className="text-muted">Compare products side by side to find the best deal</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Product Form */}
        <div className="gradient-border p-6 rounded-xl mb-8">
          <h2 className="text-lg font-semibold mb-4">Add Product to Compare</h2>
          <form onSubmit={handleAddProduct} className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={asinInput}
                onChange={(e) => setAsinInput(e.target.value)}
                placeholder="Enter ASIN (e.g., B0D1XD1ZV3) or paste Amazon URL..."
                className="w-full h-12 px-4 rounded-lg bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              className="h-12 px-6 rounded-lg bg-gradient-to-r from-primary to-purple-500 text-white font-medium hover:opacity-90 transition-opacity"
            >
              Add to Compare
            </button>
          </form>
          <p className="text-sm text-muted mt-2">
            Compare up to 5 products at once. Currently comparing {products.length} products.
          </p>
        </div>

        {/* Comparison Table */}
        {products.length > 0 ? (
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Product Cards Row */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-card border border-border rounded-xl p-4 relative"
                  >
                    <button
                      onClick={() => handleRemoveProduct(product.id)}
                      className="absolute top-2 right-2 p-1 rounded hover:bg-card-hover transition-colors text-muted hover:text-red-500"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    
                    <div className="w-full h-40 bg-card-hover rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-16 h-16 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    
                    <p className="text-xs text-muted mb-1">ASIN: {product.asin}</p>
                    <h3 className="font-semibold text-sm line-clamp-2 mb-2">{product.title}</h3>
                  </div>
                ))}
              </div>

              {/* Comparison Rows */}
              <div className="mt-4 space-y-2">
                {/* Price Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <div
                      key={`price-${product.id}`}
                      className={`bg-card border rounded-lg p-4 ${
                        product.price === lowestPrice ? "border-secondary" : "border-border"
                      }`}
                    >
                      <p className="text-xs text-muted mb-1">Price</p>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
                        {product.price === lowestPrice && (
                          <span className="px-2 py-0.5 rounded text-xs bg-secondary/10 text-secondary font-medium">
                            Lowest
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Rating Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <div
                      key={`rating-${product.id}`}
                      className={`bg-card border rounded-lg p-4 ${
                        product.rating === highestRating ? "border-accent" : "border-border"
                      }`}
                    >
                      <p className="text-xs text-muted mb-1">Rating</p>
                      <div className="flex items-center gap-2">
                        <StarRating rating={product.rating} />
                        <span className="font-semibold">{product.rating}</span>
                        {product.rating === highestRating && (
                          <span className="px-2 py-0.5 rounded text-xs bg-accent/10 text-accent font-medium">
                            Best
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reviews Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <div
                      key={`reviews-${product.id}`}
                      className={`bg-card border rounded-lg p-4 ${
                        product.reviews === mostReviews ? "border-primary" : "border-border"
                      }`}
                    >
                      <p className="text-xs text-muted mb-1">Reviews</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-semibold">{product.reviews.toLocaleString()}</span>
                        {product.reviews === mostReviews && (
                          <span className="px-2 py-0.5 rounded text-xs bg-primary/10 text-primary font-medium">
                            Most
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Availability Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <div key={`avail-${product.id}`} className="bg-card border border-border rounded-lg p-4">
                      <p className="text-xs text-muted mb-1">Availability</p>
                      <p className={`font-medium ${product.availability === "In Stock" ? "text-secondary" : "text-red-500"}`}>
                        {product.availability}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Seller Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <div key={`seller-${product.id}`} className="bg-card border border-border rounded-lg p-4">
                      <p className="text-xs text-muted mb-1">Seller</p>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{product.seller}</span>
                        {product.prime && (
                          <span className="px-2 py-0.5 rounded text-xs bg-blue-600 text-white font-medium">
                            Prime
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Features Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <div key={`features-${product.id}`} className="bg-card border border-border rounded-lg p-4">
                      <p className="text-xs text-muted mb-2">Key Features</p>
                      <ul className="space-y-1">
                        {product.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <svg className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Action Row */}
                <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
                  {products.map((product) => (
                    <div key={`action-${product.id}`} className="bg-card border border-border rounded-lg p-4">
                      <div className="flex flex-col gap-2">
                        <button className="w-full py-2 rounded-lg bg-gradient-to-r from-primary to-purple-500 text-white font-medium hover:opacity-90 transition-opacity">
                          Track Price
                        </button>
                        <button className="w-full py-2 rounded-lg bg-card-hover text-foreground font-medium hover:bg-primary/10 hover:text-primary transition-colors">
                          View on Amazon
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-card flex items-center justify-center">
              <svg className="w-12 h-12 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-2">No Products to Compare</h2>
            <p className="text-muted max-w-md mx-auto">
              Add at least 2 products using their ASINs or Amazon URLs to start comparing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
