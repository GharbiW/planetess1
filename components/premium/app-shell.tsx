"use client"

import { ReactNode } from "react"
import { motion } from "framer-motion"
import { pageTransition } from "@/lib/animations"

interface AppShellProps {
  children: ReactNode
  className?: string
  noPadding?: boolean
}

export function AppShell({ children, className = "", noPadding = false }: AppShellProps) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
      className={`min-h-screen surface-base ${noPadding ? "" : "pb-24"} ${className}`}
    >
      {children}
    </motion.div>
  )
}

