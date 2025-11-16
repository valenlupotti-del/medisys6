"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Edit, FileText, ClipboardList, FileCheck, Calendar, Eye, Network, FileSpreadsheet } from 'lucide-react'
import type { ViewType } from "./dashboard-layout"

interface PatientDetailViewProps {
  patient: any
  onBack: () => void
  onViewChange: (view: ViewType, patient?: any, documentData?: any) => void
  onSendEmail: (recipient: string, type: "patient" | "nursing") => void
}

export function PatientDetailView({ patient, onBack, onViewChange, onSendEmail }: PatientDetailViewProps) {
  const handleEdit = () => {
    onViewChange("patient-form", patient)
  }

  const documentHistory = [
    {
      id: 1,
      type: patient.insurance === "OSIM" ? "osim-form" : "os-form",
      displayType: patient.insurance === "OSIM" ? "Formulario OSIM" : "Formulario OS",
      date: "20/01/2025 14:30",
      status: "Enviado",
      recipient: patient.email,
      data: {
        patientName: patient.name,
        patientDNI: patient.dni,
        patientAge: patient.age,
        insurance: patient.insurance,
        doctorName: "Dr. María González",
        diagnosis: "Tratamiento oncológico",
        treatment: "Quimioterapia",
        observations: "Paciente en buen estado general",
      },
    },
    {
      id: 2,
      type: "order-form",
      displayType: "Orden de Aplicación",
      date: "18/01/2025 10:15",
      status: "Enviado",
      recipient: "enfermeria@medisys.com",
      data: {
        patientName: patient.name,
        drug: "Paclitaxel",
        dose: "175 mg/m²",
        route: "Intravenosa",
        frequency: "Cada 21 días",
        date: "2025-01-18",
        observations: "Premedicación con antihistamínicos",
      },
    },
    {
      id: 3,
      type: "consent",
      displayType: "Consentimiento Informado",
      date: "15/01/2025 16:45",
      status: "Firmado",
      recipient: patient.email,
      data: {},
    },
    {
      id: 4,
      type: patient.insurance === "OSIM" ? "osim-form" : "os-form",
      displayType: patient.insurance === "OSIM" ? "Formulario OSIM" : "Formulario OS",
      date: "10/01/2025 11:20",
      status: "Enviado",
      recipient: patient.email,
      data: {
        patientName: patient.name,
        patientDNI: patient.dni,
        patientAge: patient.age,
        insurance: patient.insurance,
        doctorName: "Dr. María González",
        diagnosis: "Control post-tratamiento",
        treatment: "Análisis de laboratorio",
        observations: "Control de rutina",
      },
    },
  ]

  const handleOpenDocument = (doc: any) => {
    onViewChange(doc.type, patient, doc.data)
  }

  const handleCreateOSForm = () => {
    if (patient.insurance === "OSIM") {
      onViewChange("osim-form", patient)
    } else {
      onViewChange("os-form", patient)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Volver
          </Button>
          <div>
            <h2 className="text-3xl font-bold text-foreground text-balance">Detalle del Paciente</h2>
            <p className="text-muted-foreground mt-1">Información completa del paciente</p>
          </div>
        </div>
        <Button onClick={handleEdit} className="gap-2">
          <Edit className="w-4 h-4" />
          Editar
        </Button>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Información Personal</CardTitle>
            <CardDescription>Datos básicos del paciente</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Nombre Completo</p>
                <p className="font-medium">{patient.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">DNI</p>
                <p className="font-medium">{patient.dni}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Edad</p>
                <p className="font-medium">{patient.age} años</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Obra Social</p>
                <Badge variant="secondary">{patient.insurance}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{patient.email}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Teléfono</p>
                <p className="font-medium">{patient.phone}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardHeader>
            <CardTitle>Generar Documentos</CardTitle>
            <CardDescription>Crear formularios y órdenes para este paciente</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <Button
                size="lg"
                className="h-24 flex-col gap-2 bg-primary hover:bg-primary/90"
                onClick={handleCreateOSForm}
              >
                <FileText className="w-8 h-8" />
                <span className="font-semibold text-center text-sm">
                  {patient.insurance === "OSIM" ? "Formulario OSIM" : "Formulario OS"}
                </span>
              </Button>
              <Button
                size="lg"
                className="h-24 flex-col gap-2 bg-primary hover:bg-primary/90"
                onClick={() => onViewChange("order-form", patient)}
              >
                <ClipboardList className="w-8 h-8" />
                <span className="font-semibold text-center text-sm">Orden de Aplicación</span>
              </Button>
              <Button
                size="lg"
                className="h-24 flex-col gap-2 bg-primary hover:bg-primary/90"
                onClick={() => onViewChange("consent", patient)}
              >
                <FileCheck className="w-8 h-8" />
                <span className="font-semibold text-center text-sm">Consentimiento</span>
              </Button>
              <Button
                size="lg"
                className="h-24 flex-col gap-2 bg-primary hover:bg-primary/90"
                onClick={() => onViewChange("clinical-history", patient)}
              >
                <FileSpreadsheet className="w-8 h-8" />
                <span className="font-semibold text-center text-sm">Historia Clínica</span>
              </Button>
              <Button
                size="lg"
                className="h-24 flex-col gap-2 bg-primary hover:bg-primary/90"
                onClick={() => onViewChange("rcta", patient)}
              >
                <Network className="w-8 h-8" />
                <span className="font-semibold text-center text-sm">RCTA</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
