import { Skeleton } from "@/components/ui/skeleton"
import { AppShell } from "@/components/fan/app-shell"
import { Card } from "@/components/ui/card"

export default function ExhibitLoading() {
  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-6">
          <Skeleton className="h-10 w-48 mb-4" />
        </div>

        {/* Hero Image Skeleton */}
        <div className="relative h-64 mb-6">
          <Skeleton className="h-full w-full" />
        </div>

        {/* Content Skeleton */}
        <div className="px-6 space-y-6">
          <Card className="p-6 border-0 shadow-md">
            <Skeleton className="h-6 w-32 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4" />
          </Card>

          <Card className="p-6 border-0 shadow-md">
            <Skeleton className="h-6 w-32 mb-4" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-28" />
            </div>
          </Card>

          <Card className="p-6 border-0 shadow-md">
            <Skeleton className="h-6 w-40 mb-4" />
            <Skeleton className="h-24 w-full" />
          </Card>
        </div>
      </div>
    </AppShell>
  )
}

