"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Send, RefreshCw, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ClinicalHistoryViewProps {
  patient: any
  onBack: () => void
  onSendEmail?: (email: string, type: "patient" | "nursing") => void
  isViewingFromHistory?: boolean
  existingData?: any
}

export function ClinicalHistoryView({
  patient,
  onBack,
  onSendEmail,
  isViewingFromHistory,
  existingData,
}: ClinicalHistoryViewProps) {
  const { toast } = useToast()
  const [isRegenerating, setIsRegenerating] = useState(false)

  const [formData, setFormData] = useState({
    // Datos de identificación (pre-filled from patient)
    patientName: existingData?.patientName || patient?.name || "",
    dni: existingData?.dni || patient?.dni || "",
    age: existingData?.age || patient?.age || "",
    insurance: existingData?.insurance || patient?.insurance || "",

    // Motivo de consulta
    consultReason: existingData?.consultReason || "",

    // Antecedentes personales y familiares
    personalHistory: existingData?.personalHistory || "",
    familyHistory: existingData?.familyHistory || "",

    // Enfermedad actual
    currentIllness: existingData?.currentIllness || "",

    // Examen físico
    physicalExam: existingData?.physicalExam || "",

    // Estudios complementarios
    complementaryStudies: existingData?.complementaryStudies || "",

    // Diagnóstico
    diagnosis: existingData?.diagnosis || "",

    // Tratamiento/Consulta
    treatment: existingData?.treatment || "",

    // Evolución y pronóstico
    evolution: existingData?.evolution || "",
    prognosis: existingData?.prognosis || "",

    // Firma/Datos del profesional
    doctorName: existingData?.doctorName || "Dr. María González",
    licenseNumber: existingData?.licenseNumber || "MN 12345 - MP 6789",
    date: existingData?.date || new Date().toLocaleDateString("es-AR"),
  })

  const isReadOnly = isViewingFromHistory && !isRegenerating

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const patientEmail = patient?.email || "paciente@email.com"
    if (onSendEmail) {
      onSendEmail(patientEmail, "patient")
    }

    toast({
      title: "Resumen de historia clínica enviado",
      description: "El documento ha sido generado exitosamente.",
    })
  }

  const handleRegenerate = () => {
    setIsRegenerating(true)
    setFormData({
      ...formData,
      date: new Date().toLocaleDateString("es-AR"),
    })
    toast({
      title: "Documento regenerado",
      description: `Nuevo resumen creado con fecha ${new Date().toLocaleDateString("es-AR")}`,
      duration: 3000,
    })
  }

  const handleDownloadPDF = () => {
    toast({
      title: "Descargando PDF",
      description: "El documento se está descargando...",
    })
    window.print()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-foreground text-balance">Resumen de Historia Clínica</h2>
          <p className="text-muted-foreground mt-1">
            {isReadOnly
              ? "Visualizando documento del historial"
              : isRegenerating
                ? "Editando documento regenerado con fecha actual"
                : "Documento completo de la historia clínica del paciente"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Datos de Identificación */}
        <Card>
          <CardHeader>
            <CardTitle>Datos de Identificación</CardTitle>
            <CardDescription>Información del paciente</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="patientName">Nombre y Apellido</Label>
              <Input
                id="patientName"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dni">DNI</Label>
              <Input
                id="dni"
                name="dni"
                value={formData.dni}
                onChange={handleChange}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Edad</Label>
              <Input
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="insurance">Obra Social</Label>
              <Input
                id="insurance"
                name="insurance"
                value={formData.insurance}
                onChange={handleChange}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
          </CardContent>
        </Card>

        {/* Motivo de Consulta */}
        <Card>
          <CardHeader>
            <CardTitle>Motivo de Consulta</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              name="consultReason"
              value={formData.consultReason}
              onChange={handleChange}
              placeholder="Describa el motivo de la consulta..."
              rows={3}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted border-0" : ""}
            />
          </CardContent>
        </Card>

        {/* Antecedentes */}
        <Card>
          <CardHeader>
            <CardTitle>Antecedentes Personales y Familiares Relevantes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="personalHistory">Antecedentes Personales</Label>
              <Textarea
                id="personalHistory"
                name="personalHistory"
                value={formData.personalHistory}
                onChange={handleChange}
                placeholder="Describa los antecedentes personales del paciente..."
                rows={3}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="familyHistory">Antecedentes Familiares</Label>
              <Textarea
                id="familyHistory"
                name="familyHistory"
                value={formData.familyHistory}
                onChange={handleChange}
                placeholder="Describa los antecedentes familiares relevantes..."
                rows={3}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
          </CardContent>
        </Card>

        {/* Enfermedad Actual */}
        <Card>
          <CardHeader>
            <CardTitle>Enfermedad Actual</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              name="currentIllness"
              value={formData.currentIllness}
              onChange={handleChange}
              placeholder="Describa la enfermedad actual y su evolución..."
              rows={4}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted border-0" : ""}
            />
          </CardContent>
        </Card>

        {/* Examen Físico */}
        <Card>
          <CardHeader>
            <CardTitle>Examen Físico</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              name="physicalExam"
              value={formData.physicalExam}
              onChange={handleChange}
              placeholder="Registre los hallazgos del examen físico..."
              rows={4}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted border-0" : ""}
            />
          </CardContent>
        </Card>

        {/* Estudios Complementarios */}
        <Card>
          <CardHeader>
            <CardTitle>Estudios Complementarios</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              name="complementaryStudies"
              value={formData.complementaryStudies}
              onChange={handleChange}
              placeholder="Detalle los estudios complementarios realizados y resultados..."
              rows={4}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted border-0" : ""}
            />
          </CardContent>
        </Card>

        {/* Diagnóstico */}
        <Card>
          <CardHeader>
            <CardTitle>Diagnóstico</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              placeholder="Indique el diagnóstico..."
              rows={3}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted border-0" : ""}
            />
          </CardContent>
        </Card>

        {/* Tratamiento/Consulta */}
        <Card>
          <CardHeader>
            <CardTitle>Tratamiento / Consulta</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              name="treatment"
              value={formData.treatment}
              onChange={handleChange}
              placeholder="Describa el tratamiento indicado..."
              rows={4}
              disabled={isReadOnly}
              className={isReadOnly ? "bg-muted border-0" : ""}
            />
          </CardContent>
        </Card>

        {/* Evolución y Pronóstico */}
        <Card>
          <CardHeader>
            <CardTitle>Evolución y Pronóstico</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="evolution">Evolución</Label>
              <Textarea
                id="evolution"
                name="evolution"
                value={formData.evolution}
                onChange={handleChange}
                placeholder="Describa la evolución del paciente..."
                rows={3}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prognosis">Pronóstico</Label>
              <Textarea
                id="prognosis"
                name="prognosis"
                value={formData.prognosis}
                onChange={handleChange}
                placeholder="Indique el pronóstico..."
                rows={3}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
          </CardContent>
        </Card>

        {/* Firma y Datos del Profesional */}
        <Card>
          <CardHeader>
            <CardTitle>Firma y Datos del Profesional</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="doctorName">Médico</Label>
              <Input
                id="doctorName"
                name="doctorName"
                value={formData.doctorName}
                onChange={handleChange}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="licenseNumber">Matrícula</Label>
              <Input
                id="licenseNumber"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleChange}
                disabled={isReadOnly}
                className={isReadOnly ? "bg-muted border-0" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Fecha</Label>
              <Input id="date" name="date" value={formData.date} disabled className="bg-muted border-0" />
            </div>
          </CardContent>
        </Card>

        {!isReadOnly && (
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onBack}>
              Cancelar
            </Button>
            <Button type="submit" className="gap-2">
              <Send className="w-4 h-4" />
              Enviar a Paciente
            </Button>
          </div>
        )}

        {isReadOnly && (
          <div className="flex justify-end gap-2">
            <Button type="button" onClick={handleDownloadPDF} variant="outline" className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Descargar PDF
            </Button>
            <Button type="button" onClick={handleRegenerate} variant="secondary" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Regenerar con Fecha Actual
            </Button>
          </div>
        )}
      </form>
    </div>
  )
}
