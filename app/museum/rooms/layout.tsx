import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Les Salles du Musée - Musée Virtuel",
  description: "Explorez toutes les salles thématiques du musée : Hall des Légendes, Tactiques & Évolutions, Objets Iconiques, Culture Supporters. Chaque salle raconte une partie unique de l'histoire de l'Olympique Bleu.",
}

export default function MuseumRoomsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

