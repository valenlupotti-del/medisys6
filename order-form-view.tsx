"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Send, RefreshCw, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface OrderFormViewProps {
  patient: any
  onBack: () => void
  onSendEmail?: (email: string, type: "patient" | "nursing") => void
  isViewingFromHistory?: boolean
  existingData?: any
}

export function OrderFormView({
  patient,
  onBack,
  onSendEmail,
  isViewingFromHistory,
  existingData,
}: OrderFormViewProps) {
  const { toast } = useToast()
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [formData, setFormData] = useState({
    patientName: existingData?.patientName || patient?.name || "",
    drug: existingData?.drug || "",
    dose: existingData?.dose || "",
    route: existingData?.route || "",
    frequency: existingData?.frequency || "",
    date: existingData?.date || new Date().toISOString().split("T")[0],
    observations: existingData?.observations || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (onSendEmail) {
      onSendEmail("enfermeria@medisys.com", "nursing")
    }

    toast({
      title: "Orden enviada",
      description: "La orden de aplicación ha sido enviada al área de enfermería.",
    })
    setTimeout(() => onBack(), 1500)
  }

  const handleRegenerate = () => {
    setIsRegenerating(true)
    setFormData({ ...formData, date: new Date().toISOString().split("T")[0] })
    toast({
      title: "Documento regenerado",
      description: `Nueva orden creada con fecha ${new Date().toLocaleDateString("es-AR")}`,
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

  const isReadOnly = isViewingFromHistory && !isRegenerating

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-foreground text-balance">Orden de Aplicación</h2>
          <p className="text-muted-foreground mt-1">
            {isReadOnly
              ? "Visualizando documento del historial"
              : isRegenerating
                ? "Editando documento regenerado con fecha actual"
                : "Genere una orden para el área de enfermería"}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Datos de la Orden</CardTitle>
          <CardDescription>
            {isReadOnly
              ? `Documento generado el ${new Date(formData.date).toLocaleDateString("es-AR")}`
              : "Complete la información del medicamento y su aplicación"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="patientName">Paciente</Label>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="drug">Droga / Medicamento</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.drug}
                  </div>
                ) : (
                  <Input
                    id="drug"
                    value={formData.drug}
                    onChange={(e) => setFormData({ ...formData, drug: e.target.value })}
                    placeholder="Ej: Paracetamol"
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="dose">Dosis</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.dose}
                  </div>
                ) : (
                  <Input
                    id="dose"
                    value={formData.dose}
                    onChange={(e) => setFormData({ ...formData, dose: e.target.value })}
                    placeholder="Ej: 500mg"
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="route">Vía de Administración</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.route}
                  </div>
                ) : (
                  <Input
                    id="route"
                    value={formData.route}
                    onChange={(e) => setFormData({ ...formData, route: e.target.value })}
                    placeholder="Ej: Oral, IV, IM"
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="frequency">Frecuencia</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {formData.frequency}
                  </div>
                ) : (
                  <Input
                    id="frequency"
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                    placeholder="Ej: Cada 8 horas"
                    required
                  />
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Fecha de Inicio</Label>
                {isReadOnly ? (
                  <div className="px-3 py-2 rounded-lg border border-input bg-muted text-foreground">
                    {new Date(formData.date).toLocaleDateString("es-AR")}
                  </div>
                ) : (
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                )}
              </div>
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
                  placeholder="Instrucciones especiales o precauciones..."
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
                  Enviar a Enfermería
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
