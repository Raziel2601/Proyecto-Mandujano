"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Award } from "lucide-react"

interface ProfileModalProps {
  isOpen: boolean
  onClose: () => void
  userRole: string
}

export function ProfileModal({ isOpen, onClose, userRole }: ProfileModalProps) {
  const [isEditing, setIsEditing] = useState(false)

  const getProfileData = () => {
    switch (userRole) {
      case "student":
        return {
          name: "Ana García López",
          email: "ana.garcia@estudiante.com",
          phone: "+52 55 1234 5678",
          address: "Ciudad de México, México",
          joinDate: "Septiembre 2024",
          grade: "3° Secundaria",
          subjects: ["Matemáticas", "Ciencias", "Historia", "Inglés"],
          gpa: "9.2",
          achievements: ["Mejor promedio del mes", "Participación destacada"],
        }
      case "teacher":
        return {
          name: "Prof. Carlos Mendoza",
          email: "carlos.mendoza@profesor.com",
          phone: "+52 55 9876 5432",
          address: "Guadalajara, México",
          joinDate: "Enero 2020",
          department: "Ciencias Exactas",
          subjects: ["Matemáticas", "Física", "Álgebra"],
          experience: "8 años",
          achievements: ["Profesor del año 2023", "Innovación educativa"],
        }
      case "institution":
        return {
          name: "Instituto Tecnológico Moderno",
          email: "contacto@itm.edu.mx",
          phone: "+52 55 5555 0000",
          address: "Monterrey, México",
          joinDate: "Marzo 2019",
          type: "Institución Privada",
          students: "1,250 estudiantes",
          teachers: "85 profesores",
          achievements: ["Certificación ISO 9001", "Premio a la excelencia"],
        }
      case "parent":
        return {
          name: "María Elena Rodríguez",
          email: "maria.rodriguez@padre.com",
          phone: "+52 55 7777 8888",
          address: "Puebla, México",
          joinDate: "Agosto 2024",
          children: "2 hijos",
          grades: ["1° Primaria", "5° Primaria"],
          involvement: "Comité de padres",
          achievements: ["Participación activa", "Apoyo voluntario"],
        }
      default:
        return {}
    }
  }

  const profileData = getProfileData()

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" />
            <span>Mi Perfil</span>
          </DialogTitle>
          <DialogDescription>Consulta y actualiza tu información personal</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Información Personal */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Información Personal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nombre Completo</Label>
                  <Input id="name" value={profileData.name || ""} disabled={!isEditing} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email || ""}
                    disabled={!isEditing}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" value={profileData.phone || ""} disabled={!isEditing} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="address">Dirección</Label>
                  <Input id="address" value={profileData.address || ""} disabled={!isEditing} className="mt-1" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Información Académica/Profesional */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {userRole === "student" && "Información Académica"}
                {userRole === "teacher" && "Información Profesional"}
                {userRole === "institution" && "Información Institucional"}
                {userRole === "parent" && "Información Familiar"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userRole === "student" && (
                  <>
                    <div>
                      <Label>Grado</Label>
                      <p className="text-sm font-medium mt-1">{profileData.grade}</p>
                    </div>
                    <div>
                      <Label>Promedio General</Label>
                      <p className="text-sm font-medium mt-1">{profileData.gpa}</p>
                    </div>
                    <div className="md:col-span-2">
                      <Label>Materias</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {profileData.subjects?.map((subject, index) => (
                          <Badge key={index} variant="secondary">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {userRole === "teacher" && (
                  <>
                    <div>
                      <Label>Departamento</Label>
                      <p className="text-sm font-medium mt-1">{profileData.department}</p>
                    </div>
                    <div>
                      <Label>Experiencia</Label>
                      <p className="text-sm font-medium mt-1">{profileData.experience}</p>
                    </div>
                    <div className="md:col-span-2">
                      <Label>Materias que Imparte</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {profileData.subjects?.map((subject, index) => (
                          <Badge key={index} variant="secondary">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {userRole === "institution" && (
                  <>
                    <div>
                      <Label>Tipo de Institución</Label>
                      <p className="text-sm font-medium mt-1">{profileData.type}</p>
                    </div>
                    <div>
                      <Label>Número de Estudiantes</Label>
                      <p className="text-sm font-medium mt-1">{profileData.students}</p>
                    </div>
                    <div>
                      <Label>Número de Profesores</Label>
                      <p className="text-sm font-medium mt-1">{profileData.teachers}</p>
                    </div>
                  </>
                )}

                {userRole === "parent" && (
                  <>
                    <div>
                      <Label>Número de Hijos</Label>
                      <p className="text-sm font-medium mt-1">{profileData.children}</p>
                    </div>
                    <div>
                      <Label>Grados de los Hijos</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {profileData.grades?.map((grade, index) => (
                          <Badge key={index} variant="secondary">
                            {grade}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Participación</Label>
                      <p className="text-sm font-medium mt-1">{profileData.involvement}</p>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Logros */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Logros y Reconocimientos</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {profileData.achievements?.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">{achievement}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Botones de Acción */}
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? "Cancelar" : "Editar Perfil"}
            </Button>
            <div className="space-x-2">
              {isEditing && <Button onClick={() => setIsEditing(false)}>Guardar Cambios</Button>}
              <Button variant="outline" onClick={onClose}>
                Cerrar
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
