import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, Users, FileText, BarChart3, Sparkles, Crown } from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Building2,
      title: "Gestion des biens",
      description: "CRUD complet avec génération IA de descriptions attractives"
    },
    {
      icon: Users,
      title: "Locataires intelligents",
      description: "Système de scoring IA et suivi automatisé des candidatures"
    },
    {
      icon: FileText,
      title: "Contrats automatisés",
      description: "Génération et personnalisation automatique des documents"
    },
    {
      icon: BarChart3,
      title: "Analytics avancés",
      description: "Rapports de rentabilité et prévisions basées sur l'IA"
    }
  ]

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
        "Interface mobile"
      ],
      cta: "Commencer gratuitement",
      popular: false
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
        "Automatisations"
      ],
      cta: "Essayer Pro",
      popular: true
    },
    {
      name: "Enterprise",
      price: "99€",
      period: "/mois",
      description: "Pour les professionnels",
      features: [
        "Biens illimités",
        "IA personnalisée",
        "API complète",
        "Support dédié",
        "White-label"
      ],
      cta: "Contacter l'équipe",
      popular: false
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center space-x-2">
            <Building2 className="h-6 w-6 text-blue-600" />
            <span className="font-bold text-xl">PropManager AI</span>
          </div>
          <nav className="flex items-center space-x-4">
            <Button variant="ghost" asChild>
              <Link href="/auth/signin">Connexion</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/signup">Commencer</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container py-24 text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm">
              <Sparkles className="mr-2 h-4 w-4" />
              Propulsé par l'intelligence artificielle
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Gestion immobilière
              <span className="text-blue-600"> intelligente</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Transformez votre gestion immobilière avec PropManager AI. 
              Automatisez vos tâches, optimisez vos revenus et offrez une expérience 
              exceptionnelle à vos locataires.
            </p>
          </div>
          <div className="flex justify-center space-x-4">
            <Button size="lg" asChild>
              <Link href="/auth/signup">
                Essayer gratuitement
              </Link>
            </Button>
            <Button variant="outline" size="lg">
              Voir la démo
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-24">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold">Fonctionnalités intelligentes</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des outils puissants conçus pour simplifier et optimiser 
              chaque aspect de votre gestion immobilière.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <feature.icon className="h-10 w-10 mx-auto text-blue-600 mb-4" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="container py-24">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold">Tarifs transparents</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choisissez le plan qui correspond à vos besoins. 
              Commencez gratuitement, sans engagement.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'border-blue-600 shadow-lg' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1 text-sm text-white">
                      <Crown className="mr-1 h-3 w-3" />
                      Populaire
                    </div>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="text-4xl font-bold">
                    {plan.price}
                    <span className="text-lg font-normal text-muted-foreground">
                      {plan.period}
                    </span>
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={plan.popular ? "default" : "outline"}
                    asChild
                  >
                    <Link href="/auth/signup">
                      {plan.cta}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-50 dark:bg-blue-950/20 py-24">
          <div className="container text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">
                Prêt à révolutionner votre gestion immobilière ?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Rejoignez des centaines de gestionnaires qui font confiance à PropManager AI 
                pour optimiser leur activité immobilière.
              </p>
            </div>
            <Button size="lg" asChild>
              <Link href="/auth/signup">
                Commencer maintenant - C'est gratuit
              </Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Building2 className="h-5 w-5 text-blue-600" />
              <span className="font-semibold">PropManager AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 PropManager AI. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}