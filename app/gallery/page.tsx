"use client"

import { Palette } from "lucide-react"
import ComingSoonPage from "@/components/fan/coming-soon"

export default function GalleryPage() {
  return (
    <ComingSoonPage
      title="Collaborative Fan Art Gallery"
      description="Partagez vos créations et votez pour les meilleures œuvres"
      icon={<Palette className="h-10 w-10 text-primary" />}
      features={[
        "Upload d'images (base64 local ou URL)",
        "3 posts seed: portraits, designs, photos",
        "Mode co-edit: commentaires + remix",
        "IA: suggestions de thèmes basées sur l'actualité",
        "Vote communautaire: top du jour/semaine",
        "Filtrage automatique contenu inapproprié"
      ]}
    />
  )
}

