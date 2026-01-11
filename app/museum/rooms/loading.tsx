import { Skeleton } from "@/components/ui/skeleton"
import { AppShell } from "@/components/fan/app-shell"
import { Card } from "@/components/ui/card"

export default function RoomsLoading() {
  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-6 text-center">
          <Skeleton className="h-8 w-64 mx-auto mb-2" />
          <Skeleton className="h-4 w-96 mx-auto" />
        </div>

        <div className="px-4 space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-6 border-0 shadow-md">
              <Skeleton className="h-6 w-48 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

