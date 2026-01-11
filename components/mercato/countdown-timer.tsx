"use client"

import { useState, useEffect } from "react"
import { Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { MercatoWindow, MercatoStatus } from "@/types"

interface CountdownTimerProps {
  window: MercatoWindow
  className?: string
}

export function CountdownTimer({ window, className }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number
    hours: number
    minutes: number
    seconds: number
    status: MercatoStatus
    message: string
  } | null>(null)

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      const start = new Date(window.startAt)
      const end = new Date(window.endAt)
      
      let targetDate: Date
      let status: MercatoStatus
      let message: string
      
      if (now < start) {
        targetDate = start
        status = 'upcoming'
        message = "Le mercato ouvre dans"
      } else if (now >= start && now <= end) {
        targetDate = end
        status = 'live'
        message = "Le mercato se termine dans"
      } else {
        status = 'closed'
        message = "Le mercato est fermé"
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          status,
          message
        })
        return
      }
      
      const difference = targetDate.getTime() - now.getTime()
      
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)
        
        setTimeLeft({ days, hours, minutes, seconds, status, message })
      } else {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          status: 'closed',
          message: "Le mercato est fermé"
        })
      }
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)
    
    return () => clearInterval(interval)
  }, [window])

  if (!timeLeft) {
    return (
      <Card className={`border-0 shadow-md ${className}`}>
        <CardContent className="p-4">
          <div className="flex items-center justify-center gap-2">
            <Clock className="h-5 w-5 animate-spin text-muted-foreground" />
            <span className="text-muted-foreground">Calcul en cours...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (timeLeft.status === 'closed') {
    return (
      <Card className={`border-0 shadow-md ${className}`}>
        <CardContent className="p-4 text-center">
          <Badge variant="secondary" className="mb-2">
            Fermé
          </Badge>
          <p className="text-sm text-muted-foreground">{timeLeft.message}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={`border-0 shadow-md ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <p className="text-sm font-semibold">{timeLeft.message}</p>
          </div>
          <Badge variant={timeLeft.status === 'live' ? 'default' : 'secondary'}>
            {timeLeft.status === 'live' ? 'En cours' : 'À venir'}
          </Badge>
        </div>
        
        <div className="grid grid-cols-4 gap-2">
          <div className="text-center p-3 rounded-lg bg-secondary">
            <p className="text-2xl font-bold">{String(timeLeft.days).padStart(2, '0')}</p>
            <p className="text-xs text-muted-foreground">Jours</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary">
            <p className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</p>
            <p className="text-xs text-muted-foreground">Heures</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary">
            <p className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</p>
            <p className="text-xs text-muted-foreground">Minutes</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-secondary">
            <p className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</p>
            <p className="text-xs text-muted-foreground">Secondes</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


