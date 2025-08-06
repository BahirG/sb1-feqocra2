import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import OpenAI from 'openai'
import { z } from 'zod'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const generateDescriptionSchema = z.object({
  title: z.string(),
  type: z.string(),
  address: z.string(),
  city: z.string(),
  surface: z.number().optional(),
  rooms: z.number().optional(),
  bedrooms: z.number().optional(),
  bathrooms: z.number().optional(),
  furnished: z.boolean().optional(),
  price: z.number(),
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Non autorisé' }, { status: 401 })
    }

    const body = await request.json()
    const data = generateDescriptionSchema.parse(body)

    const prompt = `Génère une description attractive et professionnelle pour ce bien immobilier :

Type : ${data.type}
Titre : ${data.title}
Adresse : ${data.address}, ${data.city}
Surface : ${data.surface ? `${data.surface}m²` : 'Non spécifiée'}
Pièces : ${data.rooms || 'Non spécifié'}
Chambres : ${data.bedrooms || 'Non spécifié'}
Salles de bain : ${data.bathrooms || 'Non spécifié'}
Meublé : ${data.furnished ? 'Oui' : 'Non'}
Prix : ${data.price}€/mois

La description doit :
- Être accueillante et professionnelle
- Mettre en valeur les atouts du bien
- Être concise mais détaillée (150-250 mots)
- Utiliser un ton moderne et attractif
- Inclure des éléments pratiques (transport, commodités)
- Éviter les superlatifs excessifs

Ne pas mentionner d'informations non fournies.`

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "Tu es un expert en rédaction d'annonces immobilières. Tu crées des descriptions attrayantes qui convertissent les visiteurs en locataires potentiels."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    })

    const description = completion.choices[0]?.message?.content

    if (!description) {
      throw new Error('Aucune description générée')
    }

    return NextResponse.json({ description })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error('Erreur lors de la génération de description:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la génération de la description' },
      { status: 500 }
    )
  }
}