"use client"

import { Camera } from "lucide-react"
import ComingSoonPage from "@/components/fan/coming-soon"

export default function ARPage() {
  return (
    <ComingSoonPage
      title="AR Fan Moments"
      description="Revivez les moments historiques en réalité augmentée"
      icon={<Camera className="h-10 w-10 text-primary" />}
      features={[
        "Accès caméra via getUserMedia",
        "Overlay 2D de moments légendaires",
        "5 moments mythiques à débloquer",
        "Déblocage par engagement: 3 défis = 1 moment",
        "Animations SVG/PNG synchronisées",
        "Capture screenshot (canvas export)",
        "Partage sur forums"
      ]}
    />
  )
}

