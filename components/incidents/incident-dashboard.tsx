"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle, Clock, MapPin } from "lucide-react"

interface Incident {
  id: string
  type: string
  description: string
  location: string
  severity: string
  timestamp: Date
  status: string
  lat: number
  lng: number
}

interface IncidentDashboardProps {
  incidents: Incident[]
}

function getSeverityColor(severity: string): string {
  switch (severity) {
    case "critical":
      return "bg-red-500"
    case "high":
      return "bg-orange-500"
    case "moderate":
      return "bg-yellow-500"
    case "low":
      return "bg-green-500"
    default:
      return "bg-gray-500"
  }
}

function getSeverityLabel(severity: string): string {
  switch (severity) {
    case "critical":
      return "Critique"
    case "high":
      return "Élevé"
    case "moderate":
      return "Modéré"
    case "low":
      return "Faible"
    default:
      return "Inconnu"
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "resolved":
      return <CheckCircle className="w-4 h-4 text-green-500" />
    case "in-progress":
      return <Clock className="w-4 h-4 text-blue-500" />
    case "reported":
      return <AlertCircle className="w-4 h-4 text-orange-500" />
    default:
      return <AlertCircle className="w-4 h-4" />
  }
}

function getStatusLabel(status: string): string {
  switch (status) {
    case "resolved":
      return "Résolu"
    case "in-progress":
      return "En cours"
    case "reported":
      return "Signalé"
    default:
      return "Inconnu"
  }
}

function getIncidentTypeLabel(type: string): string {
  const types: Record<string, string> = {
    leak: "Fuite d'eau",
    shortage: "Pénurie d'eau",
    contamination: "Contamination",
    infrastructure: "Dégât infrastructure",
    other: "Autre",
  }
  return types[type] || type
}

export default function IncidentDashboard({ incidents }: IncidentDashboardProps) {
  const stats = {
    total: incidents.length,
    critical: incidents.filter((i) => i.severity === "critical").length,
    inProgress: incidents.filter((i) => i.status === "in-progress").length,
    resolved: incidents.filter((i) => i.status === "resolved").length,
  }

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.total}</div>
            <p className="text-xs text-foreground/60 mt-1">Tous les signalements</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Critiques</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">{stats.critical}</div>
            <p className="text-xs text-foreground/60 mt-1">Nécessitant action immédiate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">En cours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{stats.inProgress}</div>
            <p className="text-xs text-foreground/60 mt-1">Traitement en cours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Résolus</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{stats.resolved}</div>
            <p className="text-xs text-foreground/60 mt-1">Problèmes résolus</p>
          </CardContent>
        </Card>
      </div>

      {/* Incidents List */}
      <Card>
        <CardHeader>
          <CardTitle>Incidents Récents</CardTitle>
          <CardDescription>Tous les signalements de la région</CardDescription>
        </CardHeader>
        <CardContent>
          {incidents.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-foreground/60">Aucun incident signalé</p>
            </div>
          ) : (
            <div className="space-y-3">
              {incidents.map((incident) => (
                <div
                  key={incident.id}
                  className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`w-3 h-3 rounded-full mt-1.5 ${getSeverityColor(incident.severity)}`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-sm">{getIncidentTypeLabel(incident.type)}</p>
                          <Badge variant="outline" className="text-xs">
                            {getSeverityLabel(incident.severity)}
                          </Badge>
                        </div>
                        <p className="text-sm text-foreground/70">{incident.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-foreground/60">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {incident.location}
                          </div>
                          <div>
                            {new Date(incident.timestamp).toLocaleDateString("fr-FR", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(incident.status)}
                      <span className="text-xs font-medium">{getStatusLabel(incident.status)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
