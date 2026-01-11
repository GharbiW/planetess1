"use client"

import { BookOpen } from "lucide-react"
import ComingSoonPage from "@/components/fan/coming-soon"

export default function DeepDivePage() {
  return (
    <ComingSoonPage
      title="Historical Deep Dive"
      description="Explorez l'histoire du club avec timeline interactive et IA"
      icon={<BookOpen className="h-10 w-10 text-primary" />}
      features={[
        "Timeline interactive: exhibits + matchs + événements",
        "Recherche par tags, années, catégories",
        "Mode 'Explique-moi': IA répond à vos questions",
        "Sources citées (exhibits/matchs) avec liens",
        "Contribution fans: proposer des anecdotes",
        "Validation communautaire + badges",
        "Export timeline en PDF"
      ]}
    />
  )
}

