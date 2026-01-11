"use client"

import { Dumbbell } from "lucide-react"
import ComingSoonPage from "@/components/fan/coming-soon"

export default function FitnessPage() {
  return (
    <ComingSoonPage
      title="Fan Fitness Tracker"
      description="Entraînez-vous comme les pros avec des routines inspirées des joueurs"
      icon={<Dumbbell className="h-10 w-10 text-primary" />}
      features={[
        "Mode manuel: ajoutez courses, workouts, steps",
        "Mode capteurs: intégration Web APIs",
        "6 routines pro: cardio, force, mobilité, HIIT",
        "Tips personnalisés selon votre niveau",
        "Classement hebdomadaire anonyme",
        "Graphes de progression"
      ]}
    />
  )
}

