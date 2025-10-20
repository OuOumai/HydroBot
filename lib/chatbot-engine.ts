// Moteur de correspondance d'intentions et de réponses du chatbot

interface IntentMatch {
  intent: string
  confidence: number
  keywords: string[]
}

const INTENTS = {
  water_saving: {
    keywords: ["économiser", "réduire", "consommation", "eau", "usage", "douche", "fuite", "robinet"],
    responses: {
      citizen: {
        before:
          "Voici des conseils pour économiser l'eau dans votre ménage:\n• Prenez des douches courtes (5 min max)\n• Réparez les fuites immédiatement\n• Utilisez des cycles complets pour le lavage\n• Collectez l'eau de pluie pour les plantes\n• Installez des robinets à faible débit",
        during:
          "Pendant les restrictions d'eau:\n• Limitez les douches à 3 minutes\n• Réutilisez l'eau grise pour les plantes\n• Évitez d'arroser pendant les heures de pointe\n• Vérifiez les fuites quotidiennement\n• Respectez les directives de rationnement local",
        after:
          "Conservation de l'eau après la sécheresse:\n• Installez des systèmes de récupération d'eau de pluie\n• Maintenez les équipements efficaces\n• Surveillez la consommation régulièrement\n• Partagez les bonnes pratiques avec les voisins",
      },
      farmer: {
        before:
          "Préparez votre système d'irrigation:\n• Testez l'humidité du sol\n• Installez l'irrigation goutte-à-goutte si possible\n• Planifiez la rotation des cultures\n• Préparez des variétés résistantes à la sécheresse\n• Vérifiez la capacité de stockage d'eau",
        during:
          "Optimisez l'irrigation pendant la sécheresse:\n• Utilisez des capteurs d'humidité du sol\n• Arrosez tôt le matin ou en fin d'après-midi\n• Paillez pour retenir l'humidité\n• Priorisez les cultures essentielles\n• Signalez les pénuries d'eau",
        after:
          "Planification de l'irrigation après la sécheresse:\n• Restaurez la santé du sol avec de la matière organique\n• Mettez en œuvre des systèmes efficaces\n• Planifiez la prochaine saison\n• Participez aux programmes de formation",
      },
    },
  },
  drought_forecast: {
    keywords: ["prévision", "pluie", "météo", "température", "humidité", "alerte", "sécheresse"],
    responses: {
      citizen: {
        before:
          "Prévisions actuelles pour Tanger:\n• Outlook 7 jours: Conditions sèches attendues\n• Température: 28-32°C\n• Humidité: 35-45%\n• Probabilité de pluie: 5%\nRestez préparé avec des réserves d'eau.",
        during:
          "Alerte sécheresse pour Tanger:\n• Sévérité: Niveau 3 (Modéré)\n• Durée prévue: 2-3 semaines\n• Restrictions d'eau: En vigueur\n• Prochaine pluie prévue: Incertaine\nSuivez les directives locales.",
        after:
          "Surveillance post-sécheresse:\n• Récupération des pluies: Graduelle\n• Niveaux d'eau: Amélioration lente\n• Prochaine évaluation: 1 semaine\nContinuez les pratiques de conservation.",
      },
    },
  },
  incident_report: {
    keywords: ["fuite", "pénurie", "problème", "signaler", "urgence", "dégât", "rupture"],
    responses: {
      citizen: {
        before:
          "Pour signaler un problème d'eau:\n• Contactez l'autorité locale de l'eau\n• Fournissez les détails de localisation\n• Décrivez le problème\n• Incluez des photos si possible\n• Un numéro de référence vous sera fourni",
        during:
          "Signalez les problèmes d'eau urgents:\n• Appelez la ligne d'urgence: +212 XXX XXX\n• Utilisez l'application mobile pour les non-urgents\n• Fournissez la localisation exacte\n• Décrivez l'impact sur la communauté\n• Votre signalement aide les autorités à réagir",
        after:
          "Signalez les problèmes de récupération:\n• Dégâts aux infrastructures\n• Préoccupations concernant la qualité de l'eau\n• Signalements de contamination\n• Besoins de restauration du système",
      },
    },
  },
  crop_advice: {
    keywords: ["culture", "récolte", "sol", "plante", "rendement", "semis", "engrais"],
    responses: {
      farmer: {
        before:
          "Planification des cultures avant la sécheresse:\n• Sélectionnez des variétés résistantes à la sécheresse\n• Préparez le sol avec du compost\n• Planifiez l'infrastructure d'irrigation\n• Diversifiez les cultures\n• Consultez le bureau agricole local",
        during:
          "Gestion des cultures pendant la sécheresse:\n• Priorisez les cultures à haute valeur\n• Réduisez la fréquence d'irrigation\n• Surveillez les ravageurs et maladies\n• Envisagez les mesures d'urgence\n• Documentez les pertes pour l'aide",
        after:
          "Récupération post-sécheresse:\n• Restauration du sol avec de la matière organique\n• Calendrier de replantation\n• Gestion des ravageurs\n• Évaluation du rendement\n• Accès aux programmes de récupération",
      },
    },
  },
  community_action: {
    keywords: ["communauté", "bénévole", "organiser", "aider", "coordination", "groupe", "action"],
    responses: {
      ngo: {
        before:
          "Préparation communautaire:\n• Organisez des campagnes de sensibilisation\n• Formez les bénévoles\n• Établissez des points de stockage d'eau\n• Créez des contacts d'urgence\n• Coordonnez avec les autorités",
        during:
          "Coordination de crise:\n• Distribuez les fournitures d'eau\n• Soutenez les populations vulnérables\n• Surveillez les impacts sanitaires\n• Coordonnez avec les autorités\n• Documentez les besoins humanitaires",
        after:
          "Initiatives de récupération:\n• Évaluez les dégâts communautaires\n• Organisez les efforts de reconstruction\n• Fournissez un soutien psychosocial\n• Partagez les ressources de récupération\n• Planifiez les programmes de résilience",
      },
    },
  },
}

