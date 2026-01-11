"use client"

import { Gamepad2 } from "lucide-react"
import ComingSoonPage from "@/components/fan/coming-soon"

export default function SimulatorPage() {
  return (
    <ComingSoonPage
      title="Match Simulator DIY"
      description="Créez et simulez vos propres matchs avec des tactiques personnalisées"
      icon={<Gamepad2 className="h-10 w-10 text-primary" />}
      features={[
        "Choisissez équipe A vs équipe B (8 joueurs fictifs)",
        "Sélectionnez les tactiques: 4-3-3, 4-4-2, 3-5-2, etc.",
        "Simulation réaliste basée sur les stats des joueurs",
        "Événements clés: buts, cartons, substitutions",
        "Partage automatique dans les forums",
        "Statistiques détaillées du match"
      ]}
    />
  )
}

