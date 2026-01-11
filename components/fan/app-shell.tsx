"use client"

import { ReactNode } from "react"

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  // Simplified AppShell - just renders children without side menu
  // The main MenuDrawer is already available in the header via PageHeader component
  return <div className="min-h-screen bg-background">{children}</div>
}

