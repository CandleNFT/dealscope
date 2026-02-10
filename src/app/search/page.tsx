"use client";

import { useState } from "react";

interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  prime: boolean;
}

const mockProducts: Product[] = [
  {
    id: "1",
    title: "Apple AirPods Pro (2nd Generation) Wireless Earbuds with MagSafe Charging Case",
    price: 189.99,
    originalPrice: 249.00,
    rating: 4.7,
    reviews: 125847,
    image: "/api/placeholder/200/200",
    prime: true,
  },
  {
    id: "2",
    title: "Sony WH-1000XM5 Wireless Premium Noise Canceling Headphones",
    price: 328.00,
    originalPrice: 399.99,
    rating: 4.6,
    reviews: 42156,
    image: "/api/placeholder/200/200",
    prime: true,
  },
  {
    id: "3",
    title: "Anker Soundcore Liberty 4 NC Wireless Earbuds, 98.5% Noise Reduction",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.4,
    reviews: 8923,
    image: "/api/placeholder/200/200",
    prime: true,
  },
  {
    id: "4",
    title: "Samsung Galaxy Buds2 Pro True Wireless Bluetooth Earbuds",
    price: 159.99,
    originalPrice: 229.99,
    rating: 4.5,
    reviews: 18742,
    image: "/api/placeholder/200/200",
    prime: true,
  },
  {
    id: "5",
    title: "Bose QuietComfort Ultra Earbuds with Spatial Audio",
    price: 299.00,
    rating: 4.3,
    reviews: 5621,
    image: "/api/placeholder/200/200",
    prime: false,
  },
  {
    id: "6",
    title: "JBL Tune 760NC Wireless Over-Ear Noise Cancelling Headphones",
    price: 79.95,
    originalPrice: 129.95,
    rating: 4.5,
    reviews: 32145,
    image: "/api/placeholder/200/200",
    prime: true,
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
      <span className="text-sm text-muted ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setProducts(mockProducts);
    setHasSearched(true);
    setIsSearching(false);
  };

  return (
    <div className="min-h-screen">
      {/* Search Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-6">
            <span className="gradient-text">Product Search</span>
          </h1>
          
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="flex-1 relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted"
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
                placeholder="Search Amazon products by keyword, ASIN, or URL..."
                className="w-full h-14 pl-12 pr-4 rounded-xl bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="px-8 h-14 rounded-xl bg-gradient-to-r from-primary to-purple-500 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {isSearching ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Searching...
                </span>
              ) : (
                "Search"
              )}
            </button>
          </form>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mt-4">
            <select className="px-4 py-2 rounded-lg bg-background border border-border text-sm focus:border-primary outline-none">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Home & Kitchen</option>
              <option>Clothing</option>
              <option>Books</option>
            </select>
            <select className="px-4 py-2 rounded-lg bg-background border border-border text-sm focus:border-primary outline-none">
              <option>Any Price</option>
              <option>Under $25</option>
              <option>$25 - $50</option>
              <option>$50 - $100</option>
              <option>$100 - $200</option>
              <option>$200+</option>
            </select>
            <select className="px-4 py-2 rounded-lg bg-background border border-border text-sm focus:border-primary outline-none">
              <option>Min. 4 Stars</option>
              <option>Min. 3 Stars</option>
              <option>Any Rating</option>
            </select>
            <label className="flex items-center gap-2 px-4 py-2 rounded-lg bg-background border border-border text-sm cursor-pointer hover:border-primary transition-colors">
              <input type="checkbox" className="rounded" />
              <span>Prime Only</span>
            </label>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!hasSearched ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-card flex items-center justify-center">
              <svg className="w-12 h-12 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-2">Search Amazon Products</h2>
            <p className="text-muted max-w-md mx-auto">
              Enter a keyword, product name, or ASIN to search millions of Amazon products.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted">
                Showing <span className="text-foreground font-medium">{products.length}</span> results for{" "}
                <span className="text-foreground font-medium">&quot;{searchQuery}&quot;</span>
              </p>
              <select className="px-4 py-2 rounded-lg bg-card border border-border text-sm focus:border-primary outline-none">
                <option>Sort: Best Match</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating: High to Low</option>
                <option>Reviews: Most</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all card-glow group"
                >
                  <div className="relative mb-4">
                    <div className="w-full h-48 bg-card-hover rounded-lg flex items-center justify-center">
                      <svg className="w-16 h-16 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    {product.prime && (
                      <span className="absolute top-2 left-2 px-2 py-1 rounded bg-blue-600 text-white text-xs font-medium">
                        Prime
                      </span>
                    )}
                    {product.originalPrice && (
                      <span className="absolute top-2 right-2 px-2 py-1 rounded bg-secondary text-white text-xs font-medium">
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                      </span>
                    )}
                  </div>

                  <h3 className="font-medium text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                    {product.title}
                  </h3>

                  <StarRating rating={product.rating} />
                  <p className="text-xs text-muted mt-1">{product.reviews.toLocaleString()} reviews</p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 py-2 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary hover:text-white transition-colors">
                      Track Price
                    </button>
                    <button className="p-2 rounded-lg bg-card-hover hover:bg-primary hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
