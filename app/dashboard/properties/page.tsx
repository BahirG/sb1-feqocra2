"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Badge } from "@/components/ui/badge"
import { 
  Building2, 
  Plus, 
  MapPin, 
  Euro, 
  Home, 
  Users,
  Edit,
  Eye,
  Trash2
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal } from "lucide-react"
import { toast } from "sonner"

interface Property {
  id: string
  title: string
  type: string
  address: string
  city: string
  price: number
  surface?: number
  rooms?: number
  available: boolean
  furnished: boolean
  _count: {
    contracts: number
    payments: number
  }
}

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchProperties()
  }, [])

  const fetchProperties = async () => {
    try {
      const response = await fetch("/api/properties")
      if (response.ok) {
        const data = await response.json()
        setProperties(data)
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des biens:", error)
      toast.error("Erreur lors du chargement des biens")
    } finally {
      setIsLoading(false)
    }
  }

  const deleteProperty = async (id: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce bien ?")) {
      return
    }

    try {
      const response = await fetch(`/api/properties/${id}`, {
        method: "DELETE"
      })

      if (response.ok) {
        toast.success("Bien supprimé avec succès")
        fetchProperties()
      } else {
        toast.error("Erreur lors de la suppression")
      }
    } catch (error) {
      toast.error("Erreur lors de la suppression")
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Biens immobiliers</h1>
            <p className="text-muted-foreground">
              Gérez votre portefeuille immobilier
            </p>
          </div>
          <Button asChild>
            <Link href="/dashboard/properties/new">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau bien
            </Link>
          </Button>
        </div>

        {properties.length === 0 ? (
          <Card>
            <CardContent className="py-12">
              <div className="text-center space-y-4">
                <Building2 className="mx-auto h-12 w-12 text-muted-foreground" />
                <div>
                  <h3 className="text-lg font-semibold">Aucun bien enregistré</h3>
                  <p className="text-muted-foreground">
                    Commencez par ajouter votre premier bien immobilier
                  </p>
                </div>
                <Button asChild>
                  <Link href="/dashboard/properties/new">
                    <Plus className="mr-2 h-4 w-4" />
                    Ajouter un bien
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <Card key={property.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{property.title}</CardTitle>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="mr-1 h-3 w-3" />
                        {property.address}, {property.city}
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/properties/${property.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            Voir détails
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/properties/${property.id}/edit`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          className="text-red-600"
                          onClick={() => deleteProperty(property.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant={property.available ? "default" : "secondary"}>
                      {property.available ? "Disponible" : "Occupé"}
                    </Badge>
                    <Badge variant="outline">
                      {property.type}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center">
                      <Euro className="mr-1 h-3 w-3 text-muted-foreground" />
                      <span>{property.price.toLocaleString()}€/mois</span>
                    </div>
                    {property.surface && (
                      <div className="flex items-center">
                        <Home className="mr-1 h-3 w-3 text-muted-foreground" />
                        <span>{property.surface}m²</span>
                      </div>
                    )}
                    {property.rooms && (
                      <div className="flex items-center col-span-2">
                        <Users className="mr-1 h-3 w-3 text-muted-foreground" />
                        <span>{property.rooms} pièces</span>
                        {property.furnished && " • Meublé"}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="text-xs text-muted-foreground">
                      {property._count.contracts} contrat(s)
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {property._count.payments} paiement(s)
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}