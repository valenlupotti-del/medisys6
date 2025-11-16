"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { FileText, ClipboardList, FileSignature, Calendar, Eye } from "lucide-react"
import type { ViewType } from "./dashboard-layout"

interface ControlPanelViewProps {
  onViewChange: (view: ViewType, patient?: any) => void
}

export function ControlPanelView({ onViewChange }: ControlPanelViewProps) {
  const recentDocuments = [
    {
      id: 1,
      type: "Formulario OS",
      patient: "Juan Pérez",
      date: "20 Ene 2025, 14:30",
      status: "Enviado",
    },
    {
      id: 2,
      type: "Orden de Aplicación",
      patient: "María García",
      date: "20 Ene 2025, 11:15",
      status: "Enviado",
    },
    {
      id: 3,
      type: "Consentimiento Informado",
      patient: "Carlos López",
      date: "19 Ene 2025, 16:45",
      status: "Firmado",
    },
    {
      id: 4,
      type: "Formulario OS",
      patient: "Ana Martínez",
      date: "19 Ene 2025, 10:20",
      status: "Enviado",
    },
    {
      id: 5,
      type: "Orden de Aplicación",
      patient: "Luis Fernández",
      date: "18 Ene 2025, 15:30",
      status: "Enviado",
    },
  ]

  const mockPatient = {
    id: 1,
    name: "Juan Pérez",
    dni: "12345678",
    email: "juan.perez@email.com",
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground text-balance">Panel de Control</h2>
        <p className="text-muted-foreground mt-1">Gestione documentos y formularios médicos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <CardTitle>Formulario OS</CardTitle>
            <CardDescription>Generar formulario de obra social para autorización de tratamiento</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => onViewChange("os-form", mockPatient)}>
              Crear Formulario OS
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
              <ClipboardList className="w-6 h-6 text-primary" />
            </div>
            <CardTitle>Orden de Aplicación</CardTitle>
            <CardDescription>Crear orden de aplicación de medicamento con dosis y frecuencia</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => onViewChange("order-form", mockPatient)}>
              Crear Orden
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardHeader>
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
              <FileSignature className="w-6 h-6 text-primary" />
            </div>
            <CardTitle>Consentimiento Informado</CardTitle>
            <CardDescription>Generar consentimiento informado para firma digital del paciente</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => onViewChange("consent", mockPatient)}>
              Crear Consentimiento
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Historial de Documentos
              </CardTitle>
              <CardDescription>Últimos documentos generados y su estado</CardDescription>
            </div>
            <Button variant="outline" size="sm">
              Ver Todo
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tipo de Documento</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Fecha de Generación</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentDocuments.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium">{doc.type}</TableCell>
                    <TableCell>{doc.patient}</TableCell>
                    <TableCell>{doc.date}</TableCell>
                    <TableCell>
                      <Badge variant={doc.status === "Firmado" ? "default" : "secondary"}>{doc.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="gap-1">
                        <Eye className="w-4 h-4" />
                        Ver
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
