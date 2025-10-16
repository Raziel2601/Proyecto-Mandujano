"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { GraduationCap, Users, School, Heart, User, Lock, UserPlus, Eye, EyeOff, AlertCircle } from "lucide-react"
import { validateUser, registerUser } from "@/lib/test-users"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  mode?: "login" | "register"
  onLoginSuccess?: (role: string, userName: string) => void
}

export function LoginModal({ isOpen, onClose, mode = "login", onLoginSuccess }: LoginModalProps) {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const userTypes = [
    {
      id: "student",
      title: "Alumno",
      icon: GraduationCap,
      description: "Accede a tus clases y tareas",
      color: "bg-blue-500",
    },
    {
      id: "teacher",
      title: "Maestro",
      icon: Users,
      description: "Gestiona tus clases y estudiantes",
      color: "bg-green-500",
    },
    {
      id: "institution",
      title: "Institución",
      icon: School,
      description: "Panel administrativo completo",
      color: "bg-purple-500",
    },
    {
      id: "parent",
      title: "Padre",
      icon: Heart,
      description: "Monitorea el progreso de tus hijos",
      color: "bg-orange-500",
    },
  ]

  const handleSubmit = () => {
    setError("")

    if (!email || !password) {
      setError("Por favor completa todos los campos")
      return
    }

    if (mode === "register") {
      if (password !== confirmPassword) {
        setError("Las contraseñas no coinciden")
        return
      }

      if (password.length < 6) {
        setError("La contraseña debe tener al menos 6 caracteres")
        return
      }

      const registered = registerUser(email, password, selectedRole as any)
      if (!registered) {
        setError("Este correo ya está registrado")
        return
      }

      // Registro exitoso
      if (onLoginSuccess && selectedRole) {
        const userName = email.split("@")[0]
        onLoginSuccess(selectedRole, userName)
      }
    } else {
      const user = validateUser(email, password)

      if (!user) {
        setError("Correo o contraseña incorrectos")
        return
      }

      // Verificar que el rol seleccionado coincida con el rol del usuario
      if (user.role !== selectedRole) {
        setError(
          `Este usuario está registrado como ${user.role === "student" ? "Alumno" : user.role === "teacher" ? "Maestro" : user.role === "parent" ? "Padre" : "Institución"}`,
        )
        return
      }

      // Login exitoso
      console.log("[v0] Login exitoso:", user)
      if (onLoginSuccess) {
        onLoginSuccess(user.role, user.name)
      }
    }

    // Reset form
    setSelectedRole(null)
    setEmail("")
    setPassword("")
    setConfirmPassword("")
    setError("")
  }

  const handleClose = () => {
    setSelectedRole(null)
    setEmail("")
    setPassword("")
    setConfirmPassword("")
    setError("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            {mode === "register" ? "Registrarse en SmartClass" : "Acceder a SmartClass"}
          </DialogTitle>
        </DialogHeader>

        {!selectedRole ? (
          <div className="space-y-4">
            <p className="text-center text-muted-foreground mb-6">
              {mode === "register"
                ? "Selecciona tu tipo de usuario para crear tu cuenta"
                : "Selecciona tu tipo de usuario para continuar"}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {userTypes.map((type) => {
                const Icon = type.icon
                return (
                  <Card
                    key={type.id}
                    className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 hover:border-primary"
                    onClick={() => setSelectedRole(type.id)}
                  >
                    <CardContent className="p-4 text-center">
                      <div
                        className={`w-12 h-12 ${type.color} rounded-full flex items-center justify-center mx-auto mb-3 shadow-md`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{type.title}</h3>
                      <p className="text-xs text-muted-foreground">{type.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center mb-4">
              {(() => {
                const selectedType = userTypes.find((type) => type.id === selectedRole)
                const Icon = selectedType?.icon || User
                return (
                  <div className="flex items-center justify-center space-x-2">
                    <div
                      className={`w-8 h-8 ${selectedType?.color} rounded-full flex items-center justify-center shadow-md`}
                    >
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-semibold">{selectedType?.title}</span>
                  </div>
                )
              })()}
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="transition-all focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10 transition-all focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {mode === "register" && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
                  <Input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="transition-all focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}

              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setSelectedRole(null)} className="flex-1">
                  Atrás
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                  disabled={
                    !email || !password || (mode === "register" && (!confirmPassword || password !== confirmPassword))
                  }
                >
                  {mode === "register" ? (
                    <>
                      <UserPlus className="mr-2 h-4 w-4" />
                      Registrarse
                    </>
                  ) : (
                    <>
                      <Lock className="mr-2 h-4 w-4" />
                      Ingresar
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
