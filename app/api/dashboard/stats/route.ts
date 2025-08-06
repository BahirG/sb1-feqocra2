import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const userId = session.user.id

    // Données de démonstration pour le développement
    const propertiesCount = 2
    const availableProperties = 1
    const tenantsCount = 3
    const activeContracts = 2
    const totalRent = { _sum: { rent: 1850 } }
    const pendingPayments = 1
    const recentPayments = [
      {
        id: "1",
        amount: 1200,
        status: "PAID",
        createdAt: new Date(),
        property: { title: "Appartement T3 Centre-ville" },
        contract: {
          tenant: { firstName: "Marie", lastName: "Dupont" }
        }
      },
      {
        id: "2",
        amount: 650,
        status: "PENDING",
        createdAt: new Date(),
        property: { title: "Studio Moderne Quartier Gare" },
        contract: {
          tenant: { firstName: "Pierre", lastName: "Martin" }
        }
      }
    ]

    const stats = {
      properties: {
        total: propertiesCount,
        available: availableProperties,
        occupied: propertiesCount - availableProperties
      },
      tenants: tenantsCount,
      contracts: activeContracts,
      revenue: {
        monthly: totalRent._sum.rent || 0,
        yearly: (totalRent._sum.rent || 0) * 12
      },
      payments: {
        pending: pendingPayments,
        recent: recentPayments
      },
      monthlyRevenue: [
        { month: "2024-01", amount: 1850 },
        { month: "2024-02", amount: 1850 },
        { month: "2024-03", amount: 1850 }
      ]
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}