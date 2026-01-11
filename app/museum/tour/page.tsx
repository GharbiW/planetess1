"use client"

import { AppShell } from "@/components/fan/app-shell"
import { GuidedTourStepper } from "@/components/museum/guided-tour-stepper"
import { museumRepo } from "@/lib/museum/repo"
import { useEffect, useState } from "react"
import type { TourStep } from "@/types"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function MuseumTourPage() {
  const router = useRouter()
  const [tourOrder, setTourOrder] = useState<TourStep[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const order = museumRepo.getTourOrder()
    setTourOrder(order)
    setIsLoading(false)
  }, [])

  const handleComplete = () => {
    // Tour completed - could show a success message or redirect
    console.log('Tour completed!')
  }

  const handleExit = () => {
    router.push('/museum')
  }

  if (isLoading) {
    return (
      <AppShell>
        <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
          <div className="p-6 space-y-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </AppShell>
    )
  }

  if (tourOrder.length === 0) {
    return (
      <AppShell>
        <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
          <div className="p-6">
            <Link href="/museum">
              <Button variant="ghost" size="sm" className="mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour au musée
              </Button>
            </Link>
            <Card className="p-8 text-center border-0 shadow-md">
              <p className="text-muted-foreground">
                Aucune visite guidée disponible pour le moment.
              </p>
            </Card>
          </div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
          <div>
            <Link href="/museum">
              <Button variant="ghost" size="sm" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour au musée
              </Button>
            </Link>
            <h1 className="text-2xl font-bold mb-2">Visite Guidée</h1>
            <p className="text-muted-foreground">
              Laissez-vous guider à travers toutes les œuvres du musée. Explorez à votre rythme et découvrez l'histoire de l'Olympique Bleu.
            </p>
          </div>

          <GuidedTourStepper 
            tourOrder={tourOrder}
            onComplete={handleComplete}
            onExit={handleExit}
          />
        </div>
      </div>
    </AppShell>
  )
}

