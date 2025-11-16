"use client"

import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { LogOut } from "lucide-react"

interface TopBarProps {
  user: { name: string; role: string }
  onLogout: () => void
}

export function TopBar({ user, onLogout }: TopBarProps) {
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
      <div>
        <h1 className="text-lg font-semibold text-card-foreground">
          {user.role === "patient" ? "Portal del Paciente" : "Panel de Control"}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-primary text-primary-foreground text-sm">{initials}</AvatarFallback>
          </Avatar>
          <div className="text-sm">
            <p className="font-medium text-card-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.role === "patient" ? "Paciente" : "Médico"}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onLogout} title="Cerrar sesión">
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    </header>
  )
}
