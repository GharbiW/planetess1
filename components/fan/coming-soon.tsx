"use client"

import { Construction, ArrowLeft } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AppShell } from "@/components/fan/app-shell"

interface ComingSoonPageProps {
  title: string
  description: string
  icon: React.ReactNode
  features: string[]
}

export default function ComingSoonPage({ title, description, icon, features }: ComingSoonPageProps) {
  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-6">
          <Link href="/home">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Button>
          </Link>
          
          <div className="max-w-2xl mx-auto text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10">
              {icon}
            </div>
            
            <h1 className="text-3xl font-bold mb-3">{title}</h1>
            <p className="text-lg text-muted-foreground mb-8">{description}</p>
            
            <Card className="p-8 border-0 shadow-lg mb-8">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Construction className="h-8 w-8 text-amber-500" />
                <h2 className="text-xl font-bold">En cours de développement</h2>
              </div>
              
              <p className="text-muted-foreground mb-6">
                Ce module sera bientôt disponible avec les fonctionnalités suivantes:
              </p>
              
              <div className="space-y-2 text-left max-w-md mx-auto">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-sm">{feature}</p>
                  </div>
                ))}
              </div>
            </Card>
            
            <p className="text-sm text-muted-foreground">
              En attendant, explorez le musée virtuel et complétez les défis quotidiens pour gagner des points!
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

