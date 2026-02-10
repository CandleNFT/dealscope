"use client";

import { motion } from "framer-motion";

export function SkeletonCard() {
  return (
    <div className="bg-card/50 backdrop-blur-xl border border-white/5 rounded-2xl p-5 overflow-hidden">
      <div className="relative">
        {/* Image skeleton */}
        <div className="w-full h-48 rounded-xl bg-card-hover overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        {/* Badge skeleton */}
        <div className="absolute top-3 left-3 w-20 h-6 rounded-full bg-card-hover" />
      </div>
      
      {/* Title skeleton */}
      <div className="mt-4 space-y-2">
        <div className="h-4 bg-card-hover rounded-full w-full overflow-hidden">
          <motion.div
            className="h-full w-full bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
          />
        </div>
        <div className="h-4 bg-card-hover rounded-full w-3/4 overflow-hidden">
          <motion.div
            className="h-full w-full bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          />
        </div>
      </div>
      
      {/* Rating skeleton */}
      <div className="mt-3 flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-4 h-4 rounded bg-card-hover" />
        ))}
        <div className="ml-2 w-16 h-4 rounded bg-card-hover" />
      </div>
      
      {/* Price skeleton */}
      <div className="mt-4 flex items-baseline gap-2">
        <div className="h-8 w-24 bg-card-hover rounded overflow-hidden">
          <motion.div
            className="h-full w-full bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          />
        </div>
        <div className="h-4 w-16 bg-card-hover rounded" />
      </div>
      
      {/* Button skeleton */}
      <div className="mt-4 flex gap-2">
        <div className="flex-1 h-10 rounded-xl bg-card-hover" />
        <div className="w-10 h-10 rounded-xl bg-card-hover" />
      </div>
    </div>
  );
}

export function SearchSkeletons() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <SkeletonCard />
        </motion.div>
      ))}
    </div>
  );
}

export function TrackerSkeleton() {
  return (
    <div className="bg-card/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-4">
          <div className="h-6 bg-card-hover rounded w-3/4" />
          <div className="h-4 bg-card-hover rounded w-1/4" />
          <div className="grid grid-cols-4 gap-4 mt-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-3 bg-card-hover rounded w-1/2" />
                <div className="h-8 bg-card-hover rounded" />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-80 h-32 bg-card-hover rounded-xl" />
      </div>
    </div>
  );
}
