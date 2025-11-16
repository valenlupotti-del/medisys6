"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { TopBar } from "@/components/top-bar"
import { PatientsView } from "@/components/patients-view"
import { OSFormView } from "@/components/os-form-view"
import { OrderFormView } from "@/components/order-form-view"
import { ConsentView } from "@/components/consent-view"
import { PatientPanelView } from "@/components/patient-panel-view"
import { PatientFormView } from "@/components/patient-form-view"
import { PatientDetailView } from "@/components/patient-detail-view"
import { EmailSuccessModal } from "@/components/email-success-modal"
import { SuccessModal } from "@/components/success-modal"
import { OSIMFormView } from "@/components/osim-form-view"
import { RCTAView } from "@/components/rcta-view"
import { WorkflowBuilderView } from "@/components/workflow-builder-view"
import { ClinicalHistoryView } from "@/components/clinical-history-view"

interface DashboardLayoutProps {
  user: { name: string; role: string }
}

export type ViewType =
  | "patients"
  | "workflow"
  | "os-form"
  | "osim-form"
  | "order-form"
  | "consent"
  | "patient-panel"
  | "patient-form"
  | "patient-detail"
  | "rcta"
  | "clinical-history"

interface WorkflowState {
  documents: Array<{ id: string; type: ViewType; label: string }>
  currentIndex: number
}

export function DashboardLayout({ user }: DashboardLayoutProps) {
  const [currentView, setCurrentView] = useState<ViewType>(user.role === "patient" ? "patient-panel" : "workflow")
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [viewingFromHistory, setViewingFromHistory] = useState(false)
  const [documentData, setDocumentData] = useState<any>(null)
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [sentEmail, setSentEmail] = useState("")
  const [showPatientSuccessModal, setShowPatientSuccessModal] = useState(false)
  const [patientSuccessMessage, setPatientSuccessMessage] = useState("")
  const [workflowState, setWorkflowState] = useState<WorkflowState | null>(null)

  const handleViewChange = (view: ViewType, patient?: any, docData?: any) => {
    setCurrentView(view)
    if (patient) {
      setSelectedPatient(patient)
    }
    if (docData) {
      setViewingFromHistory(true)
      setDocumentData(docData)
    } else {
      setViewingFromHistory(false)
      setDocumentData(null)
    }
  }

  const handleStartWorkflow = (patient: any, documents: WorkflowState["documents"]) => {
    setSelectedPatient(patient)
    setWorkflowState({ documents, currentIndex: 0 })
    setCurrentView(documents[0].type)
  }

  const handleSendEmail = (recipient: string, type: "patient" | "nursing") => {
    let email = recipient
    if (type === "nursing") {
      email = "enfermeria@medisys.com"
    }

    setSentEmail(email)
    setShowEmailModal(true)
  }

  const handlePatientSaved = () => {
    const message = selectedPatient ? "Paciente actualizado con éxito" : "Paciente creado con éxito"
    setPatientSuccessMessage(message)
    setShowPatientSuccessModal(true)
  }

  const handleEmailModalClose = () => {
    setShowEmailModal(false)

    if (workflowState && workflowState.currentIndex < workflowState.documents.length - 1) {
      const nextIndex = workflowState.currentIndex + 1
      const nextDoc = workflowState.documents[nextIndex]
      setWorkflowState({ ...workflowState, currentIndex: nextIndex })
      setCurrentView(nextDoc.type)
    } else {
      const formViews: ViewType[] = ["os-form", "osim-form", "order-form", "consent"]
      if (formViews.includes(currentView)) {
        setCurrentView("patient-detail")
        setWorkflowState(null)
      }
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <div className="print:hidden">
        <Sidebar currentView={currentView} onViewChange={handleViewChange} userRole={user.role} />
      </div>
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="print:hidden">
          <TopBar user={user} />
        </div>
        <main className="flex-1 overflow-y-auto p-6">
          {currentView === "workflow" && <WorkflowBuilderView onStartWorkflow={handleStartWorkflow} />}
          {currentView === "patients" && <PatientsView onViewChange={handleViewChange} />}
          {currentView === "patient-form" && (
            <PatientFormView
              patient={selectedPatient}
              onBack={() => setCurrentView("patients")}
              onViewChange={handleViewChange}
              onPatientSaved={handlePatientSaved}
            />
          )}
          {currentView === "patient-detail" && (
            <PatientDetailView
              patient={selectedPatient}
              onBack={() => setCurrentView("patients")}
              onViewChange={handleViewChange}
              onSendEmail={handleSendEmail}
            />
          )}
          {currentView === "os-form" && (
            <OSFormView
              patient={selectedPatient}
              onBack={() => setCurrentView("patient-detail")}
              onSendEmail={handleSendEmail}
              isViewingFromHistory={viewingFromHistory}
              existingData={documentData}
            />
          )}
          {currentView === "osim-form" && (
            <OSIMFormView
              patient={selectedPatient}
              onBack={() => setCurrentView("patient-detail")}
              onSendEmail={handleSendEmail}
              isViewingFromHistory={viewingFromHistory}
              existingData={documentData}
            />
          )}
          {currentView === "order-form" && (
            <OrderFormView
              patient={selectedPatient}
              onBack={() => setCurrentView("patient-detail")}
              onSendEmail={handleSendEmail}
              isViewingFromHistory={viewingFromHistory}
              existingData={documentData}
            />
          )}
          {currentView === "consent" && (
            <ConsentView
              patient={selectedPatient}
              onBack={() => setCurrentView("patient-detail")}
              onSendEmail={handleSendEmail}
              isViewingFromHistory={viewingFromHistory}
            />
          )}
          {currentView === "rcta" && (
            <RCTAView patient={selectedPatient} onBack={() => setCurrentView("patient-detail")} />
          )}
          {currentView === "clinical-history" && (
            <ClinicalHistoryView
              patient={selectedPatient}
              onBack={() => setCurrentView("patient-detail")}
              onSendEmail={handleSendEmail}
              isViewingFromHistory={viewingFromHistory}
              existingData={documentData}
            />
          )}
          {currentView === "patient-panel" && <PatientPanelView />}
        </main>
      </div>
      <EmailSuccessModal isOpen={showEmailModal} onClose={handleEmailModalClose} email={sentEmail} />
      <SuccessModal
        isOpen={showPatientSuccessModal}
        onClose={() => setShowPatientSuccessModal(false)}
        message={patientSuccessMessage}
      />
    </div>
  )
}
