"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { FileText, ClipboardList, FileCheck, Network, X, ArrowRight, Plus, Search, FileSpreadsheet } from "lucide-react"
import type { ViewType } from "./dashboard-layout"

interface WorkflowBuilderViewProps {
  onStartWorkflow: (patient: any, documents: Array<{ id: string; type: ViewType; label: string }>) => void
}

interface DocumentItem {
  id: string
  type: "os-form" | "osim-form" | "order-form" | "consent" | "rcta" | "clinical-history"
  label: string
  icon: any
}

const availableDocuments: DocumentItem[] = [
  { id: "os-form", type: "os-form", label: "Formulario OS", icon: FileText },
  { id: "osim-form", type: "osim-form", label: "Formulario OSIM", icon: FileText },
  { id: "order-form", type: "order-form", label: "Orden de Aplicación", icon: ClipboardList },
  { id: "consent", type: "consent", label: "Consentimiento Informado", icon: FileCheck },
  { id: "rcta", type: "rcta", label: "RCTA", icon: Network },
  { id: "clinical-history", type: "clinical-history", label: "Resumen de Historia Clínica", icon: FileSpreadsheet },
]

const mockPatients = [
  { id: 1, name: "Juan Pérez", dni: "12345678", insurance: "OSDE", email: "juan.perez@email.com" },
  { id: 2, name: "María García", dni: "87654321", insurance: "Swiss Medical", email: "maria.garcia@email.com" },
  { id: 3, name: "Roberto Fernández", dni: "23456789", insurance: "OSIM", email: "roberto.fernandez@email.com" },
]

