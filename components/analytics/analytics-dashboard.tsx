"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts"
import { Download, TrendingDown, TrendingUp } from "lucide-react"

interface AnalyticsDashboardProps {
  userRole: string
}

const monthlyData = [
  { month: "Jan", incidents: 5, waterLevel: 85, population: 45000, alerts: 2 },
  { month: "Feb", incidents: 8, waterLevel: 78, population: 45200, alerts: 3 },
  { month: "Mar", incidents: 12, waterLevel: 65, population: 45500, alerts: 5 },
  { month: "Apr", incidents: 18, waterLevel: 52, population: 46000, alerts: 8 },
  { month: "May", incidents: 25, waterLevel: 40, population: 47000, alerts: 12 },
  { month: "Jun", incidents: 32, waterLevel: 28, population: 48500, alerts: 15 },
]

const regionData = [
  { region: "Tanger", incidents: 32, severity: 8.5, population: 48500 },
  { region: "Tétouan", incidents: 24, severity: 7.2, population: 35000 },
  { region: "Larache", incidents: 18, severity: 6.8, population: 28000 },
  { region: "Ouezzane", incidents: 15, severity: 6.2, population: 22000 },
  { region: "Chefchaouen", incidents: 12, severity: 5.9, population: 18000 },
]

const impactData = [
  { category: "Agriculture", impact: 85, population: 12000 },
  { category: "Eau potable", impact: 92, population: 48500 },
  { category: "Industrie", impact: 65, population: 5000 },
  { category: "Tourisme", impact: 45, population: 8000 },
]

export default function AnalyticsDashboard({ userRole }: AnalyticsDashboardProps) {
  const handleExportReport = (format: "pdf" | "csv") => {
    const timestamp = new Date().toLocaleDateString("fr-FR")
    const filename = `rapport-secheresse-${timestamp}.${format}`

    if (format === "csv") {
      const csv = [
        ["Rapport d'Analytique - Gestion de la Sécheresse"],
        ["Date", timestamp],
        [""],
        ["Région", "Incidents", "Sévérité", "Population affectée"],
        ...regionData.map((r) => [r.region, r.incidents, r.severity, r.population]),
        [""],
        ["Données mensuelles"],
        ["Mois", "Incidents", "Niveau d'eau", "Population", "Alertes"],
        ...monthlyData.map((m) => [m.month, m.incidents, m.waterLevel, m.population, m.alerts]),
      ]
        .map((row) => row.join(","))
        .join("\n")

      const blob = new Blob([csv], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = filename
      a.click()
    } else {
      // PDF export simulation
      alert(
        `Rapport PDF généré: ${filename}\n\nCe rapport contient:\n- Analyse des incidents\n- Tendances régionales\n- Impact sur la population\n- Recommandations`,
      )
    }
  }

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Incidents totaux</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">145</div>
            <div className="flex items-center gap-1 mt-2 text-sm text-destructive">
              <TrendingUp className="w-4 h-4" />
              +32% ce mois
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Sévérité moyenne</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">7.1/10</div>
            <div className="flex items-center gap-1 mt-2 text-sm text-orange-600">
              <TrendingUp className="w-4 h-4" />
              +0.8 ce mois
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Population affectée</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">48.5K</div>
            <div className="flex items-center gap-1 mt-2 text-sm text-destructive">
              <TrendingUp className="w-4 h-4" />
              +3K ce mois
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taux de résolution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">73%</div>
            <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
              <TrendingDown className="w-4 h-4" />
              -5% ce mois
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Trend Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Tendance des incidents et niveaux d'eau</CardTitle>
          <CardDescription>Évolution mensuelle sur 6 mois</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="incidents"
                stroke="#ef4444"
                fillOpacity={1}
                fill="url(#colorIncidents)"
                name="Incidents"
              />
              <Line yAxisId="right" type="monotone" dataKey="waterLevel" stroke="#3b82f6" name="Niveau d'eau %" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Regional Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Analyse par région</CardTitle>
          <CardDescription>Incidents et sévérité par région</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="incidents" fill="#3b82f6" name="Incidents" />
              <Bar yAxisId="right" dataKey="severity" fill="#f59e0b" name="Sévérité" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Impact Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Impact par secteur</CardTitle>
          <CardDescription>Niveau d'impact et population affectée</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="impact" name="Niveau d'impact" />
              <YAxis dataKey="population" name="Population affectée" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter name="Secteurs" data={impactData} fill="#8b5cf6" />
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle>Générer un rapport</CardTitle>
          <CardDescription>Exportez les données d'analytique dans votre format préféré</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Button onClick={() => handleExportReport("csv")} variant="outline" className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Exporter en CSV
            </Button>
            <Button onClick={() => handleExportReport("pdf")} className="flex-1">
              <Download className="w-4 h-4 mr-2" />
              Exporter en PDF
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
