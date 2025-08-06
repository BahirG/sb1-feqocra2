"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { 
  Building2, 
  Users, 
  FileText, 
  CreditCard, 
  TrendingUp, 
  AlertCircle,
  Euro,
  Calendar
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface DashboardStats {
  properties: {
    total: number
    available: number
    occupied: number
  }
  tenants: number
  contracts: number
  revenue: {
    monthly: number
    yearly: number
  }
  payments: {
    pending: number
    recent: any[]
  }
}

export default function DashboardPage() {
  const { data: session } = useSession()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/dashboard/stats")
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des statistiques:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Tableau de bord</h1>
          <p className="text-muted-foreground">
            Bienvenue {session?.user?.name}, voici un aperçu de votre activité.
          </p>
        </div>

        {/* Statistiques principales */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Biens immobiliers</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.properties.total || 0}</div>
              <p className="text-xs text-muted-foreground">
                {stats?.properties.available || 0} disponibles, {stats?.properties.occupied || 0} occupés
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Locataires</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.tenants || 0}</div>
              <p className="text-xs text-muted-foreground">
                Locataires actifs
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenus mensuels</CardTitle>
              <Euro className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats?.revenue.monthly ? `${stats.revenue.monthly.toLocaleString()}€` : "0€"}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats?.revenue.yearly ? `${stats.revenue.yearly.toLocaleString()}€` : "0€"} par an
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Paiements en attente</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.payments.pending || 0}</div>
              <p className="text-xs text-muted-foreground">
                À traiter
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Actions rapides */}
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>
              Commencez par créer votre premier bien immobilier
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <Link href="/dashboard/properties/new">
                  <Building2 className="mr-2 h-4 w-4" />
                  Ajouter un bien
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/dashboard/tenants/new">
                  <Users className="mr-2 h-4 w-4" />
                  Nouveau locataire
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/dashboard/contracts/new">
                  <FileText className="mr-2 h-4 w-4" />
                  Créer un contrat
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Paiements récents */}
        {stats?.payments.recent && stats.payments.recent.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Paiements récents</CardTitle>
              <CardDescription>
                Dernières transactions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.payments.recent.map((payment: any) => (
                  <div key={payment.id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">
                        {payment.property?.title}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {payment.contract?.tenant ? 
                          `${payment.contract.tenant.firstName} ${payment.contract.tenant.lastName}` :
                          'Locataire inconnu'
                        }
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {payment.amount}€
                      </p>
                      <Badge variant={payment.status === 'PAID' ? 'default' : 'secondary'}>
                        {payment.status === 'PAID' ? 'Payé' : 'En attente'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Plan d'abonnement */}
        <Card>
          <CardHeader>
            <CardTitle>Plan d'abonnement</CardTitle>
            <CardDescription>
              Votre plan actuel et ses limites
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <Badge className="bg-blue-600">
                    {session?.user?.plan || 'FREE'}
                  </Badge>
                  {session?.user?.plan === 'FREE' && (
                    <span className="text-sm text-muted-foreground">
                      ({stats?.properties.total || 0}/5 biens)
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {session?.user?.plan === 'FREE' 
                    ? 'Plan gratuit - Limité à 5 biens'
                    : 'Plan payant avec fonctionnalités avancées'
                  }
                </p>
              </div>
              {session?.user?.plan === 'FREE' && (
                <Button>Passer à Pro</Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}