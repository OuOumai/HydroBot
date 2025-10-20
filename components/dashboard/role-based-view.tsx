"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import IncidentReportForm from "@/components/incidents/incident-report-form"
import IncidentDashboard from "@/components/incidents/incident-dashboard"
import AnalyticsDashboard from "@/components/analytics/analytics-dashboard"
import ReportGenerator from "@/components/analytics/report-generator"

interface RoleBasedViewProps {
  user: any
}

const droughtData = [
  { month: "Jan", severity: 2, waterLevel: 85 },
  { month: "Feb", severity: 3, waterLevel: 78 },
  { month: "Mar", severity: 5, waterLevel: 65 },
  { month: "Apr", severity: 7, waterLevel: 52 },
  { month: "May", severity: 8, waterLevel: 40 },
  { month: "Jun", severity: 9, waterLevel: 28 },
]

const damData = [
  { name: "Oued Martil", value: 45 },
  { name: "Oued Laou", value: 32 },
  { name: "Oued Smir", value: 23 },
]

const COLORS = ["#3b82f6", "#f59e0b", "#ef4444"]

export default function RoleBasedView({ user }: RoleBasedViewProps) {
  const [incidents, setIncidents] = useState([
    {
      id: "1",
      type: "leak",
      description: "Fuite importante détectée près du quartier Medina",
      location: "Rue Hassan II, Tanger",
      severity: "high",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: "in-progress",
      lat: 35.76,
      lng: -5.81,
    },
    {
      id: "2",
      type: "shortage",
      description: "Pénurie d'eau signalée dans le quartier Kasbah",
      location: "Quartier Kasbah, Tanger",
      severity: "moderate",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      status: "reported",
      lat: 35.74,
      lng: -5.82,
    },
  ])

  const handleIncidentSubmit = (incident: any) => {
    setIncidents([incident, ...incidents])
  }

  const renderCitizenView = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Niveau d'alerte eau</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">Niveau 3</div>
            <p className="text-xs text-foreground/60 mt-1">Restrictions modérées en vigueur</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Limite quotidienne</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">80L</div>
            <p className="text-xs text-foreground/60 mt-1">Par personne par jour</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Conseils d'économie</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">12</div>
            <p className="text-xs text-foreground/60 mt-1">Recommandations disponibles</p>
          </CardContent>
        </Card>
      </div>

      <IncidentReportForm onSubmit={handleIncidentSubmit} userLocation={user.location} />

      <Card>
        <CardHeader>
          <CardTitle>Tendance de consommation d'eau</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={droughtData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="waterLevel" stroke="#3b82f6" name="Niveau d'eau %" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )

  const renderFarmerView = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Humidité du sol</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">42%</div>
            <p className="text-xs text-foreground/60 mt-1">Optimal pour le maïs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Calendrier d'irrigation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">3 jours</div>
            <p className="text-xs text-foreground/60 mt-1">Avant le prochain arrosage</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Risque de culture</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">Élevé</div>
            <p className="text-xs text-foreground/60 mt-1">Stade de sécheresse 2</p>
          </CardContent>
        </Card>
      </div>

      <IncidentReportForm onSubmit={handleIncidentSubmit} userLocation={user.location} />

      <Card>
        <CardHeader>
          <CardTitle>Indice de sévérité de la sécheresse</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={droughtData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="severity" fill="#f59e0b" name="Indice de sévérité" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )

  const renderAuthorityView = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Niveau d'eau moyen</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">52%</div>
            <p className="text-xs text-foreground/60 mt-1">Tous les réservoirs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Population affectée</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">45K</div>
            <p className="text-xs text-foreground/60 mt-1">Dans la région</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Alertes actives</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">{incidents.length}</div>
            <p className="text-xs text-foreground/60 mt-1">Incidents signalés</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taux de réponse</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-secondary">87%</div>
            <p className="text-xs text-foreground/60 mt-1">Aux incidents</p>
          </CardContent>
        </Card>
      </div>

      <IncidentDashboard incidents={incidents} />

      <Card>
        <CardHeader>
          <CardTitle>Niveaux d'eau des barrages</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={damData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {damData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )

  const renderDecisionMakerView = () => (
    <div className="space-y-4">
      <AnalyticsDashboard userRole={user.role} />
      <ReportGenerator />
    </div>
  )

  const renderDefaultView = () => (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Aperçu du statut de la sécheresse</CardTitle>
          <CardDescription>Situation actuelle à {user.location}</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={droughtData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="severity" stroke="#f59e0b" name="Sévérité" />
              <Line type="monotone" dataKey="waterLevel" stroke="#3b82f6" name="Niveau d'eau %" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="overflow-y-auto p-6">
      {user.role === "citizen" && renderCitizenView()}
      {user.role === "farmer" && renderFarmerView()}
      {user.role === "authority" && renderAuthorityView()}
      {user.role === "decision_maker" && renderDecisionMakerView()}
      {!["citizen", "farmer", "authority", "decision_maker"].includes(user.role) && renderDefaultView()}
    </div>
  )
}
