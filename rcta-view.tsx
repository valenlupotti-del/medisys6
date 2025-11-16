"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, CheckCircle2 } from "lucide-react"

interface RCTAViewProps {
  patient: any
  onBack: () => void
}

export function RCTAView({ patient, onBack }: RCTAViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Button>
        <div>
          <h2 className="text-3xl font-bold text-foreground text-balance">RCTA</h2>
          <p className="text-muted-foreground mt-1">Registro Central de Tratamientos Autorizados</p>
        </div>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-500" />
            Estado de Conexión
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-6 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
            <p className="text-lg font-medium text-green-700 dark:text-green-400 text-center">
              Conectado a API de RCTA
            </p>
          </div>

          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">Paciente:</span> {patient.name}
            </p>
            <p>
              <span className="font-medium text-foreground">DNI:</span> {patient.dni}
            </p>
            <p>
              <span className="font-medium text-foreground">Obra Social:</span> {patient.insurance}
            </p>
          </div>

          <div className="flex justify-center pt-4">
            <Button onClick={onBack} size="lg" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Volver
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
