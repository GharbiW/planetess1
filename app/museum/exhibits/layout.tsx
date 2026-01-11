import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Exposition - Musée Virtuel",
  description: "Découvrez les expositions détaillées du musée virtuel de l'Olympique Bleu. Explorez les objets légendaires, les moments historiques et les archives du club.",
}

export default function ExhibitsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

