"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Clock, CheckCircle2 } from "lucide-react"

const mockDocuments = [
  {
    id: 1,
    type: "Formulario OS",
    doctor: "Dr. María González",
    date: "2025-10-20",
    status: "autorizado",
  },
  {
    id: 2,
    type: "Orden de Aplicación",
    doctor: "Dr. María González",
    date: "2025-10-21",
    status: "enviado",
  },
  {
    id: 3,
    type: "Consentimiento Informado",
    doctor: "Dr. María González",
    date: "2025-10-22",
    status: "pendiente",
  },
]

export function PatientPanelView() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "autorizado":
        return (
          <Badge className="bg-green-500/10 text-green-700 hover:bg-green-500/20 border-green-500/20">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Autorizado
          </Badge>
        )
      case "enviado":
        return (
          <Badge className="bg-blue-500/10 text-blue-700 hover:bg-blue-500/20 border-blue-500/20">
            <Clock className="w-3 h-3 mr-1" />
            Enviado
          </Badge>
        )
      case "pendiente":
        return (
          <Badge variant="outline" className="text-muted-foreground">
            <Clock className="w-3 h-3 mr-1" />
            Pendiente
          </Badge>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground text-balance">Mis Documentos</h2>
        <p className="text-muted-foreground mt-1">Documentos médicos recibidos por email</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Documentos Recientes</CardTitle>
          <CardDescription>Revise el estado de sus documentos médicos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockDocuments.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{doc.type}</p>
                    <p className="text-sm text-muted-foreground">
                      {doc.doctor} • {new Date(doc.date).toLocaleDateString("es-AR")}
                    </p>
                  </div>
                </div>
                {getStatusBadge(doc.status)}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-accent/30 border-accent">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <FileText className="w-4 h-4 text-primary" />
            </div>
            <div className="space-y-1">
              <p className="font-medium text-foreground">Confirmación por Email</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Recibirá notificaciones por email cuando su médico envíe nuevos documentos o cuando el estado de sus
                documentos cambie. Revise su bandeja de entrada regularmente.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
