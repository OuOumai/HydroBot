"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { AlertCircle, MapPin, Send } from "lucide-react"

interface IncidentReportFormProps {
  onSubmit: (incident: any) => void
  userLocation: string
}

export default function IncidentReportForm({ onSubmit, userLocation }: IncidentReportFormProps) {
  const [incidentType, setIncidentType] = useState("leak")
  const [description, setDescription] = useState("")
  const [location, setLocation] = useState(userLocation)
  const [severity, setSeverity] = useState("moderate")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const incidentTypes = [
    { id: "leak", label: "Fuite d'eau", icon: "💧" },
    { id: "shortage", label: "Pénurie d'eau", icon: "🚫" },
    { id: "contamination", label: "Contamination", icon: "⚠️" },
    { id: "infrastructure", label: "Dégât infrastructure", icon: "🔧" },
    { id: "other", label: "Autre", icon: "❓" },
  ]

  const severityLevels = [
    { id: "low", label: "Faible" },
    { id: "moderate", label: "Modéré" },
    { id: "high", label: "Élevé" },
    { id: "critical", label: "Critique" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!description.trim()) return

    setIsSubmitting(true)

    const incident = {
      id: Date.now().toString(),
      type: incidentType,
      description,
      location,
      severity,
      timestamp: new Date(),
      status: "reported",
      lat: 35.76,
      lng: -5.81,
    }

    onSubmit(incident)

    // Reset form
    setDescription("")
    setIncidentType("leak")
    setSeverity("moderate")
    setIsSubmitting(false)
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-destructive" />
          Signaler un Incident
        </CardTitle>
        <CardDescription>Signalez les problèmes d'eau à votre communauté et aux autorités</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Incident Type */}
          <div className="space-y-2">
            <Label>Type d'incident</Label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {incidentTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setIncidentType(type.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-center ${
                    incidentType === type.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="text-2xl mb-1">{type.icon}</div>
                  <div className="text-xs font-medium">{type.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description détaillée</Label>
            <Textarea
              id="description"
              placeholder="Décrivez le problème en détail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-24"
              required
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Localisation
            </Label>
            <Input
              id="location"
              placeholder="Adresse ou point de repère"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          {/* Severity */}
          <div className="space-y-2">
            <Label>Niveau de sévérité</Label>
            <div className="grid grid-cols-4 gap-2">
              {severityLevels.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setSeverity(level.id)}
                  className={`p-2 rounded-lg border-2 transition-all text-sm font-medium ${
                    severity === level.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={isSubmitting || !description.trim()} className="w-full">
            <Send className="w-4 h-4 mr-2" />
            {isSubmitting ? "Envoi..." : "Signaler l'incident"}
          </Button>

          <p className="text-xs text-foreground/60 text-center">
            Votre signalement sera transmis aux autorités locales et à la communauté
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
