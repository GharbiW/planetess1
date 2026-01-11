"use client"

import { MessageSquare } from "lucide-react"
import ComingSoonPage from "@/components/fan/coming-soon"

export default function ForumsPage() {
  return (
    <ComingSoonPage
      title="Fan Voice Forums"
      description="Discutez tactiques, mercato et culture avec la communauté"
      icon={<MessageSquare className="h-10 w-10 text-primary" />}
      features={[
        "Forums par thème: tactique, mercato, histoire, culture",
        "Modération IA anti-toxicité avec suggestions de reformulation",
        "Système de votes (upvote) et sondages",
        "Voice rooms (structure prête, à activer)",
        "Seed de 8 posts initiaux",
        "Badges pour contributeurs actifs"
      ]}
    />
  )
}

