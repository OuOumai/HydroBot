"use client"

import { MapPin, Droplet } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Reservoir {
  id: string
  name: string
  lat: number
  lng: number
  capacity: number
  currentLevel: number
  status: "critical" | "low" | "moderate" | "good"
}

const TANGER_RESERVOIRS: Reservoir[] = [
  {
    id: "1",
    name: "Barrage Oued Martil",
    lat: 35.3,
    lng: -5.3,
    capacity: 150,
    currentLevel: 45,
    status: "low",
  },
  {
    id: "2",
    name: "Barrage Smir",
    lat: 35.35,
    lng: -5.25,
    capacity: 200,
    currentLevel: 120,
    status: "moderate",
  },
  {
    id: "3",
    name: "Réservoir Tanger Ville",
    lat: 35.76,
    lng: -5.81,
    capacity: 100,
    currentLevel: 65,
    status: "moderate",
  },
]

function getStatusColor(status: string): string {
  switch (status) {
    case "critical":
      return "bg-red-500"
    case "low":
      return "bg-orange-500"
    case "moderate":
      return "bg-yellow-500"
    case "good":
      return "bg-green-500"
    default:
      return "bg-gray-500"
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case "critical":
      return "Critique"
    case "low":
      return "Faible"
    case "moderate":
      return "Modéré"
    case "good":
      return "Bon"
    default:
      return "Inconnu"
  }
}

export default function ReservoirMap() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Réservoirs de Tanger
        </CardTitle>
        <CardDescription>État des barrages et réservoirs</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Simple map visualization */}
        <div className="bg-muted rounded-lg p-4 h-48 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 opacity-50" />
          <div className="relative w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 400 300" className="w-full h-full max-w-xs">
              {/* Simplified map background */}
              <rect width="400" height="300" fill="#e0f2fe" />
              <text x="200" y="30" textAnchor="middle" className="text-xs font-semibold fill-foreground">
                Région de Tanger
              </text>

              {/* Reservoir markers */}
              {TANGER_RESERVOIRS.map((reservoir) => {
                const x = 50 + (reservoir.lng + 5.81) * 50
                const y = 80 + (35.76 - reservoir.lat) * 50
                return (
                  <g key={reservoir.id}>
                    <circle cx={x} cy={y} r="8" fill={getStatusColor(reservoir.status)} opacity="0.8" />
                    <circle
                      cx={x}
                      cy={y}
                      r="12"
                      fill="none"
                      stroke={getStatusColor(reservoir.status)}
                      strokeWidth="2"
                      opacity="0.4"
                    />
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Reservoir list */}
        <div className="space-y-3">
          {TANGER_RESERVOIRS.map((reservoir) => (
            <div key={reservoir.id} className="p-3 bg-card border border-border rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(reservoir.status)}`} />
                  <div>
                    <p className="font-semibold text-sm">{reservoir.name}</p>
                    <p className="text-xs text-foreground/60">{getStatusLabel(reservoir.status)}</p>
                  </div>
                </div>
                <Droplet className="w-4 h-4 text-primary" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-foreground/60">Niveau d'eau</span>
                  <span className="font-semibold">
                    {reservoir.currentLevel}/{reservoir.capacity} Mm³
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${getStatusColor(reservoir.status)}`}
                    style={{ width: `${(reservoir.currentLevel / reservoir.capacity) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-foreground/60">
                  {Math.round((reservoir.currentLevel / reservoir.capacity) * 100)}% de capacité
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
