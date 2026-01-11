"use client"

import { useState } from "react"
import { Share2, Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { MercatoWindow, VoteTally } from "@/types"
import { mercatoRepo } from "@/lib/mercato/repo"
import { useToast } from "@/hooks/use-toast"

interface ShareResultsProps {
  window: MercatoWindow
  top3: VoteTally[]
}

export function ShareResults({ window: mercatoWindow, top3 }: ShareResultsProps) {
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const getShareText = () => {
    const players = top3.map((item, index) => {
      const player = mercatoRepo.getPlayer(item.playerId)
      return `${index + 1}. ${player?.name || 'Inconnu'} (${item.votes.toLocaleString()} votes, ${item.percentage.toFixed(1)}%)`
    }).join('\n')

    return `🎯 Résultats du Mercato Vote - ${mercatoWindow.name} - Olympique Bleu

Top 3 des joueurs plébiscités par la communauté:
${players}

Découvrez les résultats complets et votez pour le prochain mercato!

#OlympiqueBleu #MercatoVote`
  }

  const handleCopy = async () => {
    const text = getShareText()
    
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      toast({
        title: "Copié!",
        description: "Le texte a été copié dans le presse-papiers",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de copier le texte",
        variant: "destructive"
      })
    }
  }

  const handleShare = async () => {
    const text = getShareText()
    const url = typeof window !== 'undefined' ? `${window.location.origin}/mercato/results/${mercatoWindow.id}` : ''
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Résultats Mercato Vote - ${mercatoWindow.name}`,
          text: text,
          url: url
        })
      } catch (error) {
        // User cancelled or error
        console.error('Error sharing:', error)
      }
    } else {
      // Fallback to copy
      handleCopy()
    }
  }

  return (
    <Card className="border-0 shadow-md">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Share2 className="h-5 w-5" />
          Partager les résultats
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 rounded-lg bg-muted/50">
          <p className="text-sm whitespace-pre-wrap font-mono">
            {getShareText()}
          </p>
        </div>
        
        <div className="flex gap-3">
          <Button
            onClick={handleShare}
            className="flex-1 rounded-xl"
            variant="default"
          >
            <Share2 className="mr-2 h-4 w-4" />
            Partager
          </Button>
          <Button
            onClick={handleCopy}
            className="flex-1 rounded-xl"
            variant="outline"
          >
            {copied ? (
              <>
                <Check className="mr-2 h-4 w-4" />
                Copié!
              </>
            ) : (
              <>
                <Copy className="mr-2 h-4 w-4" />
                Copier
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

