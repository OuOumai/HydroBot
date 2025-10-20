"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, FileText, Download } from "lucide-react"

interface Report {
  id: string
  title: string
  type: string
  date: Date
  region: string
  status: string
  incidents: number
  severity: number
}

const sampleReports: Report[] = [
  {
    id: "1",
    title: "Rapport mensuel - Juin 2024",
    type: "Mensuel",
    date: new Date("2024-06-30"),
    region: "Tanger",
    status: "Complété",
    incidents: 32,
    severity: 8.5,
  },
  {
    id: "2",
    title: "Rapport d'urgence - Pénurie d'eau",
    type: "Urgence",
    date: new Date("2024-06-25"),
    region: "Tanger",
    status: "Complété",
    incidents: 15,
    severity: 9.2,
  },
  {
    id: "3",
    title: "Rapport trimestriel - Q2 2024",
    type: "Trimestriel",
    date: new Date("2024-06-20"),
    region: "Nord",
    status: "Complété",
    incidents: 78,
    severity: 7.8,
  },
  {
    id: "4",
    title: "Rapport d'impact communautaire",
    type: "Impact",
    date: new Date("2024-06-15"),
    region: "Tanger",
    status: "En cours",
    incidents: 45,
    severity: 7.5,
  },
]

function getTypeColor(type: string): string {
  switch (type) {
    case "Mensuel":
      return "bg-blue-100 text-blue-800"
    case "Urgence":
      return "bg-red-100 text-red-800"
    case "Trimestriel":
      return "bg-purple-100 text-purple-800"
    case "Impact":
      return "bg-green-100 text-green-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

function getStatusColor(status: string): string {
  switch (status) {
    case "Complété":
      return "bg-green-100 text-green-800"
    case "En cours":
      return "bg-yellow-100 text-yellow-800"
    case "En attente":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export default function ReportGenerator() {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)

  const handleDownload = (report: Report) => {
    const filename = `${report.title.toLowerCase().replace(/\s+/g, "-")}.pdf`
    alert(
      `Téléchargement du rapport: ${filename}\n\nContenu:\n- Titre: ${report.title}\n- Région: ${report.region}\n- Incidents: ${report.incidents}\n- Sévérité: ${report.severity}/10`,
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Rapports générés
          </CardTitle>
          <CardDescription>Historique des rapports d'analytique et d'impact</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sampleReports.map((report) => (
              <div
                key={report.id}
                className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => setSelectedReport(report)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-sm">{report.title}</p>
                      <Badge className={getTypeColor(report.type)}>{report.type}</Badge>
                      <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-foreground/60">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {report.date.toLocaleDateString("fr-FR")}
                      </div>
                      <span>Région: {report.region}</span>
                      <span>Incidents: {report.incidents}</span>
                      <span>Sévérité: {report.severity}/10</span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDownload(report)
                    }}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Report Details */}
      {selectedReport && (
        <Card>
          <CardHeader>
            <CardTitle>{selectedReport.title}</CardTitle>
            <CardDescription>Détails du rapport</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-foreground/60 mb-1">Type</p>
                <p className="font-semibold">{selectedReport.type}</p>
              </div>
              <div>
                <p className="text-xs text-foreground/60 mb-1">Région</p>
                <p className="font-semibold">{selectedReport.region}</p>
              </div>
              <div>
                <p className="text-xs text-foreground/60 mb-1">Incidents</p>
                <p className="font-semibold">{selectedReport.incidents}</p>
              </div>
              <div>
                <p className="text-xs text-foreground/60 mb-1">Sévérité</p>
                <p className="font-semibold">{selectedReport.severity}/10</p>
              </div>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm font-semibold mb-2">Résumé exécutif</p>
              <p className="text-sm text-foreground/70">
                Ce rapport analyse la situation de la sécheresse dans la région de {selectedReport.region} pour la
                période considérée. {selectedReport.incidents} incidents ont été signalés avec un indice de sévérité
                moyen de {selectedReport.severity}/10. Les données montrent une tendance à la hausse des incidents et
                une baisse progressive des niveaux d'eau.
              </p>
            </div>

            <div className="flex gap-2">
              <Button onClick={() => handleDownload(selectedReport)} className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Télécharger le rapport
              </Button>
              <Button variant="outline" onClick={() => setSelectedReport(null)}>
                Fermer
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
