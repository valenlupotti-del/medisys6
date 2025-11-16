"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
  message: string
}

export function SuccessModal({ isOpen, onClose, message }: SuccessModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-xl">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
            Éxito
          </DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <p className="text-base text-foreground">{message}</p>
        </div>
        <div className="flex justify-end">
          <Button onClick={onClose}>Aceptar</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
