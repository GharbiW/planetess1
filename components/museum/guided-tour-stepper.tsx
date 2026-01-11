"use client"

import { useState, useEffect } from 'react'
import type { TourStep, TourProgress } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { ExhibitCard } from './exhibit-card'
import { RoomCard } from './room-card'
import { dataRepo } from '@/lib/repo/data'
import { STORAGE_KEYS } from '@/types'
import { ChevronLeft, ChevronRight, SkipForward, X, CheckCircle2, Copy, Share2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface GuidedTourStepperProps {
  tourOrder: TourStep[]
  onComplete?: () => void
  onExit?: () => void
}

export function GuidedTourStepper({ tourOrder, onComplete, onExit }: GuidedTourStepperProps) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState<TourProgress | null>(null)
  const [isCompleted, setIsCompleted] = useState(false)

  // Load progress from localStorage on mount
  useEffect(() => {
    if (typeof window === 'undefined') return

    const savedProgress = localStorage.getItem(STORAGE_KEYS.MUSEUM_TOUR_PROGRESS)
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress) as TourProgress
        // Find the step index
        const stepIndex = tourOrder.findIndex(
          step => step.roomId === parsed.currentRoomId && step.exhibitId === parsed.currentExhibitId
        )
        if (stepIndex >= 0) {
          setCurrentStep(stepIndex)
        }
        setProgress(parsed)
      } catch (error) {
        console.error('Error loading tour progress:', error)
      }
    } else {
      // Initialize progress
      const initialProgress: TourProgress = {
        currentStep: 0,
        currentRoomId: tourOrder[0]?.roomId || null,
        currentExhibitId: tourOrder[0]?.exhibitId || null,
        completedExhibits: [],
        lastVisitedAt: new Date().toISOString()
      }
      setProgress(initialProgress)
    }
  }, [tourOrder])

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    if (!progress || typeof window === 'undefined') return

    const updatedProgress: TourProgress = {
      ...progress,
      currentStep,
      currentRoomId: tourOrder[currentStep]?.roomId || null,
      currentExhibitId: tourOrder[currentStep]?.exhibitId || null,
      lastVisitedAt: new Date().toISOString()
    }

    localStorage.setItem(STORAGE_KEYS.MUSEUM_TOUR_PROGRESS, JSON.stringify(updatedProgress))
    setProgress(updatedProgress)
  }, [currentStep, tourOrder])

  const step = tourOrder[currentStep]
  const totalSteps = tourOrder.length
  const progressPercent = ((currentStep + 1) / totalSteps) * 100

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
      
      // Mark current exhibit as completed
      if (step && progress) {
        const updatedCompleted = [...progress.completedExhibits]
        if (!updatedCompleted.includes(step.exhibitId)) {
          updatedCompleted.push(step.exhibitId)
          setProgress({
            ...progress,
            completedExhibits: updatedCompleted
          })
        }
      }
    } else {
      handleComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkipToRoom = (roomId: string) => {
    const roomStepIndex = tourOrder.findIndex(s => s.roomId === roomId)
    if (roomStepIndex >= 0) {
      setCurrentStep(roomStepIndex)
    }
  }

  const handleComplete = () => {
    setIsCompleted(true)
    if (progress) {
      const finalProgress: TourProgress = {
        ...progress,
        currentStep: totalSteps - 1,
        lastVisitedAt: new Date().toISOString()
      }
      localStorage.setItem(STORAGE_KEYS.MUSEUM_TOUR_PROGRESS, JSON.stringify(finalProgress))
    }
    onComplete?.()
  }

  const handleExit = () => {
    onExit?.()
    router.push('/museum')
  }

  const handleShare = async () => {
    const exhibit = dataRepo.getExhibit(step.exhibitId)
    if (exhibit && navigator.share) {
      try {
        await navigator.share({
          title: `Découvrez ${exhibit.title} au Musée Virtuel Olympique Bleu`,
          text: exhibit.shortDesc,
          url: `${window.location.origin}/museum/exhibits/${exhibit.id}`
        })
      } catch (error) {
        console.error('Error sharing:', error)
      }
    } else if (exhibit) {
      // Fallback: copy to clipboard
      const text = `Découvrez ${exhibit.title} au Musée Virtuel Olympique Bleu\n${exhibit.shortDesc}\n${window.location.origin}/museum/exhibits/${exhibit.id}`
      await navigator.clipboard.writeText(text)
      alert('Lien copié dans le presse-papiers!')
    }
  }

  if (isCompleted) {
    return (
      <Card className="border-0 shadow-xl max-w-2xl mx-auto">
        <CardHeader className="text-center pb-4">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
            <CheckCircle2 className="h-8 w-8 text-green-500" />
          </div>
          <CardTitle className="text-2xl">Visite guidée terminée!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-muted-foreground">
            Félicitations! Vous avez exploré toutes les œuvres du musée. Merci d'avoir découvert l'histoire de l'Olympique Bleu avec nous.
          </p>
          
          {step && (() => {
            const exhibit = dataRepo.getExhibit(step.exhibitId)
            if (!exhibit) return null
            
            return (
              <div className="space-y-3">
                <p className="font-semibold">Partagez votre œuvre favorite :</p>
                <div className="flex gap-3 justify-center">
                  <Button onClick={handleShare} variant="outline" className="rounded-xl">
                    <Share2 className="mr-2 h-4 w-4" />
                    Partager
                  </Button>
                  <Button 
                    onClick={() => router.push(`/museum/exhibits/${exhibit.id}`)}
                    className="rounded-xl"
                  >
                    Voir l'œuvre
                  </Button>
                </div>
              </div>
            )
          })()}

          <div className="pt-4">
            <Button onClick={handleExit} variant="ghost" className="rounded-xl">
              Retour au musée
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!step) {
    return (
      <Card className="border-0 shadow-md">
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Aucune étape disponible pour cette visite guidée.</p>
        </CardContent>
      </Card>
    )
  }

  const exhibit = dataRepo.getExhibit(step.exhibitId)
  const room = dataRepo.getMuseumRoom(step.roomId)
  const roomExhibits = dataRepo.getExhibitsByRoom(step.roomId)
  const allRooms = dataRepo.getMuseumRooms()

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">Étape {currentStep + 1} sur {totalSteps}</span>
            <Badge variant="secondary">{Math.round(progressPercent)}%</Badge>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </CardContent>
      </Card>

      {/* Current Room Context */}
      {room && (
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Salle : {room.title}</CardTitle>
            <p className="text-sm text-muted-foreground">{room.description}</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {allRooms.map(r => (
                <Button
                  key={r.id}
                  variant={r.id === room.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleSkipToRoom(r.id)}
                  className="rounded-lg"
                >
                  {r.title}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Exhibit Spotlight */}
      {exhibit && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Œuvre du moment</h2>
          <div className="max-w-md">
            <ExhibitCard exhibit={exhibit} variant="full" showTrivia />
          </div>
        </div>
      )}

      {/* Navigation Controls */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-3">
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              variant="outline"
              className="rounded-xl"
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Précédent
            </Button>

            <div className="flex gap-2">
              <Button
                onClick={handleExit}
                variant="ghost"
                size="sm"
                className="rounded-xl"
              >
                <X className="mr-2 h-4 w-4" />
                Quitter
              </Button>
              {currentStep < totalSteps - 1 && (
                <Button
                  onClick={() => handleSkipToRoom(tourOrder[currentStep + 1].roomId)}
                  variant="outline"
                  size="sm"
                  className="rounded-xl"
                >
                  <SkipForward className="mr-2 h-4 w-4" />
                  Salle suivante
                </Button>
              )}
            </div>

            <Button
              onClick={handleNext}
              disabled={currentStep >= totalSteps - 1}
              className="rounded-xl"
            >
              Suivant
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

