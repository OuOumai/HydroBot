"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Droplet, AlertTriangle, ArrowRight } from "lucide-react"

const ROLES = [
  { id: "citizen", label: "Citoyen / Ménage", icon: "👤", description: "Conseils d'économie d'eau" },
  { id: "farmer", label: "Agriculteur", icon: "👨‍🌾", description: "Gestion de l'irrigation" },
  { id: "authority", label: "Autorité Locale", icon: "🏛️", description: "Gestion des ressources" },
  { id: "ngo", label: "ONG / Organisation Civile", icon: "🌱", description: "Coordination communautaire" },
  { id: "researcher", label: "Chercheur / Expert", icon: "🧠", description: "Analyse de données" },
  { id: "decision_maker", label: "Décideur", icon: "🧑‍⚖️", description: "Rapports stratégiques" },
]

interface LoginPageProps {
  onLogin: (userData: any) => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [step, setStep] = useState<"role" | "credentials">("role")
  const [selectedRole, setSelectedRole] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [location, setLocation] = useState("Tanger")

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId)
    setStep("credentials")
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password && selectedRole) {
      onLogin({
        email,
        role: selectedRole,
        location,
        name: email.split("@")[0],
      })
    }
  }

  if (step === "role") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <Card className="border-2 shadow-xl">
            <CardHeader className="text-center bg-gradient-to-r from-primary/10 to-accent/10 border-b">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-br from-primary to-accent p-4 rounded-lg shadow-lg">
                  <Droplet className="w-8 h-8 text-white" />
                </div>
              </div>
              <CardTitle className="text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                DroughtHelper
              </CardTitle>
              <CardDescription className="text-base mt-2">
                Plateforme de Gestion des Crises Hydriques et de la Sécheresse
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <p className="text-center text-foreground/70 mb-8 font-medium">
                Sélectionnez votre rôle pour accéder à votre espace personnalisé
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ROLES.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleRoleSelect(role.id)}
                    className="p-5 border-2 border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-left group hover:shadow-lg"
                  >
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{role.icon}</div>
                    <div className="font-semibold text-sm mb-1">{role.label}</div>
                    <div className="text-xs text-foreground/60">{role.description}</div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl border-2">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b">
          <div className="flex items-center gap-2 mb-4">
            <button
              onClick={() => setStep("role")}
              className="text-primary hover:underline text-sm flex items-center gap-1 hover:gap-2 transition-all"
            >
              ← Retour
            </button>
          </div>
          <CardTitle>Connexion</CardTitle>
          <CardDescription>{ROLES.find((r) => r.id === selectedRole)?.label}</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="transition-all focus:ring-2"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="transition-all focus:ring-2"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Région / Wilaya</Label>
              <Input
                id="location"
                placeholder="ex: Tanger"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="transition-all focus:ring-2"
              />
            </div>
            <Button type="submit" className="w-full group" size="lg">
              Connexion
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
          <div className="mt-4 p-3 bg-secondary/10 rounded-lg flex gap-2 text-sm border border-secondary/20">
            <AlertTriangle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
            <p className="text-foreground/70">Mode démo: Utilisez n'importe quelles identifiants</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
