"use client";

import { motion } from "framer-motion";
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

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const discount = product.list_price && product.list_price > product.current_price
    ? Math.round((1 - product.current_price / product.list_price) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative"
    >
      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={{ scale: isHovered ? 1.05 : 1 }}
      />
      
      <div className="relative bg-card/60 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 group-hover:border-purple-500/30 group-hover:bg-card/80">
        {/* Image container */}
        <div className="relative p-4 pb-0">
          <motion.div 
            className="relative w-full h-48 bg-gradient-to-br from-card-hover to-card rounded-xl flex items-center justify-center overflow-hidden"
            whileHover={{ scale: 1.02 }}
          >
            <motion.span 
              className="text-6xl"
              animate={{ 
                y: isHovered ? -5 : 0,
                scale: isHovered ? 1.1 : 1 
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              📦
            </motion.span>
            
            {/* Shine effect on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full"
              animate={{ translateX: isHovered ? "100%" : "-100%" }}
              transition={{ duration: 0.6 }}
            />
          </motion.div>
          
          {/* Badges */}
          <div className="absolute top-6 left-6 flex flex-col gap-2">
            {product.is_best_seller && (
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold shadow-lg shadow-orange-500/30"
              >
                🏆 Best Seller
              </motion.span>
            )}
            {discount > 0 && (
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="px-3 py-1 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold shadow-lg shadow-green-500/30"
              >
                {discount}% OFF
              </motion.span>
            )}
          </div>
        </div>
        
        {/* Content */}
        <div className="p-5">
          <a 
            href={product.product_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block"
          >
            <h3 className="font-semibold text-sm line-clamp-2 text-foreground/90 group-hover:text-white transition-colors mb-3">
              {product.product_title}
            </h3>
          </a>
          
          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <motion.svg
                  key={star}
                  className={`w-4 h-4 ${star <= Math.round(product.rating_score) ? "text-yellow-400" : "text-gray-600"}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  whileHover={{ scale: 1.2 }}
                  style={{ filter: star <= Math.round(product.rating_score) ? "drop-shadow(0 0 4px rgba(251, 191, 36, 0.5))" : "none" }}
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </motion.svg>
              ))}
            </div>
            <span className="text-sm text-muted">{product.rating_score?.toFixed(1) || 'N/A'}</span>
          </div>
          
          <p className="text-xs text-muted mb-4">
            {product.review_count?.toLocaleString() || 0} reviews
            {product.monthly_sales && (
              <span className="text-purple-400"> • {product.monthly_sales}+ sold/mo</span>
            )}
          </p>
          
          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <motion.span 
              className="text-2xl font-bold text-white"
              key={product.current_price}
              initial={{ scale: 1.2, color: "#8b5cf6" }}
              animate={{ scale: 1, color: "#ffffff" }}
            >
              ${product.current_price?.toFixed(2) || 'N/A'}
            </motion.span>
            {product.list_price && product.list_price > product.current_price && (
              <span className="text-sm text-muted line-through">
                ${product.list_price.toFixed(2)}
              </span>
            )}
          </div>
          
          {product.delivery_info && (
            <p className="text-xs text-muted mb-4 line-clamp-1">{product.delivery_info}</p>
          )}
          
          {/* Actions */}
          <div className="flex gap-2">
            <motion.a 
              href={product.product_url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium text-center text-sm transition-all hover:shadow-lg hover:shadow-purple-500/30"
            >
              View Deal
            </motion.a>
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-purple-500/20 hover:border-purple-500/50 transition-all text-muted hover:text-purple-400"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
