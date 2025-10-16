"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  BookOpen,
  Award,
  Users,
  BarChart3,
  TrendingUp,
  Settings,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  TrendingDown,
  MessageSquare,
  Calendar,
  FileText,
  Bell,
} from "lucide-react"

interface ProfileWindowProps {
  isOpen: boolean
  onClose: () => void
  windowType: string
  userRole: string
}

export function ProfileWindow({ isOpen, onClose, windowType, userRole }: ProfileWindowProps) {
  const renderContent = () => {
    if (userRole === "student") {
      if (windowType === "mis-cursos") {
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <span>Materias en Curso</span>
              </h3>
              <div className="space-y-3">
                <Card className="border-l-4 border-l-blue-600">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Matemáticas Avanzadas</span>
                      <Badge className="bg-blue-600">En progreso</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Progreso del curso</span>
                        <span className="font-medium">75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="text-sm">
                          <p className="text-muted-foreground">Calificación actual</p>
                          <p className="text-xl font-bold text-blue-600">8.5</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-muted-foreground">Asistencia</p>
                          <p className="text-xl font-bold text-green-600">92%</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm text-muted-foreground">Profesor: Dr. Carlos Mendoza</span>
                        <Button size="sm">Ver detalles</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-yellow-600">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Física Cuántica</span>
                      <Badge className="bg-yellow-600">En progreso</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span>Progreso del curso</span>
                        <span className="font-medium">60%</span>
                      </div>
                      <Progress value={60} className="h-2" />
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="text-sm">
                          <p className="text-muted-foreground">Calificación actual</p>
                          <p className="text-xl font-bold text-yellow-600">7.8</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-muted-foreground">Asistencia</p>
                          <p className="text-xl font-bold text-yellow-600">88%</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-2 bg-yellow-50 rounded text-sm">
                        <AlertCircle className="h-4 w-4 text-yellow-600" />
                        <span className="text-yellow-800">Tienes 2 tareas pendientes de entrega</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm text-muted-foreground">Profesor: Dra. María López</span>
                        <Button size="sm">Ver detalles</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span>Materias Aprobadas</span>
              </h3>
              <div className="space-y-3">
                <Card className="border-l-4 border-l-green-600">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Historia Universal</span>
                      <Badge className="bg-green-600">Completado</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progreso del curso</span>
                        <span className="font-medium">100%</span>
                      </div>
                      <Progress value={100} className="h-2" />
                      <div className="grid grid-cols-3 gap-3 pt-2">
                        <div className="text-sm">
                          <p className="text-muted-foreground">Calificación final</p>
                          <p className="text-xl font-bold text-green-600">9.5</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-muted-foreground">Desempeño</p>
                          <p className="text-sm font-semibold text-green-600">Excelente</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-muted-foreground">Asistencia</p>
                          <p className="text-xl font-bold text-green-600">98%</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm text-muted-foreground">Semestre: Ago-Dic 2024</span>
                        <Button size="sm" variant="outline">
                          Ver certificado
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-600">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Literatura Contemporánea</span>
                      <Badge className="bg-green-600">Completado</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progreso del curso</span>
                        <span className="font-medium">100%</span>
                      </div>
                      <Progress value={100} className="h-2" />
                      <div className="grid grid-cols-3 gap-3 pt-2">
                        <div className="text-sm">
                          <p className="text-muted-foreground">Calificación final</p>
                          <p className="text-xl font-bold text-green-600">8.8</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-muted-foreground">Desempeño</p>
                          <p className="text-sm font-semibold text-green-600">Muy bien</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-muted-foreground">Asistencia</p>
                          <p className="text-xl font-bold text-green-600">95%</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm text-muted-foreground">Semestre: Ago-Dic 2024</span>
                        <Button size="sm" variant="outline">
                          Ver certificado
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center space-x-2">
                <XCircle className="h-5 w-5 text-red-600" />
                <span>Materias Reprobadas</span>
              </h3>
              <div className="space-y-3">
                <Card className="border-l-4 border-l-red-600">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Química Orgánica</span>
                      <Badge variant="destructive">Reprobada</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-3">
                        <div className="text-sm">
                          <p className="text-muted-foreground">Calificación final</p>
                          <p className="text-xl font-bold text-red-600">5.8</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-muted-foreground">Desempeño</p>
                          <p className="text-sm font-semibold text-red-600">Insuficiente</p>
                        </div>
                        <div className="text-sm">
                          <p className="text-muted-foreground">Asistencia</p>
                          <p className="text-xl font-bold text-red-600">72%</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 p-2 bg-red-50 rounded text-sm">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <span className="text-red-800">Debes recursar esta materia el próximo semestre</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm text-muted-foreground">Semestre: Ene-Jun 2025</span>
                        <Button size="sm" variant="outline">
                          Ver detalles
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )
      }

      if (windowType === "mis-calificaciones") {
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Resumen Académico</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-primary">8.4</p>
                    <p className="text-sm text-muted-foreground">Promedio General</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">6</p>
                    <p className="text-sm text-muted-foreground">Aprobadas</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">2</p>
                    <p className="text-sm text-muted-foreground">En Progreso</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-red-600">1</p>
                    <p className="text-sm text-muted-foreground">Reprobada</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>Calificaciones Evaluadas</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    materia: "Historia Universal",
                    calificacion: 9.5,
                    estado: "Excelente",
                    tendencia: "up",
                    parcial: "Final",
                  },
                  {
                    materia: "Literatura Contemporánea",
                    calificacion: 8.8,
                    estado: "Muy bien",
                    tendencia: "up",
                    parcial: "Final",
                  },
                  {
                    materia: "Matemáticas Avanzadas",
                    calificacion: 8.5,
                    estado: "Bien",
                    tendencia: "stable",
                    parcial: "Parcial 2",
                  },
                  {
                    materia: "Física Cuántica",
                    calificacion: 7.8,
                    estado: "Regular",
                    tendencia: "down",
                    parcial: "Parcial 2",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{item.materia}</p>
                        {item.tendencia === "up" && <TrendingUp className="h-4 w-4 text-green-600" />}
                        {item.tendencia === "down" && <TrendingDown className="h-4 w-4 text-red-600" />}
                      </div>
                      <div className="flex items-center space-x-3 mt-1">
                        <p className="text-sm text-muted-foreground">{item.estado}</p>
                        <Badge variant="outline" className="text-xs">
                          {item.parcial}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{item.calificacion}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  <span>Evaluaciones Pendientes</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    materia: "Matemáticas Avanzadas",
                    evaluacion: "Examen Parcial 3",
                    fecha: "20 Oct 2025",
                    estado: "Próximamente",
                  },
                  {
                    materia: "Física Cuántica",
                    evaluacion: "Proyecto Final",
                    fecha: "25 Oct 2025",
                    estado: "Próximamente",
                  },
                  { materia: "Física Cuántica", evaluacion: "Tarea 5", fecha: "Entregada", estado: "Sin evaluar" },
                  {
                    materia: "Matemáticas Avanzadas",
                    evaluacion: "Tarea 8",
                    fecha: "Entregada",
                    estado: "Sin evaluar",
                  },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-yellow-50">
                    <div className="flex-1">
                      <p className="font-medium">{item.materia}</p>
                      <p className="text-sm text-muted-foreground">{item.evaluacion}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={item.estado === "Sin evaluar" ? "secondary" : "outline"} className="mb-1">
                        {item.estado}
                      </Badge>
                      <p className="text-xs text-muted-foreground">{item.fecha}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-red-600">
                  <XCircle className="h-5 w-5" />
                  <span>Materia Reprobada</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-3 border border-red-200 rounded-lg bg-red-50">
                  <div>
                    <p className="font-medium text-red-900">Química Orgánica</p>
                    <p className="text-sm text-red-700">Insuficiente - Debes recursar</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-red-600">5.8</p>
                    <p className="text-xs text-red-700">Semestre pasado</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      }
    }

    if (userRole === "teacher") {
      if (windowType === "mis-cursos") {
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Matemáticas Avanzadas - Grupo A</span>
                  <Badge>32 alumnos</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Progreso promedio del grupo</span>
                    <span className="font-medium">78%</span>
                  </div>
                  <Progress value={78} />
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="text-sm">
                      <p className="text-muted-foreground">Promedio grupal</p>
                      <p className="text-xl font-bold text-primary">8.5</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Asistencia</p>
                      <p className="text-xl font-bold text-green-600">92%</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Tareas pendientes</p>
                      <p className="text-xl font-bold text-orange-600">5</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">Horario: Lun-Mie-Vie 10:00-11:30</span>
                    <Button size="sm">Gestionar clase</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Álgebra Lineal - Grupo B</span>
                  <Badge>28 alumnos</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Progreso promedio del grupo</span>
                    <span className="font-medium">82%</span>
                  </div>
                  <Progress value={82} />
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="text-sm">
                      <p className="text-muted-foreground">Promedio grupal</p>
                      <p className="text-xl font-bold text-primary">8.8</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Asistencia</p>
                      <p className="text-xl font-bold text-green-600">95%</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Tareas pendientes</p>
                      <p className="text-xl font-bold text-orange-600">3</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">Horario: Mar-Jue 14:00-15:30</span>
                    <Button size="sm">Gestionar clase</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Cálculo Diferencial - Grupo C</span>
                  <Badge>25 alumnos</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Progreso promedio del grupo</span>
                    <span className="font-medium">75%</span>
                  </div>
                  <Progress value={75} />
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="text-sm">
                      <p className="text-muted-foreground">Promedio grupal</p>
                      <p className="text-xl font-bold text-primary">8.2</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Asistencia</p>
                      <p className="text-xl font-bold text-yellow-600">88%</p>
                    </div>
                    <div className="text-sm">
                      <p className="text-muted-foreground">Tareas pendientes</p>
                      <p className="text-xl font-bold text-orange-600">8</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">Horario: Vie 16:00-18:00</span>
                    <Button size="sm">Gestionar clase</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      }

      if (windowType === "mis-alumnos") {
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Lista de Alumnos - Matemáticas Avanzadas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { nombre: "Ana García López", promedio: 9.5, asistencia: 98, estado: "Excelente" },
                  { nombre: "Carlos Martínez Ruiz", promedio: 8.8, asistencia: 95, estado: "Muy bien" },
                  { nombre: "María Fernández Torres", promedio: 9.2, asistencia: 100, estado: "Excelente" },
                  { nombre: "José Luis Ramírez", promedio: 8.5, asistencia: 92, estado: "Bien" },
                  { nombre: "Laura Sánchez Díaz", promedio: 9.0, asistencia: 97, estado: "Muy bien" },
                  { nombre: "Pedro González Vega", promedio: 7.8, asistencia: 85, estado: "Regular" },
                  { nombre: "Sofía Morales Castro", promedio: 8.9, asistencia: 96, estado: "Muy bien" },
                  { nombre: "Diego Hernández Ruiz", promedio: 8.3, asistencia: 90, estado: "Bien" },
                ].map((alumno, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium">{alumno.nombre}</p>
                      <div className="flex items-center space-x-3 mt-1">
                        <p className="text-sm text-muted-foreground">Asistencia: {alumno.asistencia}%</p>
                        <Badge variant="outline" className="text-xs">
                          {alumno.estado}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Promedio</p>
                        <p className="text-lg font-bold text-primary">{alumno.promedio}</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Ver perfil
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )
      }

      if (windowType === "calificaciones") {
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Calificaciones Pendientes de Evaluar</span>
                  <Badge variant="destructive">12 pendientes</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { tarea: "Examen Parcial 2", curso: "Matemáticas Avanzadas", pendientes: 5, fecha: "Hace 2 días" },
                  { tarea: "Proyecto Final", curso: "Álgebra Lineal", pendientes: 12, fecha: "Hace 1 día" },
                  { tarea: "Tarea 8", curso: "Matemáticas Avanzadas", pendientes: 3, fecha: "Hoy" },
                  { tarea: "Laboratorio 4", curso: "Cálculo Diferencial", pendientes: 8, fecha: "Hace 3 días" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-orange-50">
                    <div className="flex-1">
                      <p className="font-medium">{item.tarea}</p>
                      <p className="text-sm text-muted-foreground">{item.curso}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.fecha}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Badge variant="destructive">{item.pendientes} sin calificar</Badge>
                      <Button size="sm">Calificar ahora</Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Estadísticas de Evaluación</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-green-600">45</p>
                    <p className="text-sm text-muted-foreground">Evaluadas esta semana</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-orange-600">28</p>
                    <p className="text-sm text-muted-foreground">Pendientes</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">8.6</p>
                    <p className="text-sm text-muted-foreground">Promedio general</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      }
    }

    if (userRole === "institution") {
      if (windowType === "estadisticas") {
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Total Estudiantes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">1,250</p>
                  <p className="text-sm text-green-600 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +5% vs mes anterior
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Total Profesores</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">85</p>
                  <p className="text-sm text-green-600">+2 nuevos este mes</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Promedio General</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">8.9</p>
                  <p className="text-sm text-green-600 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +0.3 vs semestre anterior
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Tasa de Aprobación</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">94%</p>
                  <p className="text-sm text-green-600">+2% vs año anterior</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Rendimiento por Nivel Educativo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { nivel: "Primaria", promedio: 9.1, alumnos: 450, aprobacion: 98 },
                  { nivel: "Secundaria", promedio: 8.8, alumnos: 420, aprobacion: 95 },
                  { nivel: "Preparatoria", promedio: 8.7, alumnos: 380, aprobacion: 92 },
                ].map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{item.nivel}</span>
                      <span className="text-sm text-muted-foreground">{item.alumnos} alumnos</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Promedio</span>
                          <span className="font-bold text-primary">{item.promedio}</span>
                        </div>
                        <Progress value={item.promedio * 10} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Aprobación</span>
                          <span className="font-bold text-green-600">{item.aprobacion}%</span>
                        </div>
                        <Progress value={item.aprobacion} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Ingresos Mensuales</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">$2,450,000</p>
                  <p className="text-sm text-muted-foreground mt-2">Colegiaturas y servicios</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Colegiaturas</span>
                      <span className="font-medium">$2,100,000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Servicios adicionales</span>
                      <span className="font-medium">$350,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Asistencia General</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-primary">93%</p>
                  <p className="text-sm text-muted-foreground mt-2">Promedio institucional</p>
                  <div className="mt-4">
                    <Progress value={93} className="h-3" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )
      }

      if (windowType === "maestros") {
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Profesores Destacados del Mes</span>
                  <Badge className="bg-yellow-600">Top 5</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  {
                    nombre: "Dr. Carlos Mendoza",
                    materia: "Matemáticas",
                    calificacion: 9.8,
                    cursos: 3,
                    alumnos: 85,
                  },
                  { nombre: "Dra. María López", materia: "Física", calificacion: 9.6, cursos: 2, alumnos: 60 },
                  {
                    nombre: "Prof. Juan Hernández",
                    materia: "Historia",
                    calificacion: 9.5,
                    cursos: 4,
                    alumnos: 120,
                  },
                  {
                    nombre: "Profa. Laura Martínez",
                    materia: "Literatura",
                    calificacion: 9.4,
                    cursos: 3,
                    alumnos: 90,
                  },
                  { nombre: "Dr. Roberto Sánchez", materia: "Química", calificacion: 9.3, cursos: 2, alumnos: 55 },
                ].map((maestro, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{maestro.nombre}</p>
                        {index === 0 && <Badge className="bg-yellow-600 text-xs">⭐ #1</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {maestro.materia} • {maestro.cursos} cursos • {maestro.alumnos} alumnos
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Evaluación</p>
                        <p className="text-lg font-bold text-primary">{maestro.calificacion}</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Ver perfil
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Gestión de Personal Docente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center mb-4">
                  <div>
                    <p className="text-2xl font-bold text-primary">85</p>
                    <p className="text-sm text-muted-foreground">Total activos</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">12</p>
                    <p className="text-sm text-muted-foreground">Nuevos este año</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">9.2</p>
                    <p className="text-sm text-muted-foreground">Evaluación promedio</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button className="flex-1">Contratar nuevo profesor</Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Ver todos
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      }

      if (windowType === "alumnos") {
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Alumnos Destacados del Semestre</span>
                  <Badge className="bg-blue-600">Top 10</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { nombre: "Ana García López", grado: "3° Secundaria", promedio: 9.8, asistencia: 100 },
                  { nombre: "Carlos Martínez Ruiz", grado: "2° Preparatoria", promedio: 9.6, asistencia: 98 },
                  { nombre: "María Fernández Torres", grado: "1° Preparatoria", promedio: 9.5, asistencia: 99 },
                  { nombre: "José Luis Ramírez", grado: "3° Secundaria", promedio: 9.4, asistencia: 97 },
                  { nombre: "Laura Sánchez Díaz", grado: "2° Secundaria", promedio: 9.4, asistencia: 100 },
                ].map((alumno, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-medium">{alumno.nombre}</p>
                        {index === 0 && <Badge className="bg-blue-600 text-xs">🏆 #1</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {alumno.grado} • Asistencia: {alumno.asistencia}%
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Promedio</p>
                        <p className="text-lg font-bold text-primary">{alumno.promedio}</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Ver perfil
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Gestión de Alumnos</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4 text-center mb-4">
                  <div>
                    <p className="text-2xl font-bold text-primary">1,250</p>
                    <p className="text-sm text-muted-foreground">Total activos</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">65</p>
                    <p className="text-sm text-muted-foreground">Nuevos ingresos</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">8.9</p>
                    <p className="text-sm text-muted-foreground">Promedio general</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">94%</p>
                    <p className="text-sm text-muted-foreground">Aprobación</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button className="flex-1">Registrar nuevo alumno</Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Ver todos
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      }
    }

    if (userRole === "parent") {
      if (windowType === "mis-hijos") {
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Información de mis Hijos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg space-y-3 bg-blue-50">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">Ana García López</h3>
                    <Badge className="bg-blue-600">3° Secundaria</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Promedio</p>
                      <p className="text-2xl font-bold text-primary">9.5</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Asistencia</p>
                      <p className="text-2xl font-bold text-green-600">98%</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Materias cursando</p>
                      <p className="text-lg font-bold">8</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tareas pendientes</p>
                      <p className="text-lg font-bold text-orange-600">2</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-green-100 rounded text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-green-800">Rendimiento excelente este semestre</span>
                  </div>
                  <Button className="w-full">Ver detalles completos</Button>
                </div>

                <div className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">Carlos García López</h3>
                    <Badge className="bg-green-600">5° Primaria</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Promedio</p>
                      <p className="text-2xl font-bold text-primary">9.2</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Asistencia</p>
                      <p className="text-2xl font-bold text-green-600">95%</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Materias cursando</p>
                      <p className="text-lg font-bold">6</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tareas pendientes</p>
                      <p className="text-lg font-bold text-green-600">0</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-blue-100 rounded text-sm">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-blue-800">Todas las tareas al día</span>
                  </div>
                  <Button className="w-full">Ver detalles completos</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-orange-600" />
                  <span>Notificaciones Recientes</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  {
                    hijo: "Ana",
                    mensaje: "Nueva calificación en Matemáticas: 9.5",
                    fecha: "Hace 2 horas",
                    tipo: "calificacion",
                  },
                  {
                    hijo: "Carlos",
                    mensaje: "Tarea de Ciencias entregada",
                    fecha: "Hace 5 horas",
                    tipo: "tarea",
                  },
                  {
                    hijo: "Ana",
                    mensaje: "Reunión con profesor programada para el 20 Oct",
                    fecha: "Ayer",
                    tipo: "reunion",
                  },
                ].map((notif, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                    <div
                      className={`p-2 rounded-full ${
                        notif.tipo === "calificacion"
                          ? "bg-green-100"
                          : notif.tipo === "tarea"
                            ? "bg-blue-100"
                            : "bg-orange-100"
                      }`}
                    >
                      {notif.tipo === "calificacion" && <Award className="h-4 w-4 text-green-600" />}
                      {notif.tipo === "tarea" && <FileText className="h-4 w-4 text-blue-600" />}
                      {notif.tipo === "reunion" && <Calendar className="h-4 w-4 text-orange-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{notif.hijo}</p>
                      <p className="text-sm text-muted-foreground">{notif.mensaje}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notif.fecha}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )
      }

      if (windowType === "progreso-academico") {
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Button variant="outline" size="sm">
                Ana García López
              </Button>
              <Button variant="ghost" size="sm">
                Carlos García López
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Progreso Académico - Ana García López</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-4 gap-4 text-center p-4 bg-blue-50 rounded-lg">
                  <div>
                    <p className="text-2xl font-bold text-primary">9.5</p>
                    <p className="text-sm text-muted-foreground">Promedio</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">98%</p>
                    <p className="text-sm text-muted-foreground">Asistencia</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-600">8</p>
                    <p className="text-sm text-muted-foreground">Materias</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-orange-600">2</p>
                    <p className="text-sm text-muted-foreground">Pendientes</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Calificaciones por Materia</h4>
                  {[
                    { materia: "Matemáticas", calificacion: 9.5, tendencia: "up", profesor: "Dr. Carlos Mendoza" },
                    { materia: "Ciencias", calificacion: 9.3, tendencia: "up", profesor: "Dra. María López" },
                    { materia: "Historia", calificacion: 9.6, tendencia: "stable", profesor: "Prof. Juan Hernández" },
                    { materia: "Inglés", calificacion: 9.4, tendencia: "up", profesor: "Profa. Laura Martínez" },
                    { materia: "Español", calificacion: 9.7, tendencia: "up", profesor: "Prof. Roberto Sánchez" },
                    {
                      materia: "Educación Física",
                      calificacion: 9.2,
                      tendencia: "stable",
                      profesor: "Prof. Diego Torres",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{item.materia}</p>
                        <p className="text-xs text-muted-foreground">{item.profesor}</p>
                        <Progress value={item.calificacion * 10} className="mt-2 h-2" />
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <span className="text-2xl font-bold text-primary">{item.calificacion}</span>
                        {item.tendencia === "up" && <TrendingUp className="h-5 w-5 text-green-600" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <span>Próximas Evaluaciones</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  { materia: "Matemáticas", tipo: "Examen Parcial", fecha: "15 Oct 2025", hora: "10:00 AM" },
                  { materia: "Historia", tipo: "Proyecto Final", fecha: "18 Oct 2025", hora: "Entrega" },
                  { materia: "Ciencias", tipo: "Laboratorio", fecha: "20 Oct 2025", hora: "2:00 PM" },
                  { materia: "Inglés", tipo: "Presentación Oral", fecha: "22 Oct 2025", hora: "11:00 AM" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.materia}</p>
                      <p className="text-xs text-muted-foreground">{item.tipo}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{item.fecha}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.hora}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  <span>Comunicación con Profesores</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Dr. Carlos Mendoza</p>
                    <p className="text-sm text-muted-foreground">Matemáticas</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Enviar mensaje
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Dra. María López</p>
                    <p className="text-sm text-muted-foreground">Ciencias</p>
                  </div>
                  <Button size="sm" variant="outline">
                    Enviar mensaje
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      }
    }

    if (windowType === "configuracion") {
      return (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Información Personal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre Completo</Label>
                <Input id="nombre" placeholder="Tu nombre completo" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input id="email" type="email" placeholder="tu@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono</Label>
                <Input id="telefono" type="tel" placeholder="+52 123 456 7890" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Cambiar Contraseña</Label>
                <Input id="password" type="password" placeholder="Nueva contraseña" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notificaciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notificaciones por Email</p>
                  <p className="text-sm text-muted-foreground">Recibir actualizaciones por correo</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Recordatorios de Tareas</p>
                  <p className="text-sm text-muted-foreground">Alertas de fechas límite</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Actualizaciones de Calificaciones</p>
                  <p className="text-sm text-muted-foreground">Notificar nuevas calificaciones</p>
                </div>
                <Switch defaultChecked />
              </div>
              {userRole === "parent" && (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Alertas de Asistencia</p>
                    <p className="text-sm text-muted-foreground">Notificar ausencias de mis hijos</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              )}
              {userRole === "teacher" && (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Recordatorios de Calificación</p>
                    <p className="text-sm text-muted-foreground">Alertas de evaluaciones pendientes</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button>Guardar Cambios</Button>
          </div>
        </div>
      )
    }

    return <p>Contenido no disponible</p>
  }

  const getWindowTitle = () => {
    const titles: Record<string, string> = {
      "mis-cursos": userRole === "teacher" ? "Mis Clases" : "Mis Cursos",
      "mis-calificaciones": "Mis Calificaciones",
      "mis-alumnos": "Mis Alumnos",
      calificaciones: "Gestión de Calificaciones",
      estadisticas: "Estadísticas Institucionales",
      maestros: "Gestión de Maestros",
      alumnos: "Gestión de Alumnos",
      "mis-hijos": "Mis Hijos",
      "progreso-academico": "Progreso Académico",
      configuracion: "Configuración",
    }
    return titles[windowType] || "Ventana"
  }

  const getWindowIcon = () => {
    const icons: Record<string, any> = {
      "mis-cursos": BookOpen,
      "mis-calificaciones": Award,
      "mis-alumnos": Users,
      calificaciones: Award,
      estadisticas: BarChart3,
      maestros: Users,
      alumnos: Users,
      "mis-hijos": Users,
      "progreso-academico": TrendingUp,
      configuracion: Settings,
    }
    const Icon = icons[windowType] || BookOpen
    return <Icon className="h-5 w-5" />
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            {getWindowIcon()}
            <span>{getWindowTitle()}</span>
          </DialogTitle>
          <DialogDescription>
            {windowType === "configuracion"
              ? "Administra tus preferencias y configuración de cuenta"
              : "Información detallada y gestión"}
          </DialogDescription>
        </DialogHeader>
        {renderContent()}
      </DialogContent>
    </Dialog>
  )
}
