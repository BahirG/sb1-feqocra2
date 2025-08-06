'use client'

import { Building2, Users, FileText, BarChart3, Sparkles, Shield } from 'lucide-react'

const features = [
  {
    icon: Building2,
    title: "Gestion des biens",
    description: "CRUD complet avec génération IA de descriptions attractives pour vos annonces immobilières.",
    color: "text-primary-600"
  },
  {
    icon: Users,
    title: "Locataires intelligents",
    description: "Système de scoring IA et suivi automatisé des candidatures et des relations locataires.",
    color: "text-secondary-600"
  },
  {
    icon: FileText,
    title: "Contrats automatisés",
    description: "Génération et personnalisation automatique des documents légaux et contrats de bail.",
    color: "text-purple-600"
  },
  {
    icon: BarChart3,
    title: "Analytics avancés",
    description: "Rapports de rentabilité et prévisions basées sur l'IA pour optimiser vos investissements.",
    color: "text-orange-600"
  },
  {
    icon: Sparkles,
    title: "IA intégrée",
    description: "Intelligence artificielle pour automatiser les tâches répétitives et améliorer l'efficacité.",
    color: "text-pink-600"
  },
  {
    icon: Shield,
    title: "Sécurité totale",
    description: "Données chiffrées, sauvegardes automatiques et conformité RGPD pour une sécurité maximale.",
    color: "text-green-600"
  }
]

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Fonctionnalités intelligentes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des outils puissants conçus pour simplifier et optimiser 
            chaque aspect de votre gestion immobilière.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="card p-8 hover:scale-105 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 ${feature.color} bg-opacity-10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-300 cursor-pointer">
            <Sparkles className="w-5 h-5 mr-2" />
            Découvrir toutes les fonctionnalités
          </div>
        </div>
      </div>
    </section>
  )
}