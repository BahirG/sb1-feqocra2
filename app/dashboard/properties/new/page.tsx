import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { PropertyForm } from "@/components/forms/property-form"

export default function NewPropertyPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Nouveau bien immobilier</h1>
          <p className="text-muted-foreground">
            Ajoutez un nouveau bien à votre portefeuille
          </p>
        </div>

        <PropertyForm />
      </div>
    </DashboardLayout>
  )
}