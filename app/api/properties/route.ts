import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { z } from 'zod'

const propertySchema = z.object({
  title: z.string().min(1, 'Le titre est requis'),
  description: z.string().optional(),
  type: z.string().min(1, 'Le type est requis'),
  address: z.string().min(1, 'L\'adresse est requise'),
  city: z.string().min(1, 'La ville est requise'),
  postalCode: z.string().min(1, 'Le code postal est requis'),
  price: z.number().positive('Le prix doit être positif'),
  surface: z.number().positive().optional(),
  rooms: z.number().positive().optional(),
  bedrooms: z.number().positive().optional(),
  bathrooms: z.number().positive().optional(),
  furnished: z.boolean().default(false),
  available: z.boolean().default(true),
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    // Données de démonstration pour le développement
    const properties = [
      {
        id: "1",
        title: "Appartement T3 Centre-ville",
        type: "appartement",
        address: "15 rue de la République",
        city: "Lyon",
        postalCode: "69002",
        price: 1200,
        surface: 75,
        rooms: 3,
        bedrooms: 2,
        bathrooms: 1,
        furnished: false,
        available: true,
        description: "Magnifique appartement T3 en plein centre-ville de Lyon...",
        images: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: session.user.id,
        _count: {
          contracts: 1,
          payments: 12
        }
      },
      {
        id: "2",
        title: "Studio Moderne Quartier Gare",
        type: "studio",
        address: "8 avenue Jean Jaurès",
        city: "Lyon",
        postalCode: "69007",
        price: 650,
        surface: 25,
        rooms: 1,
        bedrooms: 1,
        bathrooms: 1,
        furnished: true,
        available: false,
        description: "Studio moderne entièrement meublé proche de la gare...",
        images: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: session.user.id,
        _count: {
          contracts: 1,
          payments: 8
        }
      }
    ]

    return NextResponse.json(properties)
  } catch (error) {
    console.error('Erreur lors de la récupération des biens:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const body = await request.json()
    const data = propertySchema.parse(body)

    // Simuler la vérification des limites du plan
    const userPropertiesCount = 2 // Nombre actuel de biens

    const planLimits = {
      FREE: 5,
      PRO: 50,
      ENTERPRISE: Infinity
    }

    const limit = planLimits[session.user.plan as keyof typeof planLimits] || 5

    if (userPropertiesCount >= limit) {
      return NextResponse.json(
        { error: `Limite de ${limit} biens atteinte pour votre plan` },
        { status: 403 }
      )
    }

    // Simuler la création d'un bien
    const property = {
      id: Date.now().toString(),
      ...data,
      userId: session.user.id,
      createdAt: new Date(),
      updatedAt: new Date(),
      images: []
    }

    return NextResponse.json(property, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error('Erreur lors de la création du bien:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}