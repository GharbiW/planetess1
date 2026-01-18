"use client"

import { motion } from "framer-motion"
import { shimmer } from "@/lib/animations"

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div className={`relative overflow-hidden bg-muted rounded ${className}`}>
      <motion.div
        variants={shimmer}
        initial="initial"
        animate="animate"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
      />
    </div>
  )
}

export function MatchCardSkeleton() {
  return (
    <div className="premium-card rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-16" />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col items-center gap-2 flex-1">
          <Skeleton className="h-12 w-12 rounded-xl" />
          <Skeleton className="h-3 w-16" />
        </div>
        <div className="flex flex-col items-center gap-2 px-4">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-3 w-10" />
        </div>
        <div className="flex flex-col items-center gap-2 flex-1">
          <Skeleton className="h-12 w-12 rounded-xl" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
      <div className="flex justify-center">
        <Skeleton className="h-3 w-32" />
      </div>
    </div>
  )
}

export function NewsCardSkeleton() {
  return (
    <div className="premium-card rounded-xl overflow-hidden">
      <Skeleton className="h-40 w-full rounded-none" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3">
            <Skeleton className="h-3 w-12" />
            <Skeleton className="h-3 w-8" />
          </div>
          <Skeleton className="h-4 w-4 rounded" />
        </div>
      </div>
    </div>
  )
}

export function KpiCardSkeleton() {
  return (
    <div className="premium-card rounded-xl p-4 space-y-3">
      <Skeleton className="h-10 w-10 rounded-lg" />
      <Skeleton className="h-6 w-16" />
      <Skeleton className="h-3 w-24" />
    </div>
  )
}

export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 premium-card rounded-xl">
          <Skeleton className="h-12 w-12 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
}

