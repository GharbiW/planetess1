import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Visite Guidée - Musée Virtuel",
  description: "Laissez-vous guider à travers toutes les œuvres du musée. Découvrez l'histoire complète de l'Olympique Bleu avec notre visite guidée interactive.",
}

export default function MuseumTourLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

