"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Home,
  Building2,
  Users,
  FileText,
  CreditCard,
  Settings,
  BarChart3,
  PlusCircle
} from "lucide-react"

const navigation = [
  {
    name: "Tableau de bord",
    href: "/dashboard",
    icon: Home
  },
  {
    name: "Biens immobiliers",
    href: "/dashboard/properties",
    icon: Building2
  },
  {
    name: "Locataires",
    href: "/dashboard/tenants",
    icon: Users
  },
  {
    name: "Contrats",
    href: "/dashboard/contracts",
    icon: FileText
  },
  {
    name: "Paiements",
    href: "/dashboard/payments",
    icon: CreditCard
  },
  {
    name: "Rapports",
    href: "/dashboard/reports",
    icon: BarChart3
  },
  {
    name: "Paramètres",
    href: "/dashboard/settings",
    icon: Settings
  }
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn("pb-12 w-64", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center space-x-2 mb-6">
            <Building2 className="h-8 w-8 text-blue-600" />
            <h2 className="text-xl font-bold">PropManager AI</h2>
          </div>
          
          <div className="mb-4">
            <Button asChild className="w-full" size="sm">
              <Link href="/dashboard/properties/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Nouveau bien
              </Link>
            </Button>
          </div>

          <ScrollArea className="h-[400px]">
            <div className="space-y-1">
              {navigation.map((item) => (
                <Button
                  key={item.name}
                  variant={pathname === item.href ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    pathname === item.href && "bg-secondary"
                  )}
                  asChild
                >
                  <Link href={item.href}>
                    <item.icon className="mr-2 h-4 w-4" />
                    {item.name}
                  </Link>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}