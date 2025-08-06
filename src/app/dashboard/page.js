'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  Building2, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Plus, 
  BarChart3,
  Home,
  Calendar,
  Bell,
  Settings,
  LogOut
} from 'lucide-react'

// Mock data
const mockStats = {
  properties: 12,
  tenants: 28,
  revenue: 15420,
  occupancy: 92
}

const mockProperties = [
  { id: 1, title: "Appartement T3 Centre-ville", rent: 1200, status: "occupied" },
  { id: 2, title: "Studio Moderne Quartier Gare", rent: 650, status: "available" },
  { id: 3, title: "Maison 4 pièces avec jardin", rent: 1800, status: "occupied" },
]

const mockRecentActivity = [
  { id: 1, type: "payment", message: "Paiement reçu - Appartement T3", time: "Il y a 2h" },
  { id: 2, type: "inquiry", message: "Nouvelle demande de visite", time: "Il y a 4h" },
  { id: 3, type: "maintenance", message: "Demande de réparation", time: "Il y a 1j" },
]

export default function DashboardPage() {
  const [user] = useState({ name: "Jean Dupont", email: "jean@example.com" })

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <Building2 className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">PropManager AI</span>
          </div>
          
          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 px-4 py-3 bg-primary-50 text-primary-600 rounded-xl font-medium">
              <Home className="w-5 h-5" />
              <span>Tableau de bord</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <Building2 className="w-5 h-5" />
              <span>Mes biens</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <Users className="w-5 h-5" />
              <span>Locataires</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <Calendar className="w-5 h-5" />
              <span>Contrats</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              <BarChart3 className="w-5 h-5" />
              <span>Rapports</span>
            </a>
          </nav>
        </div>

        {/* User Menu */}
        <div className="absolute bottom-0 w-64 p-6 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="font-medium text-gray-900">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button className="flex-1 flex items-center justify-center px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
              <Settings className="w-4 h-4" />
            </button>
            <Link href="/" className="flex-1 flex items-center justify-center px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
              <LogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
              <p className="text-gray-600">Bienvenue {user.name}, voici un aperçu de votre activité</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <button className="btn-primary">
                <Plus className="w-4 h-4 mr-2" />
                Nouveau bien
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Biens immobiliers</p>
                  <p className="text-3xl font-bold text-gray-900">{mockStats.properties}</p>
                </div>
                <Building2 className="w-8 h-8 text-primary-600" />
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Locataires</p>
                  <p className="text-3xl font-bold text-gray-900">{mockStats.tenants}</p>
                </div>
                <Users className="w-8 h-8 text-secondary-600" />
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Revenus mensuels</p>
                  <p className="text-3xl font-bold text-gray-900">{mockStats.revenue.toLocaleString()}€</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Taux d'occupation</p>
                  <p className="text-3xl font-bold text-gray-900">{mockStats.occupancy}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Properties List */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Mes biens</h2>
                <button className="text-primary-600 hover:text-primary-700 font-medium">
                  Voir tout
                </button>
              </div>
              <div className="space-y-4">
                {mockProperties.map((property) => (
                  <div key={property.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h3 className="font-medium text-gray-900">{property.title}</h3>
                      <p className="text-sm text-gray-600">{property.rent}€/mois</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      property.status === 'occupied' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {property.status === 'occupied' ? 'Occupé' : 'Disponible'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Activité récente</h2>
                <button className="text-primary-600 hover:text-primary-700 font-medium">
                  Voir tout
                </button>
              </div>
              <div className="space-y-4">
                {mockRecentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium">{activity.message}</p>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Actions rapides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="card p-6 text-left hover:scale-105 transition-all duration-200">
                <Plus className="w-8 h-8 text-primary-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Ajouter un bien</h3>
                <p className="text-sm text-gray-600">Créer une nouvelle propriété</p>
              </button>
              
              <button className="card p-6 text-left hover:scale-105 transition-all duration-200">
                <Users className="w-8 h-8 text-secondary-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Nouveau locataire</h3>
                <p className="text-sm text-gray-600">Ajouter un locataire</p>
              </button>
              
              <button className="card p-6 text-left hover:scale-105 transition-all duration-200">
                <BarChart3 className="w-8 h-8 text-purple-600 mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Générer rapport</h3>
                <p className="text-sm text-gray-600">Rapport de performance</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}