function matchIntent(input: string): IntentMatch | null {
  const lowerInput = input.toLowerCase()
  let bestMatch: IntentMatch | null = null
  let highestConfidence = 0

  for (const [intentName, intentData] of Object.entries(INTENTS)) {
    const matchedKeywords = intentData.keywords.filter((keyword) => lowerInput.includes(keyword))

    if (matchedKeywords.length > 0) {
      const confidence = matchedKeywords.length / intentData.keywords.length
      if (confidence > highestConfidence) {
        highestConfidence = confidence
        bestMatch = {
          intent: intentName,
          confidence,
          keywords: matchedKeywords,
        }
      }
    }
  }

  return bestMatch
}

export const chatbotEngine = {
  getGreeting: (role: string): string => {
    const greetings: Record<string, string> = {
      citizen:
        "Bienvenue sur DroughtHelper! Je suis ici pour vous aider à vous préparer et à gérer les conditions de sécheresse. Comment puis-je vous aider aujourd'hui?",
      farmer:
        "Bienvenue! En tant qu'agriculteur, je peux vous aider avec la planification de l'irrigation, la gestion des cultures et les stratégies de résistance à la sécheresse. Que souhaitez-vous savoir?",
      authority:
        "Bienvenue au Tableau de Bord des Autorités. Je peux vous aider avec la gestion des ressources, la diffusion d'alertes et la coordination des crises.",
      ngo: "Bienvenue! Je peux vous aider avec la coordination communautaire, les campagnes de sensibilisation et la planification de la réponse humanitaire.",
      researcher:
        "Bienvenue au Portail de Recherche. Je peux fournir une analyse de données, des indices de sécheresse et des perspectives scientifiques.",
      decision_maker:
        "Bienvenue au Tableau de Bord des Décideurs. Je peux fournir des recommandations politiques et des perspectives stratégiques.",
    }
    return greetings[role] || "Bienvenue sur DroughtHelper!"
  },

  getPhaseResponse: (phase: "before" | "during" | "after", role: string, location: string): string => {
    const phaseMessages: Record<string, Record<string, string>> = {
      before: {
        citizen: `Vous êtes en phase de PRÉVENTION. Voici comment vous préparer à la sécheresse à ${location}:\n• Augmentez votre capacité de stockage d'eau\n• Apprenez les techniques d'économie d'eau\n• Préparez les fournitures d'urgence\n• Restez informé des prévisions\n• Participez aux programmes de préparation communautaire`,
        farmer: `Phase de PRÉVENTION pour les agriculteurs à ${location}:\n• Évaluez vos ressources en eau\n• Planifiez l'infrastructure d'irrigation\n• Sélectionnez les cultures résistantes à la sécheresse\n• Préparez les amendements du sol\n• Consultez les experts agricoles`,
        authority: `Phase de PRÉVENTION pour ${location}:\n• Examinez les plans de gestion de l'eau\n• Préparez les systèmes d'alerte\n• Coordonnez avec les parties prenantes\n• Menez la sensibilisation communautaire\n• Établissez les protocoles d'urgence`,
        ngo: `Phase de PRÉVENTION pour ${location}:\n• Lancez des campagnes de sensibilisation\n• Formez les bénévoles communautaires\n• Établissez les réseaux de soutien\n• Coordonnez avec les autorités\n• Préparez les ressources d'urgence`,
      },
      during: {
        citizen: `Vous êtes en phase de CRISE. Situation actuelle à ${location}:\n• Les restrictions d'eau sont en vigueur\n• Respectez les directives de rationnement\n• Signalez les fuites immédiatement\n• Soutenez les voisins vulnérables\n• Restez à jour sur les alertes`,
        farmer: `Phase de CRISE pour les agriculteurs à ${location}:\n• Mettez en œuvre l'irrigation d'urgence\n• Surveillez l'humidité du sol de près\n• Protégez les cultures à haute valeur\n• Documentez les pertes\n• Coordonnez avec l'autorité de l'eau`,
        authority: `Phase de CRISE pour ${location}:\n• Surveillez les niveaux d'eau toutes les heures\n• Appliquez les restrictions\n• Coordonnez la réponse d'urgence\n• Soutenez les communautés affectées\n• Communiquez les mises à jour régulièrement`,
        ngo: `Phase de CRISE pour ${location}:\n• Distribuez les fournitures d'urgence\n• Soutenez les populations vulnérables\n• Coordonnez avec les autorités\n• Documentez les besoins humanitaires\n• Fournissez un soutien psychosocial`,
      },
      after: {
        citizen: `Vous êtes en phase de RÉCUPÉRATION pour ${location}:\n• Continuez la conservation de l'eau\n• Participez aux efforts de restauration\n• Partagez les expériences de récupération\n• Préparez-vous pour les futures sécheresses\n• Soutenez la reconstruction communautaire`,
        farmer: `Phase de RÉCUPÉRATION pour les agriculteurs à ${location}:\n• Restaurez la santé du sol\n• Replantez les cultures\n• Évaluez les pertes de rendement\n• Accédez aux programmes de récupération\n• Planifiez la résilience`,
        authority: `Phase de RÉCUPÉRATION pour ${location}:\n• Évaluez les dégâts aux infrastructures\n• Planifiez les projets de restauration\n• Évaluez l'efficacité de la réponse\n• Mettez à jour les plans de gestion de l'eau\n• Soutenez la récupération communautaire`,
        ngo: `Phase de RÉCUPÉRATION pour ${location}:\n• Évaluez les dégâts communautaires\n• Organisez la reconstruction\n• Fournissez un soutien continu\n• Partagez les leçons apprises\n• Planifiez les initiatives de résilience`,
      },
    }

    return phaseMessages[phase]?.[role] || `Vous êtes en phase ${phase.toUpperCase()}. Comment puis-je vous aider?`
  },

  getResponse: (input: string, role: string, phase: "before" | "during" | "after", location: string): string => {
    const match = matchIntent(input)

    if (!match) {
      return `Je comprends que vous posez une question sur la gestion de la sécheresse à ${location}. Pouvez-vous être plus précis? Je peux vous aider avec:\n• Conseils d'économie d'eau\n• Prévisions de sécheresse\n• Signalement d'incidents\n• Coordination communautaire\n• Planification de la récupération`
    }

    const intentResponses = INTENTS[match.intent as keyof typeof INTENTS]?.responses
    if (!intentResponses) {
      return "Je ne suis pas sûr de comment vous aider avec cela. Veuillez essayer de poser des questions sur la conservation de l'eau, les prévisions ou le signalement d'incidents."
    }

    const roleResponses = intentResponses[role as keyof typeof intentResponses]
    if (!roleResponses) {
      return "Je n'ai pas de conseils spécifiques pour votre rôle. Veuillez contacter votre autorité locale pour obtenir de l'aide."
    }

    return roleResponses[phase] || "Je suis ici pour vous aider. Quelle information spécifique avez-vous besoin?"
  },
}
