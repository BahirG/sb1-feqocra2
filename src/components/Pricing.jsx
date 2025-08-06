'use client'

import { Link } from 'react-router-dom'
import { Check, Crown, Zap } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: '9',
    period: 'mois',
    description: 'Parfait pour débuter',
    features: [
      'Jusqu\'à 5 projets',
      'Support email',
      'Stockage 10GB',
      'Accès aux templates de base'
    ],
    popular: false
  },
  {
    name: 'Pro',
    price: '29',
    period: 'mois',
    description: 'Pour les professionnels',
    features: [
      'Projets illimités',
      'Support prioritaire',
      'Stockage 100GB',
      'Tous les templates',
      'Analytics avancées',
      'Collaboration équipe'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: '99',
    period: 'mois',
    description: 'Pour les grandes équipes',
    features: [
      'Tout du plan Pro',
      'Support dédié 24/7',
      'Stockage illimité',
      'API personnalisée',
      'Formation équipe',
      'SLA garanti'
    ],
    popular: false
  }
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choisissez votre plan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des tarifs transparents pour tous vos besoins. Commencez gratuitement et évoluez selon votre croissance.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-xl border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                plan.popular 
                  ? 'border-blue-500 scale-105' 
                  : 'border-gray-200'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                    <Crown className="w-4 h-4 mr-2" />
                    Plus populaire
                  </div>
                </div>
              )}

              <div className="p-8">
                {/* Plan Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}€</span>
                    <span className="text-gray-600 ml-2">/{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  to="/login"
                  className={`block w-full text-center py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:shadow-xl transform hover:-translate-y-1'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Commencer maintenant
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Comparaison détaillée
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Fonctionnalités</th>
                  {plans.map((plan, index) => (
                    <th key={index} className="text-center py-4 px-6 font-semibold text-gray-900">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Nombre de projets', values: ['5', 'Illimité', 'Illimité'] },
                  { feature: 'Stockage', values: ['10GB', '100GB', 'Illimité'] },
                  { feature: 'Support', values: ['Email', 'Prioritaire', '24/7 Dédié'] },
                  { feature: 'Templates', values: ['Basiques', 'Tous', 'Tous + Personnalisés'] },
                  { feature: 'Analytics', values: ['❌', '✅', '✅'] },
                  { feature: 'API', values: ['❌', '❌', '✅'] },
                  { feature: 'Formation', values: ['❌', '❌', '✅'] }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{row.feature}</td>
                    {row.values.map((value, valueIndex) => (
                      <td key={valueIndex} className="py-4 px-6 text-center text-gray-700">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Questions fréquentes
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                question: "Puis-je changer de plan à tout moment ?",
                answer: "Oui, vous pouvez upgrader ou downgrader votre plan à tout moment. Les changements prennent effet immédiatement."
              },
              {
                question: "Y a-t-il un engagement ?",
                answer: "Aucun engagement requis. Vous pouvez annuler votre abonnement à tout moment sans frais."
              },
              {
                question: "Que se passe-t-il après l'essai gratuit ?",
                answer: "Après 14 jours, vous devrez choisir un plan payant pour continuer à utiliser toutes les fonctionnalités."
              },
              {
                question: "Les prix incluent-ils la TVA ?",
                answer: "Les prix affichés sont HT. La TVA sera ajoutée selon votre localisation lors du paiement."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-white rounded-xl shadow-lg border border-gray-200 text-gray-700">
            <Zap className="w-5 h-5 mr-2 text-yellow-500" />
            Toutes les fonctionnalités avec essai gratuit de 14 jours
          </div>
        </div>
      </div>
    </div>

export default plans
  )
}