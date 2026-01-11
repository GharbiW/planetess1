import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mercato Vote - Olympique Bleu",
  description: "Votez pour le joueur que vous souhaitez voir porter les couleurs de l'Olympique Bleu lors de chaque fenêtre de mercato. Votez, suivez le classement en temps réel et découvrez les résultats de la communauté.",
  openGraph: {
    title: "Mercato Vote - Olympique Bleu",
    description: "Votez pour le joueur de vos rêves lors de chaque fenêtre de mercato",
    type: "website",
  },
}

export default function MercatoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}


