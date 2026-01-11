"use client"

import { useState } from "react"
import { Heart, Euro, MessageSquare, User, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { donationRepo } from "@/lib/mercato/donationRepo"
import { useToast } from "@/hooks/use-toast"
import type { MercatoWindow, MercatoPlayer } from "@/types"

interface DonationFormProps {
  window: MercatoWindow
  selectedPlayer?: MercatoPlayer | null
  onDonationSuccess?: () => void
}

const QUICK_AMOUNTS = [10, 25, 50, 100, 250, 500, 1000]

export function DonationForm({ window, selectedPlayer, onDonationSuccess }: DonationFormProps) {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState<string>("")
  const [customAmount, setCustomAmount] = useState<string>("")
  const [userName, setUserName] = useState<string>("")
  const [message, setMessage] = useState<string>("")
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const canDonate = window.status === 'live'

  const handleQuickAmount = (value: number) => {
    setAmount(value.toString())
    setCustomAmount("")
  }

  const handleCustomAmount = (value: string) => {
    setCustomAmount(value)
    setAmount("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const donationAmount = customAmount ? parseFloat(customAmount) : parseFloat(amount)
    
    if (!donationAmount || donationAmount <= 0) {
      toast({
        title: "Montant invalide",
        description: "Veuillez sélectionner ou saisir un montant valide",
        variant: "destructive"
      })
      return
    }

    setIsSubmitting(true)
    
    const result = donationRepo.addDonation(window.id, donationAmount, {
      userName: userName || undefined,
      playerId: selectedPlayer?.id,
      message: message || undefined,
      isAnonymous
    })
    
    setIsSubmitting(false)
    
    if (result.success) {
      toast({
        title: "Merci pour votre don!",
        description: `Vous avez contribué ${donationAmount.toLocaleString('fr-FR')}€ ${selectedPlayer ? `pour ${selectedPlayer.name}` : ''}`,
      })
      
      // Reset form
      setAmount("")
      setCustomAmount("")
      setUserName("")
      setMessage("")
      setIsAnonymous(false)
      setOpen(false)
      
      onDonationSuccess?.()
    } else {
      toast({
        title: "Erreur",
        description: result.message || "Impossible d'enregistrer le don",
        variant: "destructive"
      })
    }
  }

  if (!canDonate) {
    return (
      <Card className="border-0 shadow-md">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">
            {window.status === 'upcoming' 
              ? "Les dons seront ouverts au début du mercato" 
              : "Le mercato est fermé, les dons ne sont plus acceptés"}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full rounded-xl" size="lg" variant="default">
          <Heart className="mr-2 h-5 w-5" />
          Contribuer au financement
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-xl max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Faire un don
          </DialogTitle>
          <DialogDescription>
            Aidez l'Olympique Bleu à recruter {selectedPlayer ? selectedPlayer.name : 'vos joueurs favoris'}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {selectedPlayer && (
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <p className="text-sm font-semibold mb-1">Don pour:</p>
              <p className="text-sm text-muted-foreground">{selectedPlayer.name}</p>
            </div>
          )}

          {/* Quick Amount Buttons */}
          <div className="space-y-2">
            <Label>Montant du don (€)</Label>
            <div className="grid grid-cols-4 gap-2">
              {QUICK_AMOUNTS.map((value) => (
                <Button
                  key={value}
                  type="button"
                  variant={amount === value.toString() ? "default" : "outline"}
                  size="sm"
                  className="rounded-lg"
                  onClick={() => handleQuickAmount(value)}
                >
                  {value}€
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div className="space-y-2">
            <Label htmlFor="custom-amount">Ou saisir un montant personnalisé</Label>
            <div className="relative">
              <Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="custom-amount"
                type="number"
                placeholder="0"
                min="1"
                max="100000"
                step="0.01"
                value={customAmount}
                onChange={(e) => handleCustomAmount(e.target.value)}
                className="pl-10 rounded-lg"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Montant minimum: 1€ • Maximum: 100,000€
            </p>
          </div>

          {/* User Name */}
          <div className="space-y-2">
            <Label htmlFor="user-name">Nom (optionnel)</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="user-name"
                type="text"
                placeholder="Votre nom ou pseudo"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="pl-10 rounded-lg"
                disabled={isAnonymous}
              />
            </div>
          </div>

          {/* Anonymous Switch */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
            <div className="flex items-center gap-2">
              {isAnonymous ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
              <Label htmlFor="anonymous" className="text-sm cursor-pointer">
                Don anonyme
              </Label>
            </div>
            <Switch
              id="anonymous"
              checked={isAnonymous}
              onCheckedChange={setIsAnonymous}
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Message (optionnel)</Label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Textarea
                id="message"
                placeholder="Laissez un message d'encouragement..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="pl-10 rounded-lg min-h-[80px]"
                maxLength={200}
              />
            </div>
            <p className="text-xs text-muted-foreground text-right">
              {message.length}/200 caractères
            </p>
          </div>

          {/* Total Preview */}
          {(amount || customAmount) && (
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Votre contribution:</span>
                  <Badge variant="default" className="text-lg px-3 py-1">
                    {(customAmount ? parseFloat(customAmount) : parseFloat(amount || "0")).toLocaleString('fr-FR')}€
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="rounded-xl"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || (!amount && !customAmount)}
              className="rounded-xl"
            >
              {isSubmitting ? "Traitement..." : "Confirmer le don"}
            </Button>
          </DialogFooter>
        </form>

        <div className="pt-4 border-t">
          <p className="text-xs text-muted-foreground text-center">
            <strong>Note:</strong> Ceci est une simulation. Aucun paiement réel ne sera effectué.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}


