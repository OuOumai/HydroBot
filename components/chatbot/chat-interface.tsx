"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Loader2 } from "lucide-react"
import { chatbotEngine } from "@/lib/chatbot-engine"

interface ChatInterfaceProps {
  user: any
}

interface Message {
  id: string
  type: "user" | "bot" | "system"
  content: string
  timestamp: Date
}

interface SituationCheckbox {
  id: string
  label: string
  checked: boolean
}

export default function ChatInterface({ user }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [phase, setPhase] = useState<"before" | "during" | "after" | null>(null)
  const [showSituationCheckboxes, setShowSituationCheckboxes] = useState(true)
  const [situations, setSituations] = useState<SituationCheckbox[]>([
    { id: "prepare", label: "Je veux me préparer pour la sécheresse", checked: false },
    { id: "restrictions", label: "Je remarque des restrictions d'eau ou pénuries", checked: false },
    { id: "recovery", label: "Mes cultures/infrastructures ont souffert et je veux récupérer", checked: false },
    { id: "community", label: "Je souhaite informer ma communauté ou coordonner des actions", checked: false },
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const greeting = chatbotEngine.getGreeting(user.role)
    setMessages([
      {
        id: "1",
        type: "bot",
        content: greeting,
        timestamp: new Date(),
      },
    ])
  }, [user.role])

  const handleSituationChange = (id: string) => {
    setSituations(situations.map((s) => (s.id === id ? { ...s, checked: !s.checked } : s)))
  }

  const handleSituationSubmit = () => {
    const selectedSituations = situations.filter((s) => s.checked).map((s) => s.id)
    if (selectedSituations.length === 0) return

    let detectedPhase: "before" | "during" | "after" = "before"
    if (selectedSituations.includes("restrictions")) detectedPhase = "during"
    if (selectedSituations.includes("recovery")) detectedPhase = "after"

    setPhase(detectedPhase)
    setShowSituationCheckboxes(false)

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: `Situations sélectionnées: ${selectedSituations.join(", ")}`,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])

    const response = chatbotEngine.getPhaseResponse(detectedPhase, user.role, user.location)
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: response,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, botMessage])
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || !phase) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 500))

    const response = chatbotEngine.getResponse(input, user.role, phase, user.location)

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: response,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, botMessage])
    setIsLoading(false)
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2`}
          >
            <div
              className={`max-w-md lg:max-w-2xl p-4 rounded-lg transition-all ${
                message.type === "user"
                  ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-md"
                  : "bg-card border border-border shadow-sm"
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <p className="text-xs opacity-70 mt-2">{message.timestamp.toLocaleTimeString()}</p>
            </div>
          </div>
        ))}

        {/* Situation Selection */}
        {showSituationCheckboxes && (
          <div className="bg-card border border-border rounded-lg p-4 animate-in fade-in slide-in-from-bottom-2">
            <p className="font-semibold mb-3">
              Pour mieux vous aider, sélectionnez les situations qui vous concernent:
            </p>
            <div className="space-y-2 mb-4">
              {situations.map((situation) => (
                <label
                  key={situation.id}
                  className="flex items-center gap-3 cursor-pointer p-2 hover:bg-muted rounded transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={situation.checked}
                    onChange={() => handleSituationChange(situation.id)}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                  <span className="text-sm">{situation.label}</span>
                </label>
              ))}
            </div>
            <Button onClick={handleSituationSubmit} disabled={!situations.some((s) => s.checked)} className="w-full">
              Continuer
            </Button>
          </div>
        )}

        {isLoading && (
          <div className="flex justify-start animate-in fade-in">
            <div className="bg-card border border-border p-4 rounded-lg">
              <div className="flex gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-sm text-foreground/60">Traitement en cours...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      {phase && (
        <div className="border-t border-border bg-card p-4 shadow-lg">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez une question ou décrivez votre situation..."
              disabled={isLoading}
              className="transition-all focus:ring-2"
            />
            <Button type="submit" disabled={isLoading || !input.trim()} size="icon" className="hover:shadow-md">
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-foreground/60 mt-2">
            Phase: <span className="font-semibold capitalize">{phase}</span> | Rôle:{" "}
            <span className="font-semibold capitalize">{user.role.replace("_", " ")}</span>
          </p>
        </div>
      )}
    </div>
  )
}
