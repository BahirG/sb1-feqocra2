import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const propertyUpdateSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  type: z.string().min(1).optional(),
  address: z.string().min(1).optional(),
  city: z.string().min(1).optional(),
  postalCode: z.string().min(1).optional(),
  price: z.number().positive().optional(),
  surface: z.number().positive().optional(),
  rooms: z.number().positive().optional(),
  bedrooms: z.number().positive().optional(),
  bathrooms: z.number().positive().optional(),
  furnished: z.boolean().optional(),
  available: z.boolean().optional(),
})

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const property = await prisma.property.findFirst({
      where: {
        id: params.id,
        userId: session.user.id
      },
      include: {
        contracts: {
          include: {
            tenant: true
          }
        },
        payments: {
          orderBy: {
            dueDate: 'desc'
          }
        }
      }
    })

    if (!property) {
      return NextResponse.json({ error: 'Bien non trouvé' }, { status: 404 })
    }

    return NextResponse.json(property)
  } catch (error) {
    console.error('Erreur lors de la récupération du bien:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const body = await request.json()
    const data = propertyUpdateSchema.parse(body)

    const property = await prisma.property.updateMany({
      where: {
        id: params.id,
        userId: session.user.id
      },
      data
    })

    if (property.count === 0) {
      return NextResponse.json({ error: 'Bien non trouvé' }, { status: 404 })
    }

    const updatedProperty = await prisma.property.findUnique({
      where: { id: params.id }
    })

    return NextResponse.json(updatedProperty)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error('Erreur lors de la mise à jour du bien:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const property = await prisma.property.deleteMany({
      where: {
        id: params.id,
        userId: session.user.id
      }
    })

    if (property.count === 0) {
      return NextResponse.json({ error: 'Bien non trouvé' }, { status: 404 })
    }

    return NextResponse.json({ message: 'Bien supprimé avec succès' })
  } catch (error) {
    console.error('Erreur lors de la suppression du bien:', error)
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    )
  }
}