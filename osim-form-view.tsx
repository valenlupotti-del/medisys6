"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Send, Download, RotateCcw } from "lucide-react"

interface OSIMFormViewProps {
  patient: any
  onBack: () => void
  onSendEmail: (recipient: string, type: "patient" | "nursing") => void
  isViewingFromHistory?: boolean
  existingData?: any
}

export function OSIMFormView({
  patient,
  onBack,
  onSendEmail,
  isViewingFromHistory = false,
  existingData,
}: OSIMFormViewProps) {
  const [isRegenerating, setIsRegenerating] = useState(false)
  const isViewOnly = isViewingFromHistory && !isRegenerating

  const today = new Date().toISOString().split("T")[0]

  const [formData, setFormData] = useState({
    // Afiliado
    patientName: existingData?.patientName || patient?.name || "",
    affiliateNumber: existingData?.affiliateNumber || "",
    birthDate: existingData?.birthDate || "",
    sex: existingData?.sex || "",
    medicalProvider: existingData?.medicalProvider || "",
    address: existingData?.address || "",
    floor: existingData?.floor || "",
    apartment: existingData?.apartment || "",
    locality: existingData?.locality || "",
    postalCode: existingData?.postalCode || "",
    province: existingData?.province || "",
    phoneParticular: existingData?.phoneParticular || patient?.phone || "",
    phoneLaboratory: existingData?.phoneLaboratory || "",
    phoneCellular: existingData?.phoneCellular || "",
    email: existingData?.email || patient?.email || "",

    // Médico Tratante
    doctorName: existingData?.doctorName || "Dr. María González",
    doctorAddress: existingData?.doctorAddress || "",
    doctorFloor: existingData?.doctorFloor || "",
    doctorApartment: existingData?.doctorApartment || "",
    doctorLocality: existingData?.doctorLocality || "",
    doctorPostalCode: existingData?.doctorPostalCode || "",
    doctorProvince: existingData?.doctorProvince || "",
    doctorPhone: existingData?.doctorPhone || "",
    doctorCellular: existingData?.doctorCellular || "",
    doctorEmail: existingData?.doctorEmail || "",
    doctorSchedule: existingData?.doctorSchedule || "",
    professionalLicense: existingData?.professionalLicense || "",
    specialty: existingData?.specialty || "Oncología",

    // Diagnóstico
    diagnosis: existingData?.diagnosis || "",
    diagnosisDate: existingData?.diagnosisDate || "",
    initialState: existingData?.initialState || "",
    pathologyReport: existingData?.pathologyReport || "",
    currentStage: existingData?.currentStage || "",
    qualityOfLife: existingData?.qualityOfLife || "",
    localization: existingData?.localization || "",
    oncologicalHistory: existingData?.oncologicalHistory || "NO",
    oncologicalHistoryDetails: existingData?.oncologicalHistoryDetails || "",

    // Medidas
    weight: existingData?.weight || "",
    height: existingData?.height || "",
    bodySurface: existingData?.bodySurface || "",

    // Terapias Previas
    surgery: existingData?.surgery || "NO",
    surgeryDate: existingData?.surgeryDate || "",
    surgeryDescription: existingData?.surgeryDescription || "",
    chemotherapy: existingData?.chemotherapy || "NO",
    chemotherapyDate: existingData?.chemotherapyDate || "",
    chemotherapyDescription: existingData?.chemotherapyDescription || "",
    hemotherapy: existingData?.hemotherapy || "NO",
    hemotherapyDate: existingData?.hemotherapyDate || "",
    hemotherapyDescription: existingData?.hemotherapyDescription || "",
    immunotherapy: existingData?.immunotherapy || "NO",
    immunotherapyDate: existingData?.immunotherapyDate || "",
    immunotherapyDescription: existingData?.immunotherapyDescription || "",
    radiotherapy: existingData?.radiotherapy || "NO",
    radiotherapyDate: existingData?.radiotherapyDate || "",
    radiotherapyDescription: existingData?.radiotherapyDescription || "",

    // Esquemas terapéuticos previos
    previousTherapy1: existingData?.previousTherapy1 || "",
    previousTherapyDate1: existingData?.previousTherapyDate1 || "",
    previousTherapyScheme1: existingData?.previousTherapyScheme1 || "",
    previousTherapyDuration1: existingData?.previousTherapyDuration1 || "",
    previousTherapyObservations1: existingData?.previousTherapyObservations1 || "",

    date: isRegenerating ? today : existingData?.date || today,
    signature: existingData?.signature || "",
  })

  const handleInputChange = (field: string, value: string) => {
    if (!isViewOnly) {
      setFormData((prev) => ({ ...prev, [field]: value }))
    }
  }

  const handleSend = () => {
    onSendEmail(patient.email, "patient")
  }

  const handleDownloadPDF = () => {
    window.print()
  }

  const handleRegenerate = () => {
    setIsRegenerating(true)
    setFormData((prev) => ({ ...prev, date: today }))
  }

  const PDFInput = ({
    value,
    style,
    className = "",
  }: {
    value: string
    style: React.CSSProperties
    className?: string
  }) => (
    <div
      className={`absolute ${className}`}
      style={{
        fontFamily: "Arial, sans-serif",
        fontSize: "10px",
        color: "#000",
        ...style,
      }}
    >
      {value}
    </div>
  )

  const PDFTextarea = ({ value, style, rows = 2 }: { value: string; style: React.CSSProperties; rows?: number }) => (
    <div
      className="absolute"
      style={{
        fontFamily: "Arial, sans-serif",
        fontSize: "10px",
        color: "#000",
        lineHeight: "1.2",
        ...style,
      }}
    >
      {value}
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Volver
          </Button>
          <div>
            <h2 className="text-3xl font-bold text-foreground text-balance">Formulario OSIM</h2>
            <p className="text-muted-foreground mt-1">Ficha de Registro de Prescripción Oncológica</p>
          </div>
        </div>
      </div>

      <div className="print:hidden space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Datos del Afiliado</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Nombre y Apellido</Label>
                <Input
                  id="patientName"
                  value={formData.patientName}
                  onChange={(e) => handleInputChange("patientName", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="affiliateNumber">Nº Afiliado</Label>
                <Input
                  id="affiliateNumber"
                  value={formData.affiliateNumber}
                  onChange={(e) => handleInputChange("affiliateNumber", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="birthDate">Fecha de Nacimiento</Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => handleInputChange("birthDate", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sex">Sexo</Label>
                <Input
                  id="sex"
                  value={formData.sex}
                  onChange={(e) => handleInputChange("sex", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medicalProvider">Prestador Médico</Label>
                <Input
                  id="medicalProvider"
                  value={formData.medicalProvider}
                  onChange={(e) => handleInputChange("medicalProvider", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="address">Domicilio: Calle</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="floor">Piso</Label>
                <Input
                  id="floor"
                  value={formData.floor}
                  onChange={(e) => handleInputChange("floor", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apartment">Dpto.</Label>
                <Input
                  id="apartment"
                  value={formData.apartment}
                  onChange={(e) => handleInputChange("apartment", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="locality">Localidad</Label>
                <Input
                  id="locality"
                  value={formData.locality}
                  onChange={(e) => handleInputChange("locality", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="postalCode">C.Postal</Label>
                <Input
                  id="postalCode"
                  value={formData.postalCode}
                  onChange={(e) => handleInputChange("postalCode", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="province">Provincia</Label>
                <Input
                  id="province"
                  value={formData.province}
                  onChange={(e) => handleInputChange("province", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phoneParticular">Teléfono Particular</Label>
                <Input
                  id="phoneParticular"
                  value={formData.phoneParticular}
                  onChange={(e) => handleInputChange("phoneParticular", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phoneLaboratory">Laboral</Label>
                <Input
                  id="phoneLaboratory"
                  value={formData.phoneLaboratory}
                  onChange={(e) => handleInputChange("phoneLaboratory", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phoneCellular">Celular</Label>
                <Input
                  id="phoneCellular"
                  value={formData.phoneCellular}
                  onChange={(e) => handleInputChange("phoneCellular", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                disabled={isViewOnly}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Médico Tratante</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="doctorName">Nombre y Apellido</Label>
              <Input
                id="doctorName"
                value={formData.doctorName}
                onChange={(e) => handleInputChange("doctorName", e.target.value)}
                disabled={isViewOnly}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="doctorAddress">Domicilio: Calle</Label>
                <Input
                  id="doctorAddress"
                  value={formData.doctorAddress}
                  onChange={(e) => handleInputChange("doctorAddress", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="doctorFloor">Piso</Label>
                <Input
                  id="doctorFloor"
                  value={formData.doctorFloor}
                  onChange={(e) => handleInputChange("doctorFloor", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="doctorApartment">Dpto.</Label>
                <Input
                  id="doctorApartment"
                  value={formData.doctorApartment}
                  onChange={(e) => handleInputChange("doctorApartment", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="doctorLocality">Localidad</Label>
                <Input
                  id="doctorLocality"
                  value={formData.doctorLocality}
                  onChange={(e) => handleInputChange("doctorLocality", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="doctorPostalCode">C.Postal</Label>
                <Input
                  id="doctorPostalCode"
                  value={formData.doctorPostalCode}
                  onChange={(e) => handleInputChange("doctorPostalCode", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="doctorProvince">Provincia</Label>
                <Input
                  id="doctorProvince"
                  value={formData.doctorProvince}
                  onChange={(e) => handleInputChange("doctorProvince", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="doctorPhone">Teléfono particular</Label>
                <Input
                  id="doctorPhone"
                  value={formData.doctorPhone}
                  onChange={(e) => handleInputChange("doctorPhone", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="doctorCellular">Celular</Label>
                <Input
                  id="doctorCellular"
                  value={formData.doctorCellular}
                  onChange={(e) => handleInputChange("doctorCellular", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="doctorEmail">E-mail</Label>
              <Input
                id="doctorEmail"
                type="email"
                value={formData.doctorEmail}
                onChange={(e) => handleInputChange("doctorEmail", e.target.value)}
                disabled={isViewOnly}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="doctorSchedule">Horarios y días de atención</Label>
              <Input
                id="doctorSchedule"
                value={formData.doctorSchedule}
                onChange={(e) => handleInputChange("doctorSchedule", e.target.value)}
                disabled={isViewOnly}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="professionalLicense">Matrícula Profesional</Label>
                <Input
                  id="professionalLicense"
                  value={formData.professionalLicense}
                  onChange={(e) => handleInputChange("professionalLicense", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialty">Especialista en</Label>
                <Input
                  id="specialty"
                  value={formData.specialty}
                  onChange={(e) => handleInputChange("specialty", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Diagnóstico y Antecedentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnóstico</Label>
                <Input
                  id="diagnosis"
                  value={formData.diagnosis}
                  onChange={(e) => handleInputChange("diagnosis", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="diagnosisDate">Fecha de Diagnóstico</Label>
                <Input
                  id="diagnosisDate"
                  type="date"
                  value={formData.diagnosisDate}
                  onChange={(e) => handleInputChange("diagnosisDate", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="initialState">Estado Inicial</Label>
              <Textarea
                id="initialState"
                value={formData.initialState}
                onChange={(e) => handleInputChange("initialState", e.target.value)}
                disabled={isViewOnly}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pathologyReport">Informe Anatomo-patológico</Label>
              <Textarea
                id="pathologyReport"
                value={formData.pathologyReport}
                onChange={(e) => handleInputChange("pathologyReport", e.target.value)}
                disabled={isViewOnly}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentStage">Estadio Actual</Label>
              <Input
                id="currentStage"
                value={formData.currentStage}
                onChange={(e) => handleInputChange("currentStage", e.target.value)}
                disabled={isViewOnly}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="qualityOfLife">Modificación en la calidad de vida (según escala ECOG o Karnofsky)</Label>
              <Input
                id="qualityOfLife"
                value={formData.qualityOfLife}
                onChange={(e) => handleInputChange("qualityOfLife", e.target.value)}
                disabled={isViewOnly}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="localization">Localización/es</Label>
              <Input
                id="localization"
                value={formData.localization}
                onChange={(e) => handleInputChange("localization", e.target.value)}
                disabled={isViewOnly}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Peso</Label>
                <Input
                  id="weight"
                  value={formData.weight}
                  onChange={(e) => handleInputChange("weight", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Talla</Label>
                <Input
                  id="height"
                  value={formData.height}
                  onChange={(e) => handleInputChange("height", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bodySurface">Sup. Corp.</Label>
                <Input
                  id="bodySurface"
                  value={formData.bodySurface}
                  onChange={(e) => handleInputChange("bodySurface", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Terapias Previas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Cirugía</Label>
                  <Input
                    value={formData.surgery}
                    onChange={(e) => handleInputChange("surgery", e.target.value)}
                    disabled={isViewOnly}
                    placeholder="SI/NO"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Fecha</Label>
                  <Input
                    type="date"
                    value={formData.surgeryDate}
                    onChange={(e) => handleInputChange("surgeryDate", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Descripción</Label>
                  <Input
                    value={formData.surgeryDescription}
                    onChange={(e) => handleInputChange("surgeryDescription", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Quimioterapia</Label>
                  <Input
                    value={formData.chemotherapy}
                    onChange={(e) => handleInputChange("chemotherapy", e.target.value)}
                    disabled={isViewOnly}
                    placeholder="SI/NO"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Fecha</Label>
                  <Input
                    type="date"
                    value={formData.chemotherapyDate}
                    onChange={(e) => handleInputChange("chemotherapyDate", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Descripción</Label>
                  <Input
                    value={formData.chemotherapyDescription}
                    onChange={(e) => handleInputChange("chemotherapyDescription", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Hemoterapia</Label>
                  <Input
                    value={formData.hemotherapy}
                    onChange={(e) => handleInputChange("hemotherapy", e.target.value)}
                    disabled={isViewOnly}
                    placeholder="SI/NO"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Fecha</Label>
                  <Input
                    type="date"
                    value={formData.hemotherapyDate}
                    onChange={(e) => handleInputChange("hemotherapyDate", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Descripción</Label>
                  <Input
                    value={formData.hemotherapyDescription}
                    onChange={(e) => handleInputChange("hemotherapyDescription", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Inmunoterapia</Label>
                  <Input
                    value={formData.immunotherapy}
                    onChange={(e) => handleInputChange("immunotherapy", e.target.value)}
                    disabled={isViewOnly}
                    placeholder="SI/NO"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Fecha</Label>
                  <Input
                    type="date"
                    value={formData.immunotherapyDate}
                    onChange={(e) => handleInputChange("immunotherapyDate", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Descripción</Label>
                  <Input
                    value={formData.immunotherapyDescription}
                    onChange={(e) => handleInputChange("immunotherapyDescription", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Radioterapia</Label>
                  <Input
                    value={formData.radiotherapy}
                    onChange={(e) => handleInputChange("radiotherapy", e.target.value)}
                    disabled={isViewOnly}
                    placeholder="SI/NO"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Fecha</Label>
                  <Input
                    type="date"
                    value={formData.radiotherapyDate}
                    onChange={(e) => handleInputChange("radiotherapyDate", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Descripción</Label>
                  <Input
                    value={formData.radiotherapyDescription}
                    onChange={(e) => handleInputChange("radiotherapyDescription", e.target.value)}
                    disabled={isViewOnly}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Esquemas Terapéuticos Previos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-5 gap-4">
              <div className="space-y-2">
                <Label>Terapia</Label>
                <Input
                  value={formData.previousTherapy1}
                  onChange={(e) => handleInputChange("previousTherapy1", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label>Fecha</Label>
                <Input
                  type="date"
                  value={formData.previousTherapyDate1}
                  onChange={(e) => handleInputChange("previousTherapyDate1", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label>Esquema</Label>
                <Input
                  value={formData.previousTherapyScheme1}
                  onChange={(e) => handleInputChange("previousTherapyScheme1", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label>Duración</Label>
                <Input
                  value={formData.previousTherapyDuration1}
                  onChange={(e) => handleInputChange("previousTherapyDuration1", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label>Observaciones</Label>
                <Input
                  value={formData.previousTherapyObservations1}
                  onChange={(e) => handleInputChange("previousTherapyObservations1", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Firma y Fecha</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Fecha</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  disabled={isViewOnly}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signature">Firma y Sello del Profesional</Label>
                <Input
                  id="signature"
                  value={formData.signature}
                  onChange={(e) => handleInputChange("signature", e.target.value)}
                  disabled={isViewOnly}
                  placeholder="Firma digital"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="hidden print:block">
        <div className="relative w-full max-w-[210mm] mx-auto bg-white">
          {/* Background PDF Image */}
          <img src="/images/osim-form-template.png" alt="OSIM Form Template" className="w-full h-auto block" />

          {/* Overlay data - positioned absolutely to match PDF fields */}
          <div className="absolute inset-0">
            {/* Afiliado Section */}
            <PDFInput value={formData.patientName} style={{ top: "13.5%", left: "7%", width: "50%" }} />
            <PDFInput value={formData.affiliateNumber} style={{ top: "13.5%", left: "62%", width: "35%" }} />
            <PDFInput value={formData.birthDate} style={{ top: "15.8%", left: "7%", width: "25%" }} />
            <PDFInput value={formData.sex} style={{ top: "15.8%", left: "42%", width: "10%" }} />
            <PDFInput value={formData.medicalProvider} style={{ top: "15.8%", left: "62%", width: "35%" }} />
            <PDFInput value={formData.address} style={{ top: "18.1%", left: "7%", width: "50%" }} />
            <PDFInput value={formData.floor} style={{ top: "18.1%", left: "62%", width: "10%" }} />
            <PDFInput value={formData.apartment} style={{ top: "18.1%", left: "80%", width: "17%" }} />
            <PDFInput value={formData.locality} style={{ top: "20.4%", left: "7%", width: "25%" }} />
            <PDFInput value={formData.postalCode} style={{ top: "20.4%", left: "42%", width: "15%" }} />
            <PDFInput value={formData.province} style={{ top: "20.4%", left: "67%", width: "30%" }} />
            <PDFInput value={formData.phoneParticular} style={{ top: "22.7%", left: "7%", width: "25%" }} />
            <PDFInput value={formData.phoneLaboratory} style={{ top: "22.7%", left: "42%", width: "25%" }} />
            <PDFInput value={formData.phoneCellular} style={{ top: "22.7%", left: "72%", width: "25%" }} />
            <PDFInput value={formData.email} style={{ top: "25%", left: "7%", width: "90%" }} />

            {/* Médico Tratante Section */}
            <PDFInput value={formData.doctorName} style={{ top: "29.5%", left: "7%", width: "90%" }} />
            <PDFInput value={formData.doctorAddress} style={{ top: "31.8%", left: "7%", width: "50%" }} />
            <PDFInput value={formData.doctorFloor} style={{ top: "31.8%", left: "62%", width: "10%" }} />
            <PDFInput value={formData.doctorApartment} style={{ top: "31.8%", left: "80%", width: "17%" }} />
            <PDFInput value={formData.doctorLocality} style={{ top: "34.1%", left: "7%", width: "25%" }} />
            <PDFInput value={formData.doctorPostalCode} style={{ top: "34.1%", left: "42%", width: "15%" }} />
            <PDFInput value={formData.doctorProvince} style={{ top: "34.1%", left: "67%", width: "30%" }} />
            <PDFInput value={formData.doctorPhone} style={{ top: "36.4%", left: "7%", width: "30%" }} />
            <PDFInput value={formData.doctorCellular} style={{ top: "36.4%", left: "50%", width: "47%" }} />
            <PDFInput value={formData.doctorEmail} style={{ top: "38.7%", left: "7%", width: "90%" }} />
            <PDFInput value={formData.doctorSchedule} style={{ top: "41%", left: "7%", width: "90%" }} />
            <PDFInput value={formData.professionalLicense} style={{ top: "43.3%", left: "7%", width: "40%" }} />
            <PDFInput value={formData.specialty} style={{ top: "43.3%", left: "52%", width: "45%" }} />

            {/* Diagnóstico Section */}
            <PDFInput value={formData.diagnosis} style={{ top: "47.8%", left: "7%", width: "60%" }} />
            <PDFInput value={formData.diagnosisDate} style={{ top: "47.8%", left: "72%", width: "25%" }} />
            <PDFTextarea
              value={formData.initialState}
              style={{ top: "50.1%", left: "7%", width: "90%", height: "2%" }}
            />
            <PDFTextarea
              value={formData.pathologyReport}
              style={{ top: "52.4%", left: "7%", width: "90%", height: "2%" }}
            />
            <PDFInput value={formData.currentStage} style={{ top: "55.5%", left: "7%", width: "90%" }} />
            <PDFInput value={formData.qualityOfLife} style={{ top: "57.8%", left: "7%", width: "90%" }} />
            <PDFInput value={formData.localization} style={{ top: "60.1%", left: "7%", width: "90%" }} />

            {/* Weight, Height, Body Surface */}
            <PDFInput value={formData.weight} style={{ top: "66.5%", left: "25%", width: "12%" }} />
            <PDFInput value={formData.height} style={{ top: "66.5%", left: "43%", width: "12%" }} />
            <PDFInput value={formData.bodySurface} style={{ top: "66.5%", left: "60%", width: "15%" }} />

            {/* Terapias Previas */}
            <PDFInput value={formData.surgery} style={{ top: "72.5%", left: "23%", width: "5%" }} />
            <PDFInput value={formData.surgeryDate} style={{ top: "72.5%", left: "35%", width: "15%" }} />
            <PDFInput value={formData.surgeryDescription} style={{ top: "72.5%", left: "52%", width: "45%" }} />
            <PDFInput value={formData.chemotherapy} style={{ top: "74.8%", left: "23%", width: "5%" }} />
            <PDFInput value={formData.chemotherapyDate} style={{ top: "74.8%", left: "35%", width: "15%" }} />
            <PDFInput value={formData.chemotherapyDescription} style={{ top: "74.8%", left: "52%", width: "45%" }} />
            <PDFInput value={formData.hemotherapy} style={{ top: "77.1%", left: "23%", width: "5%" }} />
            <PDFInput value={formData.hemotherapyDate} style={{ top: "77.1%", left: "35%", width: "15%" }} />
            <PDFInput value={formData.hemotherapyDescription} style={{ top: "77.1%", left: "52%", width: "45%" }} />
            <PDFInput value={formData.immunotherapy} style={{ top: "79.4%", left: "23%", width: "5%" }} />
            <PDFInput value={formData.immunotherapyDate} style={{ top: "79.4%", left: "35%", width: "15%" }} />
            <PDFInput value={formData.immunotherapyDescription} style={{ top: "79.4%", left: "52%", width: "45%" }} />
            <PDFInput value={formData.radiotherapy} style={{ top: "81.7%", left: "23%", width: "5%" }} />
            <PDFInput value={formData.radiotherapyDate} style={{ top: "81.7%", left: "35%", width: "15%" }} />
            <PDFInput value={formData.radiotherapyDescription} style={{ top: "81.7%", left: "52%", width: "45%" }} />

            {/* Esquemas terapéuticos previos */}
            <PDFInput value={formData.previousTherapy1} style={{ top: "89.5%", left: "7%", width: "18%" }} />
            <PDFInput value={formData.previousTherapyDate1} style={{ top: "89.5%", left: "26%", width: "15%" }} />
            <PDFInput value={formData.previousTherapyScheme1} style={{ top: "89.5%", left: "42%", width: "20%" }} />
            <PDFInput value={formData.previousTherapyDuration1} style={{ top: "89.5%", left: "63%", width: "12%" }} />
            <PDFInput
              value={formData.previousTherapyObservations1}
              style={{ top: "89.5%", left: "76%", width: "21%" }}
            />

            {/* Date and Signature */}
            <PDFInput value={formData.date} style={{ top: "95.5%", left: "7%", width: "20%" }} />
            <PDFInput value={formData.signature} style={{ top: "97%", left: "55%", width: "40%" }} />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 print:hidden">
        {!isViewOnly && (
          <>
            <Button variant="outline" onClick={handleDownloadPDF} className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Descargar PDF
            </Button>
            <Button onClick={handleSend} className="gap-2">
              <Send className="w-4 h-4" />
              Enviar al Paciente
            </Button>
          </>
        )}

        {isViewOnly && (
          <>
            <Button variant="outline" onClick={handleDownloadPDF} className="gap-2 bg-transparent">
              <Download className="w-4 h-4" />
              Descargar PDF
            </Button>
            <Button onClick={handleRegenerate} className="gap-2">
              <RotateCcw className="w-4 h-4" />
              Regenerar con Fecha Actual
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
