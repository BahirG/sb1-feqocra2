'use client'

import Link from 'next/link'
import { Check, Crown, Zap } from 'lucide-react'

const plans = [
  {
    name: "Gratuit",
    price: "0€",
    period: "/mois",
    description: "Parfait pour débuter",
    features: [
      "Jusqu'à 5 biens",
      "Gestion de base",
      "Support email",
      "Interface mobile",
      "Rapports simples"
    ],
    cta: "Commencer gratuitement",
    popular: false,
    color: "border-gray-200"
  },
  {
    name: "Pro",
    price: "29€",
    period: "/mois",
    description: "Pour les gestionnaires actifs",
    features: [
      "Jusqu'à 50 biens",
      "IA avancée incluse",
      "Rapports détaillés",
      "Support prioritaire",
      "Automatisations",
      "API complète",
      "Intégrations tierces"
    ],
    cta: "Essayer Pro",
    popular: true,
    color: "border-primary-600 ring-2 ring-primary-600"
  },
  {
    name: "Enterprise",
    price: "99€",
    period: "/mois",
    description: "Pour les professionnels",
    features: [
      "Biens illimités",
      "IA personnalisée",
      "Rapports avancés",
      "Support dédié",
      "White-label",
      "SLA garanti",
      "Formation incluse"
    ],
    cta: "Contacter l'équipe",
    popular: false,
    color: "border-secondary-600"
  }
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tarifs transparents
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choisissez le plan qui correspond à vos besoins. 
            Commencez gratuitement, sans engagement.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-white rounded-2xl shadow-xl border-2 ${plan.color} p-8 hover:scale-105 transition-all duration-300`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-full text-sm font-semibold shadow-lg">
                    <Crown className="w-4 h-4 mr-1" />
                    Populaire
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {plan.price}
                  <span className="text-lg font-normal text-gray-600">{plan.period}</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link 
                href="/login" 
                className={`block w-full text-center py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                  plan.popular 
                    ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white hover:shadow-xl transform hover:-translate-y-1' 
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-white rounded-xl shadow-lg border border-gray-200 text-gray-700">
            <Zap className="w-5 h-5 mr-2 text-yellow-500" />
            Toutes les fonctionnalités avec essai gratuit de 14 jours
          </div>
        </div>
      </div>
    </section>
  )
}