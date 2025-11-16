"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Mail, Save, Building2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function InternalInfoView() {
  const { toast } = useToast()
  const [emails, setEmails] = useState({
    nursing: "enfermeria@medisys.com",
    administration: "administracion@medisys.com",
    billing: "facturacion@medisys.com",
    support: "soporte@medisys.com",
  })

  const handleSave = () => {
    toast({
      title: "Configuración guardada",
      description: "Los correos electrónicos han sido actualizados correctamente.",
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground text-balance">Información Interna</h2>
        <p className="text-muted-foreground mt-1">Configure los correos electrónicos del sistema</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5" />
            Correos Electrónicos Institucionales
          </CardTitle>
          <CardDescription>
            Configure los correos para notificaciones y envío de documentos a diferentes departamentos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="nursing">Enfermería</Label>
            <Input
              id="nursing"
              type="email"
              value={emails.nursing}
              onChange={(e) => setEmails({ ...emails, nursing: e.target.value })}
              placeholder="enfermeria@medisys.com"
            />
            <p className="text-xs text-muted-foreground">
              Correo para envío de órdenes de aplicación y notificaciones de enfermería
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="administration">Administración</Label>
            <Input
              id="administration"
              type="email"
              value={emails.administration}
              onChange={(e) => setEmails({ ...emails, administration: e.target.value })}
              placeholder="administracion@medisys.com"
            />
            <p className="text-xs text-muted-foreground">
              Correo para notificaciones administrativas y gestión de pacientes
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="billing">Facturación</Label>
            <Input
              id="billing"
              type="email"
              value={emails.billing}
              onChange={(e) => setEmails({ ...emails, billing: e.target.value })}
              placeholder="facturacion@medisys.com"
            />
            <p className="text-xs text-muted-foreground">
              Correo para envío de formularios OS y gestión de autorizaciones
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="support">Soporte Técnico</Label>
            <Input
              id="support"
              type="email"
              value={emails.support}
              onChange={(e) => setEmails({ ...emails, support: e.target.value })}
              placeholder="soporte@medisys.com"
            />
            <p className="text-xs text-muted-foreground">Correo para reportes de problemas técnicos y consultas</p>
          </div>

          <Button onClick={handleSave} className="w-full gap-2">
            <Save className="w-4 h-4" />
            Guardar Configuración
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            Información de la Institución
          </CardTitle>
          <CardDescription>Datos generales de la clínica u hospital</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="institution">Nombre de la Institución</Label>
            <Input id="institution" defaultValue="Clínica Medisys" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Dirección</Label>
            <Input id="address" defaultValue="Av. Corrientes 1234, CABA" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Teléfono</Label>
            <Input id="phone" defaultValue="11-4567-8900" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cuit">CUIT</Label>
            <Input id="cuit" defaultValue="30-12345678-9" />
          </div>

          <Button variant="outline" className="w-full gap-2 bg-transparent">
            <Save className="w-4 h-4" />
            Actualizar Información
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
