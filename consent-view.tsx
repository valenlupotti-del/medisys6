"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, FileCheck, RefreshCw, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ConsentViewProps {
  patient: any
  onBack: () => void
  onSendEmail?: (email: string, type: "patient" | "nursing") => void
  isViewingFromHistory?: boolean
  existingData?: any
}

export function ConsentView({ patient, onBack, onSendEmail, isViewingFromHistory, existingData }: ConsentViewProps) {
  const { toast } = useToast()
  const [isRegenerating, setIsRegenerating] = useState(false)
  const [isSigned, setIsSigned] = useState(false)
  const [documentDate] = useState(existingData?.date || new Date().toLocaleDateString("es-AR"))

  const handleSign = () => {
    setIsSigned(true)

    const patientEmail = patient?.email || "paciente@email.com"
    if (onSendEmail) {
      onSendEmail(patientEmail, "patient")
    }

    toast({
      title: "Consentimiento firmado",
      description: "El consentimiento informado ha sido firmado digitalmente.",
    })
    setTimeout(() => onBack(), 1500)
  }

  const handleRegenerate = () => {
    setIsRegenerating(true)
    setIsSigned(false)
    toast({
      title: "Documento regenerado",
      description: `Nuevo consentimiento creado con fecha ${new Date().toLocaleDateString("es-AR")}`,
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
          <h2 className="text-3xl font-bold text-foreground text-balance">Consentimiento Informado</h2>
          <p className="text-muted-foreground mt-1">
            {isReadOnly
              ? "Visualizando documento del historial"
              : isRegenerating
                ? "Editando documento regenerado con fecha actual"
                : "Firma digital del consentimiento del paciente"}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Documento de Consentimiento</CardTitle>
          <CardDescription>
            {isReadOnly ? `Documento generado el ${documentDate}` : "Revise y firme el consentimiento informado"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg space-y-2">
              <p className="text-sm font-medium">Paciente:</p>
              <p className="text-base">{patient?.name || "No especificado"}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg space-y-2">
              <p className="text-sm font-medium">Médico Tratante:</p>
              <p className="text-base">Dr. María González</p>
            </div>
          </div>

          <div className="p-6 border rounded-lg bg-card space-y-4">
            <h3 className="font-semibold text-lg">Consentimiento para Tratamiento Médico</h3>
            <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>
                Por medio del presente documento, yo {patient?.name || "[Nombre del Paciente]"}, DNI{" "}
                {patient?.dni || "[DNI]"}, declaro haber sido informado/a de manera clara y comprensible sobre el
                tratamiento médico propuesto.
              </p>
              <p>
                He tenido la oportunidad de realizar todas las preguntas necesarias y he recibido respuestas
                satisfactorias. Comprendo los beneficios, riesgos y alternativas del tratamiento propuesto.
              </p>
              <p>
                Autorizo al Dr./Dra. María González y su equipo médico a realizar los procedimientos necesarios para mi
                tratamiento, incluyendo aquellos que puedan surgir durante el mismo.
              </p>
              <p className="font-medium text-foreground pt-2">Doy mi consentimiento de manera libre y voluntaria.</p>
            </div>
          </div>

          {!isReadOnly && (
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onBack}>
                Cancelar
              </Button>
              <Button onClick={handleSign} disabled={isSigned} className="gap-2">
                <FileCheck className="w-4 h-4" />
                {isSigned ? "Firmado" : "Firmar Digitalmente"}
              </Button>
            </div>
          )}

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
