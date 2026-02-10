"use client";

import { useState } from "react";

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

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-yellow-400" : "text-gray-600"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm text-gray-400 ml-1">{rating?.toFixed(1) || 'N/A'}</span>
    </div>
  );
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
    <div className="min-h-screen">
      {/* Search Header */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Product Search</span>
          </h1>
          
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="flex-1 relative">
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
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
                className="w-full h-14 pl-12 pr-4 rounded-xl bg-gray-800 border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all text-white"
              />
            </div>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Brand filter (optional)"
              className="w-48 h-14 px-4 rounded-xl bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none text-white"
            />
            <button
              type="submit"
              disabled={isSearching}
              className="px-8 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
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

          {isSearching && searchStatus && (
            <div className="mt-4 flex items-center gap-2 text-blue-400">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span>{searchStatus}</span>
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 mb-6 text-red-400">
            {error}
          </div>
        )}

        {!hasSearched ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-2 text-white">Search Amazon Products</h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Enter a keyword to search millions of Amazon products with real prices, ratings, and sales data.
            </p>
            <p className="text-gray-500 text-sm mt-4">
              Powered by BrowserAct • Real-time data • No hallucinations
            </p>
          </div>
        ) : isSearching ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
              <svg className="animate-spin w-12 h-12 text-blue-500" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-2 text-white">Searching Amazon...</h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Scanning real Amazon pages. This takes about 2 minutes.
            </p>
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-400">
                Found <span className="text-white font-medium">{products.length}</span> results for{" "}
                <span className="text-white font-medium">&quot;{searchQuery}&quot;</span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <div
                  key={index}
                  className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-blue-500/50 transition-all group"
                >
                  <div className="relative mb-4">
                    <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center">
                      <span className="text-4xl">📦</span>
                    </div>
                    {product.is_best_seller && (
                      <span className="absolute top-2 left-2 px-2 py-1 rounded bg-orange-500 text-white text-xs font-medium">
                        Best Seller
                      </span>
                    )}
                    {product.list_price && product.list_price > product.current_price && (
                      <span className="absolute top-2 right-2 px-2 py-1 rounded bg-green-500 text-white text-xs font-medium">
                        {Math.round((1 - product.current_price / product.list_price) * 100)}% OFF
                      </span>
                    )}
                  </div>

                  <a 
                    href={product.product_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-medium text-sm line-clamp-2 mb-2 text-white hover:text-blue-400 transition-colors"
                  >
                    {product.product_title}
                  </a>

                  <StarRating rating={product.rating_score} />
                  <p className="text-xs text-gray-500 mt-1">
                    {product.review_count?.toLocaleString() || 0} reviews
                    {product.monthly_sales && ` • ${product.monthly_sales}+ sold/mo`}
                  </p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white">${product.current_price?.toFixed(2) || 'N/A'}</span>
                    {product.list_price && product.list_price > product.current_price && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.list_price.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {product.delivery_info && (
                    <p className="text-xs text-gray-500 mt-2 line-clamp-1">{product.delivery_info}</p>
                  )}

                  <div className="mt-4 flex gap-2">
                    <a 
                      href={product.product_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-lg bg-blue-500/10 text-blue-400 font-medium hover:bg-blue-500 hover:text-white transition-colors text-center text-sm"
                    >
                      View on Amazon
                    </a>
                    <button className="p-2 rounded-lg bg-gray-800 hover:bg-purple-500 hover:text-white transition-colors text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
              <span className="text-4xl">🔍</span>
            </div>
            <h2 className="text-2xl font-semibold mb-2 text-white">No Results Found</h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Try a different search term or remove the brand filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
