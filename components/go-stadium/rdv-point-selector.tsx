"use client"

import { useState } from "react"
import { MapPin, Check } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { goStadiumRepo } from "@/lib/repo/goStadium"
import type { RdvPoint } from "@/types"

interface RdvPointSelectorProps {
  city: string
  selectedId?: string
  onSelect: (point: RdvPoint | null) => void
  onCustomAddress?: (address: string) => void
}

export function RdvPointSelector({ city, selectedId, onSelect, onCustomAddress }: RdvPointSelectorProps) {
  const [showCustom, setShowCustom] = useState(false)
  const [customAddress, setCustomAddress] = useState("")
  
  const zones = goStadiumRepo.getZonesForCity(city)
  const allPoints = goStadiumRepo.getRdvPoints().filter(p => p.city === city)

  const handlePointSelect = (point: RdvPoint) => {
    onSelect(point)
    setShowCustom(false)
  }

  const handleCustomSubmit = () => {
    if (customAddress.trim() && onCustomAddress) {
      onCustomAddress(customAddress.trim())
      setShowCustom(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Points de rendez-vous</p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            setShowCustom(!showCustom)
            if (!showCustom) {
              onSelect(null)
            }
          }}
          className="text-xs"
        >
          {showCustom ? "Annuler" : "Adresse personnalisée"}
        </Button>
      </div>

      {showCustom ? (
        <div className="space-y-2">
          <Input
            placeholder="Entrez votre adresse complète"
            value={customAddress}
            onChange={(e) => setCustomAddress(e.target.value)}
            className="rounded-xl"
          />
          <Button
            type="button"
            onClick={handleCustomSubmit}
            className="w-full rounded-xl"
            size="sm"
          >
            Utiliser cette adresse
          </Button>
        </div>
      ) : (
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {zones.map((zone) => {
            const zonePoints = allPoints.filter(p => p.zone === zone)
            if (zonePoints.length === 0) return null

            return (
              <div key={zone} className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground uppercase">
                  {zone}
                </p>
                {zonePoints.map((point) => {
                  const isSelected = selectedId === point.id
                  
                  return (
                    <Card
                      key={point.id}
                      className={`border-0 shadow-sm cursor-pointer transition-all ${
                        isSelected ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-md'
                      }`}
                      onClick={() => handlePointSelect(point)}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-start gap-3">
                          <div className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${
                            isSelected ? 'bg-primary text-white' : 'bg-secondary'
                          }`}>
                            {isSelected ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <MapPin className="h-4 w-4" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm">{point.name}</span>
                              {point.isPartner && (
                                <Badge variant="secondary" className="text-xs">
                                  Partenaire
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-1">
                              {point.address}
                            </p>
                            {point.description && (
                              <p className="text-xs text-muted-foreground mt-1">
                                {point.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

