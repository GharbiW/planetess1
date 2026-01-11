"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage()

  const languages = [
    { code: "ar" as const, label: "العربية", flag: "🇹🇳" },
    { code: "fr" as const, label: "Français", flag: "🇫🇷" },
    { code: "en" as const, label: "English", flag: "🇬🇧" },
  ]

  return (
    <div className="flex items-center gap-2 rounded-2xl bg-secondary p-1">
      {languages.map((lang) => (
        <Button
          key={lang.code}
          variant={language === lang.code ? "default" : "ghost"}
          size="sm"
          onClick={() => setLanguage(lang.code)}
          className={`rounded-xl px-3 py-2 text-xs font-medium transition-all ${
            language === lang.code ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-background"
          }`}
        >
          <span className="me-1">{lang.flag}</span>
          {lang.code.toUpperCase()}
        </Button>
      ))}
    </div>
  )
}
