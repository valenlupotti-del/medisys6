"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, Mail, MessageSquare } from "lucide-react"
import { Label } from "@/components/ui/label"
import type { ViewType } from "./dashboard-layout"

interface PatientsViewProps {
  onViewChange: (view: ViewType, patient?: any) => void
}

const mockPatients = [
  {
    id: 1,
    name: "Juan Pérez",
    dni: "12345678",
    age: 45,
    insurance: "OSDE",
    email: "juan.perez@email.com",
    phone: "11-2345-6789",
  },
  {
    id: 2,
    name: "María García",
    dni: "23456789",
    age: 32,
    insurance: "Swiss Medical",
    email: "maria.garcia@email.com",
    phone: "11-3456-7890",
  },
  {
    id: 3,
    name: "Carlos López",
    dni: "34567890",
    age: 58,
    insurance: "Galeno",
    email: "carlos.lopez@email.com",
    phone: "11-4567-8901",
  },
  {
    id: 4,
    name: "Ana Martínez",
    dni: "45678901",
    age: 41,
    insurance: "Medicus",
    email: "ana.martinez@email.com",
    phone: "11-5678-9012",
  },
  {
    id: 5,
    name: "Roberto Fernández",
    dni: "56789012",
    age: 52,
    insurance: "OSIM",
    email: "roberto.fernandez@email.com",
    phone: "11-6789-0123",
  },
]

export function PatientsView({ onViewChange }: PatientsViewProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [showSendLinkModal, setShowSendLinkModal] = useState(false)
  const [sendMethod, setSendMethod] = useState<"email" | "whatsapp" | null>(null)
  const [contactInfo, setContactInfo] = useState("")
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [sentToContact, setSentToContact] = useState("")

  const handlePatientClick = (patient: any) => {
    onViewChange("patient-detail", patient)
  }

  const handleNewPatient = () => {
    setShowSendLinkModal(true)
    setSendMethod(null)
    setContactInfo("")
  }

  const handleManualAdd = () => {
    setShowSendLinkModal(false)
    onViewChange("patient-form")
  }

  const handleSendLink = () => {
    if (!contactInfo) return

    const link = `${window.location.origin}/registro-paciente?doctor=dr-gonzalez`
    setSentToContact(contactInfo)
    setShowSuccessMessage(true)
    setShowSendLinkModal(false)

    // Reset form
    setTimeout(() => {
      setShowSuccessMessage(false)
      setSendMethod(null)
      setContactInfo("")
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground text-balance">Pacientes</h2>
          <p className="text-muted-foreground mt-1">Gestione sus pacientes y formularios</p>
        </div>
        <div className="flex gap-2">
          <Button className="gap-2" onClick={handleNewPatient}>
            <Plus className="w-4 h-4" />
            Nuevo Paciente
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Pacientes</CardTitle>
          <CardDescription>Busque y gestione la información de sus pacientes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o DNI..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>DNI</TableHead>
                  <TableHead>Edad</TableHead>
                  <TableHead>Obra Social</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPatients
                  .filter(
                    (patient) =>
                      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) || patient.dni.includes(searchTerm),
                  )
                  .map((patient) => (
                    <TableRow
                      key={patient.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => handlePatientClick(patient)}
                    >
                      <TableCell className="font-medium">{patient.name}</TableCell>
                      <TableCell>{patient.dni}</TableCell>
                      <TableCell>{patient.age} años</TableCell>
                      <TableCell>{patient.insurance}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {showSendLinkModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-lg mx-4">
            <CardHeader>
              <CardTitle>Agregar Nuevo Paciente</CardTitle>
              <CardDescription>Elija cómo desea agregar al paciente</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!sendMethod ? (
                <div className="space-y-3">
                  <Button
                    onClick={() => setSendMethod("email")}
                    variant="outline"
                    className="w-full h-auto py-6 flex items-center gap-4 justify-start bg-transparent"
                  >
                    <Mail className="w-8 h-8 text-primary" />
                    <div className="text-left">
                      <div className="font-semibold">Enviar Link por Email</div>
                      <div className="text-sm text-muted-foreground">El paciente completa sus datos</div>
                    </div>
                  </Button>

                  <Button
                    onClick={() => setSendMethod("whatsapp")}
                    variant="outline"
                    className="w-full h-auto py-6 flex items-center gap-4 justify-start bg-transparent"
                  >
                    <MessageSquare className="w-8 h-8 text-primary" />
                    <div className="text-left">
                      <div className="font-semibold">Enviar Link por WhatsApp</div>
                      <div className="text-sm text-muted-foreground">El paciente completa sus datos</div>
                    </div>
                  </Button>

                  <Button
                    onClick={handleManualAdd}
                    variant="outline"
                    className="w-full h-auto py-6 flex items-center gap-4 justify-start bg-transparent"
                  >
                    <Plus className="w-8 h-8 text-primary" />
                    <div className="text-left">
                      <div className="font-semibold">Agregar Manualmente</div>
                      <div className="text-sm text-muted-foreground">Usted completa los datos del paciente</div>
                    </div>
                  </Button>

                  <Button onClick={() => setShowSendLinkModal(false)} variant="ghost" className="w-full">
                    Cancelar
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>{sendMethod === "email" ? "Email del Paciente" : "Número de WhatsApp"}</Label>
                    <Input
                      type={sendMethod === "email" ? "email" : "tel"}
                      placeholder={sendMethod === "email" ? "paciente@email.com" : "+54 9 11 1234-5678"}
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      autoFocus
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => {
                        setSendMethod(null)
                        setContactInfo("")
                      }}
                      variant="outline"
                      className="flex-1 bg-transparent"
                    >
                      Volver
                    </Button>
                    <Button onClick={handleSendLink} className="flex-1" disabled={!contactInfo}>
                      Enviar Link
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {showSuccessMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Envío realizado con éxito</h3>
                  <p className="text-muted-foreground mt-1">
                    Link enviado a <span className="font-medium">{sentToContact}</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
