"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LogOut, Menu, X, HelpCircle } from "lucide-react"
import ChatInterface from "@/components/chatbot/chat-interface"
import RoleBasedView from "@/components/dashboard/role-based-view"
import ReservoirMap from "@/components/dashboard/reservoir-map"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface DashboardProps {
  user: any
  onLogout: () => void
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState<"chat" | "dashboard">("chat")

  const getRoleLabel = (role: string): string => {
    const labels: Record<string, string> = {
      citizen: "Citoyen",
      farmer: "Agriculteur",
      authority: "Autorité Locale",
      ngo: "ONG",
      researcher: "Chercheur",
      decision_maker: "Décideur",
    }
    return labels[role] || role
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-80" : "w-0"
        } bg-card border-r border-border transition-all duration-300 overflow-hidden flex flex-col shadow-lg`}
      >
        <div className="p-4 border-b border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <h1 className="text-xl font-bold text-primary">DroughtHelper</h1>
          <p className="text-xs text-foreground/60 mt-1">Gestion de la Sécheresse</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* User Info */}
          <div className="space-y-1">
            <p className="text-xs font-semibold text-foreground/60 uppercase">Utilisateur</p>
            <div className="p-3 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/20">
              <p className="font-semibold text-sm">{user.name}</p>
              <p className="text-xs text-foreground/60 capitalize">{getRoleLabel(user.role)}</p>
              <p className="text-xs text-foreground/60">{user.location}</p>
            </div>
          </div>

          <div>
            <ReservoirMap />
          </div>

          {/* Navigation */}
          <div className="space-y-1 pt-4">
            <p className="text-xs font-semibold text-foreground/60 uppercase">Navigation</p>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActiveTab("chat")}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                      activeTab === "chat"
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "hover:bg-muted hover:shadow-sm"
                    }`}
                  >
                    💬 Chatbot
                  </button>
                </TooltipTrigger>
                <TooltipContent>Assistant IA pour la gestion de la sécheresse</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => setActiveTab("dashboard")}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                      activeTab === "dashboard"
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "hover:bg-muted hover:shadow-sm"
                    }`}
                  >
                    📊 Tableau de Bord
                  </button>
                </TooltipTrigger>
                <TooltipContent>Données et analytiques personnalisées</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        <div className="p-4 border-t border-border space-y-2">
          <Button
            onClick={onLogout}
            variant="outline"
            className="w-full bg-transparent hover:bg-destructive/10"
            size="sm"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-card border-b border-border p-4 flex items-center justify-between shadow-sm">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <h2 className="text-lg font-semibold text-balance">
            {activeTab === "chat" ? "Assistant de Gestion de la Sécheresse" : "Tableau de Bord"}
          </h2>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                  <HelpCircle className="w-5 h-5 text-foreground/60" />
                </button>
              </TooltipTrigger>
              <TooltipContent>Aide et documentation</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === "chat" ? <ChatInterface user={user} /> : <RoleBasedView user={user} />}
        </div>
      </div>
    </div>
  )
}
