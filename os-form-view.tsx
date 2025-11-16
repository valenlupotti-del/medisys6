"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Send, RefreshCw, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface OSFormViewProps {
  patient: any
  onBack: () => void
  onSendEmail?: (email: string, type: "patient" | "nursing") => void
  isViewingFromHistory?: boolean
  existingData?: any
}

export function OSFormView({ patient, onBack, onSendEmail, isViewingFromHistory, existingData }: OSFormViewProps) {
  const { toast } = useToast()
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [formData, setFormData] = useState({
    patientName: existingData?.patientName || patient?.name || "",
    patientDNI: existingData?.patientDNI || patient?.dni || "",
    patientAge: existingData?.patientAge || patient?.age || "",
    insurance: existingData?.insurance || patient?.insurance || "",
    doctorName: existingData?.doctorName || "Dr. María González",
    diagnosis: existingData?.diagnosis || "",
    treatment: existingData?.treatment || "",
    observations: existingData?.observations || "",
    date: existingData?.date || new Date().toLocaleDateString("es-AR"),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const patientEmail = patient?.email || "paciente@email.com"
    if (onSendEmail) {
      onSendEmail(patientEmail, "patient")
    }

    toast({
      title: "Formulario enviado",
      description: "El formulario OS ha sido firmado y enviado.",
    })
    setTimeout(() => onBack(), 1500)
  }

  const handleRegenerate = () => {
    setIsRegenerating(true)
    setFormData({ ...formData, date: new Date().toLocaleDateString("es-AR") })
    toast({
      title: "Documento regenerado",
      description: `Nuevo formulario creado con fecha ${new Date().toLocaleDateString("es-AR")}`,
      duration: 3000,
    })
  }

  const handleDownloadPDF = () => {
    toast({
      title: "Descargando PDF",
      description: "El documento se está descargando...",
    })
    // Simulate PDF download - in production this would generate actual PDF
    window.print()
  }

  const isReadOnly = isViewingFromHistory && !isRegenerating

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-foreground text-balance">Formulario Obra Social</h2>
          <p className="text-muted-foreground mt-1">
            {isReadOnly
              ? "Visualizando documento del historial"
              : isRegenerating
                ? "Editando documento regenerado con fecha actual"
                : "Complete la información del paciente y obra social"}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Datos del Formulario</CardTitle>
          <CardDescription>
            {isReadOnly
              ? `Documento generado el ${formData.date}`
              : "Información requerida para la autorización de la obra social"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="patientName">Nombre del Paciente</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.patientName}
                  </div>
                ) : (
                  <Input
                    id="patientName"
                    value={formData.patientName}
                    onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientDNI">DNI</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.patientDNI}
                  </div>
                ) : (
                  <Input
                    id="patientDNI"
                    value={formData.patientDNI}
                    onChange={(e) => setFormData({ ...formData, patientDNI: e.target.value })}
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientAge">Edad</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.patientAge}
                  </div>
                ) : (
                  <Input
                    id="patientAge"
                    type="number"
                    value={formData.patientAge}
                    onChange={(e) => setFormData({ ...formData, patientAge: e.target.value })}
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="insurance">Obra Social</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.insurance}
                  </div>
                ) : (
                  <Input
                    id="insurance"
                    value={formData.insurance}
                    onChange={(e) => setFormData({ ...formData, insurance: e.target.value })}
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="doctorName">Médico Tratante</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.doctorName}
                  </div>
                ) : (
                  <Input
                    id="doctorName"
                    value={formData.doctorName}
                    onChange={(e) => setFormData({ ...formData, doctorName: e.target.value })}
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnóstico</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.diagnosis}
                  </div>
                ) : (
                  <Input
                    id="diagnosis"
                    value={formData.diagnosis}
                    onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                    placeholder="Ingrese el diagnóstico"
                    required
                  />
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="treatment">Tratamiento Solicitado</Label>
              {isReadOnly ? (
                <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                  {formData.treatment}
                </div>
              ) : (
                <Input
                  id="treatment"
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  placeholder="Describa el tratamiento"
                  required
                />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="observations">Observaciones</Label>
              {isReadOnly ? (
                <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground min-h-24">
                  {formData.observations || "Sin observaciones"}
                </div>
              ) : (
                <textarea
                  id="observations"
                  value={formData.observations}
                  onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
                  className="w-full min-h-24 px-3 py-2 rounded-lg border border-input bg-background text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Observaciones adicionales..."
                />
              )}
            </div>

            {!isReadOnly && (
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button type="button" variant="outline" onClick={onBack}>
                  Cancelar
                </Button>
                <Button type="submit" className="gap-2">
                  <Send className="w-4 h-4" />
                  Firmar y Enviar
                </Button>
              </div>
            )}
          </form>

          {isReadOnly && (
            <div className="flex justify-end gap-2 pt-4 border-t mt-6">
              <Button onClick={handleDownloadPDF} variant="outline" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Descargar PDF
              </Button>
              <Button onClick={handleRegenerate} variant="secondary" className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Regenerar con Fecha Actual
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
