"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Save } from "lucide-react"
import type { ViewType } from "./dashboard-layout"

interface PatientFormViewProps {
  patient?: any
  onBack: () => void
  onViewChange: (view: ViewType) => void
  onPatientSaved?: () => void
}

export function PatientFormView({ patient, onBack, onViewChange, onPatientSaved }: PatientFormViewProps) {
  const [formData, setFormData] = useState({
    name: patient?.name || "",
    dni: patient?.dni || "",
    age: patient?.age || "",
    insurance: patient?.insurance || "",
    email: patient?.email || "",
    phone: patient?.phone || "",
    address: patient?.address || "",
    insuranceNumber: patient?.insuranceNumber || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (onPatientSaved) {
      onPatientSaved()
    }
    onViewChange("patients")
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-foreground text-balance">
            {patient ? "Editar Paciente" : "Nuevo Paciente"}
          </h2>
          <p className="text-muted-foreground mt-1">
            {patient ? "Actualice la información del paciente" : "Complete los datos del nuevo paciente"}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información del Paciente</CardTitle>
          <CardDescription>Complete todos los campos requeridos</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre Completo *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="Ej: Juan Pérez"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dni">DNI *</Label>
                <Input
                  id="dni"
                  value={formData.dni}
                  onChange={(e) => handleChange("dni", e.target.value)}
                  placeholder="Ej: 12345678"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Edad *</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleChange("age", e.target.value)}
                  placeholder="Ej: 45"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="insurance">Obra Social *</Label>
                <Input
                  id="insurance"
                  value={formData.insurance}
                  onChange={(e) => handleChange("insurance", e.target.value)}
                  placeholder="Ej: OSDE"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="insuranceNumber">Número de Afiliado</Label>
                <Input
                  id="insuranceNumber"
                  value={formData.insuranceNumber}
                  onChange={(e) => handleChange("insuranceNumber", e.target.value)}
                  placeholder="Ej: 123456789"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="Ej: paciente@email.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  placeholder="Ej: 11-2345-6789"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  placeholder="Ej: Av. Corrientes 1234"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={onBack}>
                Cancelar
              </Button>
              <Button type="submit" className="gap-2">
                <Save className="w-4 h-4" />
                {patient ? "Guardar Cambios" : "Crear Paciente"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
