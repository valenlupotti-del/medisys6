"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, AlertCircle, Calendar, Shield } from "lucide-react"

interface SignatureViewProps {
  user: { name: string; role: string }
}

export function SignatureView({ user }: SignatureViewProps) {
  const signatureStatus = {
    isActive: true,
    validUntil: "15 de Diciembre, 2025",
    issuer: "AFIP - Argentina",
    certificateType: "Firma Digital Nivel 3",
    holder: user.name,
    dni: "12345678",
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground text-balance">Firma Electrónica</h2>
        <p className="text-muted-foreground mt-1">Estado y validez de su firma digital</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Estado de la Firma
            </CardTitle>
            <CardDescription>Información sobre su certificado digital</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Estado:</span>
              {signatureStatus.isActive ? (
                <Badge variant="default" className="gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Activa
                </Badge>
              ) : (
                <Badge variant="destructive" className="gap-1">
                  <AlertCircle className="w-3 h-3" />
                  Inactiva
                </Badge>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Válida hasta:</span>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {signatureStatus.validUntil}
              </span>
            </div>

            <div className="pt-4 border-t">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Titular:</span>
                  <span className="text-sm font-medium">{signatureStatus.holder}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">DNI:</span>
                  <span className="text-sm font-medium">{signatureStatus.dni}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Tipo:</span>
                  <span className="text-sm font-medium">{signatureStatus.certificateType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Emisor:</span>
                  <span className="text-sm font-medium">{signatureStatus.issuer}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Acciones</CardTitle>
            <CardDescription>Gestione su certificado digital</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full bg-transparent" variant="outline">
              Renovar Certificado
            </Button>
            <Button className="w-full bg-transparent" variant="outline">
              Descargar Certificado
            </Button>
            <Button className="w-full bg-transparent" variant="outline">
              Ver Historial de Firmas
            </Button>
            <Button className="w-full bg-transparent" variant="outline">
              Configurar Firma
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Información Importante</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            Su firma electrónica es válida para todos los documentos generados en el sistema Medisys, incluyendo
            formularios OS, órdenes de aplicación y consentimientos informados.
          </p>
          <p>
            Recuerde renovar su certificado antes de la fecha de vencimiento para evitar interrupciones en la firma de
            documentos.
          </p>
          <p>
            Para cualquier consulta sobre su firma digital, contacte al soporte técnico o a su entidad certificadora.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
