"use client"

import { useState } from "react"
import { CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { mercatoRepo } from "@/lib/mercato/repo"
import { useToast } from "@/hooks/use-toast"
import type { MercatoWindow, MercatoPlayer } from "@/types"

interface VoteButtonProps {
  window: MercatoWindow
  player: MercatoPlayer
  currentVote?: string | null
  onVoteSuccess?: () => void
}

export function VoteButton({ window: mercatoWindow, player, currentVote, onVoteSuccess }: VoteButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isVoting, setIsVoting] = useState(false)
  const { toast } = useToast()

  const isCurrentVote = currentVote === player.id
  const canVote = mercatoWindow.status === 'live'

  const handleVote = async () => {
    setIsVoting(true)
    
    const result = mercatoRepo.saveUserVote(mercatoWindow.id, player.id)
    
    setIsVoting(false)
    setIsOpen(false)
    
    if (result.success) {
      toast({
        title: isCurrentVote ? "Vote confirmé" : "Vote enregistré",
        description: isCurrentVote 
          ? `Vous votez toujours pour ${player.name}`
          : `Votre vote pour ${player.name} a été enregistré`,
      })
      onVoteSuccess?.()
      
      // Trigger global update event
      // Use globalThis.window to avoid shadowing issues
      const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
      if (globalWindow) {
        globalWindow.dispatchEvent(new Event('mercatoVoteUpdated'))
      }
    } else {
      toast({
        title: "Erreur",
        description: result.message || "Impossible d'enregistrer le vote",
        variant: "destructive"
      })
    }
  }

  if (!canVote) {
    return (
      <Button disabled className="w-full rounded-xl">
        {mercatoWindow.status === 'upcoming' ? "Mercato pas encore ouvert" : "Mercato fermé"}
      </Button>
    )
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button
          variant={isCurrentVote ? "default" : "outline"}
          className="w-full rounded-xl"
          size="lg"
        >
          {isCurrentVote ? (
            <>
              <CheckCircle className="mr-2 h-4 w-4" />
              Votre vote actuel
            </>
          ) : (
            "Voter pour ce joueur"
          )}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="rounded-xl">
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isCurrentVote ? "Confirmer votre vote" : "Voter pour ce joueur"}
          </AlertDialogTitle>
          <AlertDialogDescription className="space-y-2">
            <p>
              Vous allez voter pour <strong>{player.name}</strong> pour le {mercatoWindow.name}.
            </p>
            <p className="text-sm text-muted-foreground">
              Vous pouvez modifier votre vote à tout moment avant la fin du mercato (dans un délai minimum de 30 secondes entre chaque changement).
            </p>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-xl">Annuler</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleVote}
            disabled={isVoting}
            className="rounded-xl"
          >
            {isVoting ? "Enregistrement..." : isCurrentVote ? "Confirmer" : "Voter"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

