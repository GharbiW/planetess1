import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Musée Virtuel - Olympique Bleu",
  description: "Explorez 100 ans d'histoire de l'Olympique Bleu à travers des salles interactives, des objets légendaires et des expositions captivantes. Découvrez l'histoire du club dans notre musée sportif virtuel.",
  openGraph: {
    title: "Musée Virtuel - Olympique Bleu",
    description: "Explorez 100 ans d'histoire de l'Olympique Bleu",
    type: "website",
  },
}

export default function MuseumLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

