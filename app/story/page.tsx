"use client"

import { BookOpen } from "lucide-react"
import ComingSoonPage from "@/components/fan/coming-soon"

export default function StoryPage() {
  return (
    <ComingSoonPage
      title="Story Mode"
      description="Revivez les moments légendaires du club à travers des chapitres interactifs"
      icon={<BookOpen className="h-10 w-10 text-primary" />}
      features={[
        "Chapitres basés sur les 5 matchs mythiques",
        "Choix multiples qui influencent l'histoire",
        "Système de conséquences et déblocage de badges",
        "Génération de variations par IA",
        "Mode immersif style Netflix interactive"
      ]}
    />
  )
}