export function WorkflowBuilderView({ onStartWorkflow }: WorkflowBuilderViewProps) {
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [selectedDocuments, setSelectedDocuments] = useState<DocumentItem[]>([])
  const [patientSearch, setPatientSearch] = useState("")
  const [documentSearch, setDocumentSearch] = useState("")
  const [isPatientSelectOpen, setIsPatientSelectOpen] = useState(false)
  const [isDocumentSelectOpen, setIsDocumentSelectOpen] = useState(false)

  const filteredPatients = mockPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      patient.dni.includes(patientSearch) ||
      patient.insurance.toLowerCase().includes(patientSearch.toLowerCase()),
  )

  const filteredDocuments = availableDocuments.filter((doc) =>
    doc.label.toLowerCase().includes(documentSearch.toLowerCase()),
  )

  const handlePatientSelect = (patientId: string) => {
    const patient = mockPatients.find((p) => p.id === Number.parseInt(patientId))
    setSelectedPatient(patient)
    setSelectedDocuments([])
    setPatientSearch("")
    setIsPatientSelectOpen(false)
  }

  const handleAddDocument = (docType: string) => {
    const doc = availableDocuments.find((d) => d.id === docType)
    if (doc && !selectedDocuments.find((d) => d.id === doc.id)) {
      setSelectedDocuments([...selectedDocuments, doc])
    }
    setDocumentSearch("")
    setIsDocumentSelectOpen(false)
  }

  const handleRemoveDocument = (docId: string) => {
    setSelectedDocuments(selectedDocuments.filter((d) => d.id !== docId))
  }

  const handleStartWorkflow = () => {
    if (selectedPatient && selectedDocuments.length > 0) {
      // Adjust form type based on patient insurance
      const documentsWithAdjustedTypes = selectedDocuments.map((doc) => {
        if (doc.type === "os-form" && selectedPatient.insurance === "OSIM") {
          return { ...doc, type: "osim-form" as ViewType }
        }
        return doc
      })
      onStartWorkflow(selectedPatient, documentsWithAdjustedTypes)
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold text-foreground text-balance">Nuevo Procedimiento</h2>
        <p className="text-muted-foreground mt-1">Selecciona un paciente y los documentos que necesitas generar</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Patient Selection */}
        <Card>
          <CardHeader>
            <CardTitle>1. Seleccionar Paciente</CardTitle>
            <CardDescription>Elige el paciente para este procedimiento</CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              open={isPatientSelectOpen}
              onOpenChange={setIsPatientSelectOpen}
              onValueChange={handlePatientSelect}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un paciente..." />
              </SelectTrigger>
              <SelectContent>
                <div className="flex items-center gap-2 px-2 pb-2 sticky top-0 bg-background border-b">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar paciente..."
                    value={patientSearch}
                    onChange={(e) => setPatientSearch(e.target.value)}
                    className="h-8 border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                {filteredPatients.length === 0 ? (
                  <div className="py-6 text-center text-sm text-muted-foreground">No se encontraron pacientes</div>
                ) : (
                  filteredPatients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id.toString()}>
                      <div className="flex items-center justify-between w-full">
                        <span>{patient.name}</span>
                        <Badge variant="secondary" className="ml-2">
                          {patient.insurance}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>

            {selectedPatient && (
              <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
                <p className="font-semibold">{selectedPatient.name}</p>
                <p className="text-sm text-muted-foreground">DNI: {selectedPatient.dni}</p>
                <p className="text-sm text-muted-foreground">Obra Social: {selectedPatient.insurance}</p>
                <p className="text-sm text-muted-foreground">Email: {selectedPatient.email}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Document Selection */}
        <Card>
          <CardHeader>
            <CardTitle>2. Agregar Documentos</CardTitle>
            <CardDescription>Selecciona los formularios que necesitas</CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              open={isDocumentSelectOpen}
              onOpenChange={setIsDocumentSelectOpen}
              onValueChange={handleAddDocument}
              disabled={!selectedPatient}
            >
              <SelectTrigger>
                <SelectValue placeholder="Agregar documento..." />
              </SelectTrigger>
              <SelectContent>
                <div className="flex items-center gap-2 px-2 pb-2 sticky top-0 bg-background border-b">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar documento..."
                    value={documentSearch}
                    onChange={(e) => setDocumentSearch(e.target.value)}
                    className="h-8 border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                {filteredDocuments.length === 0 ? (
                  <div className="py-6 text-center text-sm text-muted-foreground">No se encontraron documentos</div>
                ) : (
                  filteredDocuments.map((doc) => {
                    const Icon = doc.icon
                    const isAdded = selectedDocuments.find((d) => d.id === doc.id)
                    return (
                      <SelectItem key={doc.id} value={doc.id} disabled={!!isAdded}>
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          {doc.label}
                        </div>
                      </SelectItem>
                    )
                  })
                )}
              </SelectContent>
            </Select>

            {selectedDocuments.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Documentos seleccionados:</p>
                {selectedDocuments.map((doc) => {
                  const Icon = doc.icon
                  return (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium text-sm">{doc.label}</span>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleRemoveDocument(doc.id)}
                        className="h-8 w-8 p-0"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Workflow Canvas */}
      <Card className="border-2 border-dashed border-primary/30 bg-gradient-to-br from-background to-primary/5">
        <CardHeader>
          <CardTitle>Flujo de Trabajo</CardTitle>
          <CardDescription>Vista previa de los documentos que se generarán</CardDescription>
        </CardHeader>
        <CardContent>
          {selectedDocuments.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Plus className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Agrega documentos para comenzar</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4 flex-wrap justify-center py-8">
              {selectedDocuments.map((doc, index) => {
                const Icon = doc.icon
                return (
                  <div key={doc.id} className="flex items-center gap-4">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-20 h-20 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                        <Icon className="w-10 h-10 text-primary-foreground" />
                      </div>
                      <p className="text-sm font-medium text-center max-w-[100px]">{doc.label}</p>
                    </div>
                    {index < selectedDocuments.length - 1 && <ArrowRight className="w-6 h-6 text-muted-foreground" />}
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-4">
        <Button variant="outline" onClick={() => window.location.reload()}>
          Cancelar
        </Button>
        <Button
          size="lg"
          onClick={handleStartWorkflow}
          disabled={!selectedPatient || selectedDocuments.length === 0}
          className="gap-2"
        >
          Comenzar Procedimiento
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
