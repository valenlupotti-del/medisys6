"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { FileText, Users, Pill, Calendar } from "lucide-react"

export function ReportsView() {
  const clinicalReports = [
    {
      patient: "Juan Pérez",
      lastTreatment: "15 de Enero, 2025",
      nextApplication: "22 de Enero, 2025",
      status: "En Progreso",
      statusColor: "default" as const,
    },
    {
      patient: "María García",
      lastTreatment: "18 de Enero, 2025",
      nextApplication: "25 de Enero, 2025",
      status: "En Progreso",
      statusColor: "default" as const,
    },
    {
      patient: "Carlos López",
      lastTreatment: "20 de Enero, 2025",
      nextApplication: "27 de Enero, 2025",
      status: "Completado",
      statusColor: "secondary" as const,
    },
    {
      patient: "Ana Martínez",
      lastTreatment: "12 de Enero, 2025",
      nextApplication: "19 de Enero, 2025",
      status: "Pendiente",
      statusColor: "outline" as const,
    },
  ]

  const operationalReports = [
    {
      insurance: "OSDE",
      avgAuthTime: "2.5 días",
      rejections: 3,
      approvalRate: "92%",
    },
    {
      insurance: "Swiss Medical",
      avgAuthTime: "3.1 días",
      rejections: 5,
      approvalRate: "88%",
    },
    {
      insurance: "Galeno",
      avgAuthTime: "1.8 días",
      rejections: 2,
      approvalRate: "95%",
    },
    {
      insurance: "Medicus",
      avgAuthTime: "2.2 días",
      rejections: 4,
      approvalRate: "90%",
    },
  ]

  const doctorProductivity = [
    {
      doctor: "Dr. Rodríguez",
      patients: 45,
      treatments: 128,
      avgTime: "25 min",
    },
    {
      doctor: "Dra. Fernández",
      patients: 38,
      treatments: 102,
      avgTime: "28 min",
    },
    {
      doctor: "Dr. Martínez",
      patients: 52,
      treatments: 145,
      avgTime: "22 min",
    },
  ]

  const doctorMetrics = {
    formsCompleted: 45,
    patientsSeenThisMonth: 38,
    prescriptionsIssued: 52,
    documentsGenerated: 127,
  }

  const prescriptionDetails = [
    { medication: "Paracetamol 500mg", quantity: 12, lastPrescribed: "20 Ene 2025" },
    { medication: "Ibuprofeno 400mg", quantity: 8, lastPrescribed: "19 Ene 2025" },
    { medication: "Amoxicilina 500mg", quantity: 15, lastPrescribed: "18 Ene 2025" },
    { medication: "Omeprazol 20mg", quantity: 10, lastPrescribed: "17 Ene 2025" },
    { medication: "Losartán 50mg", quantity: 7, lastPrescribed: "16 Ene 2025" },
  ]

  const monthlyPatients = [
    { date: "20 Ene 2025", patient: "Juan Pérez", type: "Consulta", duration: "30 min" },
    { date: "20 Ene 2025", patient: "María García", type: "Control", duration: "20 min" },
    { date: "19 Ene 2025", patient: "Carlos López", type: "Consulta", duration: "45 min" },
    { date: "19 Ene 2025", patient: "Ana Martínez", type: "Seguimiento", duration: "25 min" },
    { date: "18 Ene 2025", patient: "Luis Fernández", type: "Consulta", duration: "35 min" },
  ]

  const formsBreakdown = [
    { type: "Formularios OS", count: 18, percentage: "40%" },
    { type: "Órdenes de Aplicación", count: 15, percentage: "33%" },
    { type: "Consentimientos Informados", count: 12, percentage: "27%" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground text-balance">Mis Reportes</h2>
        <p className="text-muted-foreground mt-1">Estadísticas de su actividad médica</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Formularios Completados</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctorMetrics.formsCompleted}</div>
            <p className="text-xs text-muted-foreground">Este mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pacientes Atendidos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctorMetrics.patientsSeenThisMonth}</div>
            <p className="text-xs text-muted-foreground">Este mes</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Medicamentos Recetados</CardTitle>
            <Pill className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctorMetrics.prescriptionsIssued}</div>
            <p className="text-xs text-muted-foreground">Recetas emitidas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documentos Generados</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctorMetrics.documentsGenerated}</div>
            <p className="text-xs text-muted-foreground">Total este mes</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Desglose de Formularios</CardTitle>
          <CardDescription>Tipos de documentos completados este mes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tipo de Documento</TableHead>
                  <TableHead>Cantidad</TableHead>
                  <TableHead>Porcentaje</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formsBreakdown.map((form, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{form.type}</TableCell>
                    <TableCell>{form.count}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{form.percentage}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Medicamentos Más Recetados</CardTitle>
          <CardDescription>Detalle de prescripciones emitidas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Medicamento</TableHead>
                  <TableHead>Cantidad Recetada</TableHead>
                  <TableHead>Última Prescripción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescriptionDetails.map((prescription, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{prescription.medication}</TableCell>
                    <TableCell>{prescription.quantity}</TableCell>
                    <TableCell>{prescription.lastPrescribed}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pacientes Atendidos Este Mes</CardTitle>
          <CardDescription>Últimas consultas realizadas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Tipo de Consulta</TableHead>
                  <TableHead>Duración</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthlyPatients.map((visit, index) => (
                  <TableRow key={index}>
                    <TableCell>{visit.date}</TableCell>
                    <TableCell className="font-medium">{visit.patient}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{visit.type}</Badge>
                    </TableCell>
                    <TableCell>{visit.duration}</TableCell>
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
