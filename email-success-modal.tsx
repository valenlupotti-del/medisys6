"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmailSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  email: string
}

export function EmailSuccessModal({ isOpen, onClose, email }: EmailSuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
            Envío realizado con éxito
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <p className="text-center text-lg">Documento enviado a:</p>
          <p className="text-center font-semibold text-primary mt-2">{email}</p>
        </div>
        <div className="flex justify-center">
          <Button onClick={onClose} className="w-full sm:w-auto">
            Aceptar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
