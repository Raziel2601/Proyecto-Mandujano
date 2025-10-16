"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Clock,
  Users,
  Star,
  Award,
  Play,
  TrendingUp,
  Target,
  Brain,
  Lock,
  CheckCircle,
  Calendar,
} from "lucide-react"
import { useState } from "react"

interface ContentSectionProps {
  section: "cursos" | "materias" | "maestros-top"
  userRole: string
}

export function ContentSection({ section, userRole }: ContentSectionProps) {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)

  const getSectionTitle = () => {
    if (section === "cursos") {
      switch (userRole) {
        case "alumno":
          return { title: "Mis Cursos", subtitle: "Explora y gestiona tus cursos" }
        case "maestro":
          return { title: "Mis Clases", subtitle: "Gestiona las clases que impartes" }
        case "institucion":
          return { title: "Cursos Ofrecidos", subtitle: "Catálogo completo de cursos de la institución" }
        case "padre":
          return { title: "Cursos de mis Hijos", subtitle: "Monitorea el progreso académico de tus hijos" }
        default:
          return { title: "Catálogo de Cursos", subtitle: "Explora nuestros cursos" }
      }
    }
    if (section === "materias") {
      switch (userRole) {
        case "alumno":
          return { title: "Mis Materias", subtitle: "Materias en las que estás inscrito" }
        case "maestro":
          return { title: "Mis Materias", subtitle: "Materias que impartes" }
        case "institucion":
          return { title: "Materias", subtitle: "Todas las materias disponibles en la institución" }
        case "padre":
          return { title: "Materias de mis Hijos", subtitle: "Materias que cursan tus hijos" }
        default:
          return { title: "Materias por Área", subtitle: "Organización de contenido académico" }
      }
    }
    if (section === "maestros-top") {
      switch (userRole) {
        case "alumno":
          return { title: "Maestros Destacados", subtitle: "Los educadores más valorados" }
        case "maestro":
          return { title: "Mis Alumnos", subtitle: "Gestiona tus estudiantes" }
        case "institucion":
          return { title: "Personal Docente", subtitle: "Maestros de la institución" }
        case "padre":
          return { title: "Maestros", subtitle: "Profesores de tus hijos" }
        default:
          return { title: "Maestros Destacados", subtitle: "Los educadores más valorados" }
      }
    }
    return { title: "", subtitle: "" }
  }

  const sectionInfo = getSectionTitle()

  if (section === "cursos") {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">{sectionInfo.title}</h2>
          <p className="text-muted-foreground">{sectionInfo.subtitle}</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <Play className="h-5 w-5 text-blue-600" />
            <span>Cursos en Progreso</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="bg-blue-600">En curso</Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">4.8</span>
                  </div>
                </div>
                <CardTitle className="text-lg">Álgebra Avanzada</CardTitle>
                <CardDescription>
                  Domina ecuaciones complejas con retroalimentación de IA en tiempo real
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>12 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>245 estudiantes</span>
                    </div>
                  </div>
                  <Progress value={65} className="h-2" />
                  <p className="text-xs text-muted-foreground">65% completado - 4 semanas restantes</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Próxima clase: Lun 14 Oct</span>
                    <span className="font-medium text-blue-600">Calificación: 8.5</span>
                  </div>
                  <Button className="w-full">
                    <Play className="mr-2 h-4 w-4" />
                    Continuar Curso
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-blue-600">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="bg-blue-600">En curso</Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">4.9</span>
                  </div>
                </div>
                <CardTitle className="text-lg">Física Cuántica</CardTitle>
                <CardDescription>Explora los misterios del universo con simulaciones interactivas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>16 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>189 estudiantes</span>
                    </div>
                  </div>
                  <Progress value={30} className="h-2" />
                  <p className="text-xs text-muted-foreground">30% completado - 11 semanas restantes</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Próxima clase: Mar 15 Oct</span>
                    <span className="font-medium text-blue-600">Calificación: 7.8</span>
                  </div>
                  <Button className="w-full">
                    <Play className="mr-2 h-4 w-4" />
                    Continuar Curso
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span>Cursos Disponibles para Inscripción</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-green-600">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Disponible
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">4.7</span>
                  </div>
                </div>
                <CardTitle className="text-lg">Python para IA</CardTitle>
                <CardDescription>Aprende a programar algoritmos de inteligencia artificial desde cero</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>20 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>312 estudiantes</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Inicio: 21 Oct 2025</span>
                    <Badge variant="outline" className="text-xs">
                      15 cupos
                    </Badge>
                  </div>
                  <div className="p-2 bg-green-50 rounded text-xs">
                    <p className="font-medium text-green-800">✓ Sin prerrequisitos</p>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Inscribirse Ahora
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-green-600">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Disponible
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">4.9</span>
                  </div>
                </div>
                <CardTitle className="text-lg">Literatura Contemporánea</CardTitle>
                <CardDescription>Análisis profundo de obras literarias del siglo XXI</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>14 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>156 estudiantes</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Inicio: 28 Oct 2025</span>
                    <Badge variant="outline" className="text-xs">
                      8 cupos
                    </Badge>
                  </div>
                  <div className="p-2 bg-green-50 rounded text-xs">
                    <p className="font-medium text-green-800">✓ Sin prerrequisitos</p>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Inscribirse Ahora
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-green-600">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Disponible
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">4.8</span>
                  </div>
                </div>
                <CardTitle className="text-lg">Diseño UX/UI</CardTitle>
                <CardDescription>Crea experiencias digitales centradas en el usuario</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>18 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>203 estudiantes</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Inicio: 4 Nov 2025</span>
                    <Badge variant="outline" className="text-xs">
                      12 cupos
                    </Badge>
                  </div>
                  <div className="p-2 bg-green-50 rounded text-xs">
                    <p className="font-medium text-green-800">✓ Sin prerrequisitos</p>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Inscribirse Ahora
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <Lock className="h-5 w-5 text-orange-600" />
            <span>Cursos Bloqueados - Completa Prerrequisitos</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-orange-600 opacity-75">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                    Bloqueado
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">4.9</span>
                  </div>
                </div>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-orange-600" />
                  <span>Cálculo Diferencial</span>
                </CardTitle>
                <CardDescription>Fundamentos del cálculo y sus aplicaciones prácticas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>16 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>278 estudiantes</span>
                    </div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded text-sm space-y-2">
                    <p className="font-medium text-orange-800 flex items-center space-x-2">
                      <Lock className="h-4 w-4" />
                      <span>Prerrequisito requerido:</span>
                    </p>
                    <div className="pl-6">
                      <p className="text-orange-700">• Álgebra Avanzada (En progreso - 65%)</p>
                      <Progress value={65} className="h-1 mt-1" />
                    </div>
                  </div>
                  <Button className="w-full" disabled>
                    <Lock className="mr-2 h-4 w-4" />
                    Completa Álgebra Avanzada
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-orange-600 opacity-75">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                    Bloqueado
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">5.0</span>
                  </div>
                </div>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-orange-600" />
                  <span>Machine Learning Avanzado</span>
                </CardTitle>
                <CardDescription>Redes neuronales profundas y algoritmos complejos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>24 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>145 estudiantes</span>
                    </div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded text-sm space-y-2">
                    <p className="font-medium text-orange-800 flex items-center space-x-2">
                      <Lock className="h-4 w-4" />
                      <span>Prerrequisito requerido:</span>
                    </p>
                    <div className="pl-6">
                      <p className="text-orange-700">• Python para IA (No inscrito)</p>
                    </div>
                  </div>
                  <Button className="w-full" disabled>
                    <Lock className="mr-2 h-4 w-4" />
                    Inscríbete en Python para IA
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-orange-600 opacity-75">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                    Bloqueado
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">4.8</span>
                  </div>
                </div>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-orange-600" />
                  <span>Física Relativista</span>
                </CardTitle>
                <CardDescription>Teoría de la relatividad especial y general</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>18 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>98 estudiantes</span>
                    </div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded text-sm space-y-2">
                    <p className="font-medium text-orange-800 flex items-center space-x-2">
                      <Lock className="h-4 w-4" />
                      <span>Prerrequisito requerido:</span>
                    </p>
                    <div className="pl-6">
                      <p className="text-orange-700">• Física Cuántica (En progreso - 30%)</p>
                      <Progress value={30} className="h-1 mt-1" />
                    </div>
                  </div>
                  <Button className="w-full" disabled>
                    <Lock className="mr-2 h-4 w-4" />
                    Completa Física Cuántica
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-purple-600" />
            <span>Próximos Cursos - Próximamente</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-purple-600">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    Próximamente
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Nuevo
                  </Badge>
                </div>
                <CardTitle className="text-lg">Blockchain y Criptomonedas</CardTitle>
                <CardDescription>Tecnología blockchain y desarrollo de contratos inteligentes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>22 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Ene 2026</span>
                    </div>
                  </div>
                  <div className="p-2 bg-purple-50 rounded text-xs">
                    <p className="font-medium text-purple-800">Lanzamiento estimado: Enero 2026</p>
                    <p className="text-purple-700 mt-1">Regístrate para recibir notificaciones</p>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Notificarme
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-purple-600">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    Próximamente
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Nuevo
                  </Badge>
                </div>
                <CardTitle className="text-lg">Computación Cuántica</CardTitle>
                <CardDescription>Introducción a los algoritmos cuánticos y qubits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>20 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Feb 2026</span>
                    </div>
                  </div>
                  <div className="p-2 bg-purple-50 rounded text-xs">
                    <p className="font-medium text-purple-800">Lanzamiento estimado: Febrero 2026</p>
                    <p className="text-purple-700 mt-1">Curso de nivel avanzado</p>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Notificarme
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-purple-600">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                    Próximamente
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Nuevo
                  </Badge>
                </div>
                <CardTitle className="text-lg">Realidad Virtual y Metaverso</CardTitle>
                <CardDescription>Desarrollo de experiencias inmersivas en VR</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>16 semanas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Mar 2026</span>
                    </div>
                  </div>
                  <div className="p-2 bg-purple-50 rounded text-xs">
                    <p className="font-medium text-purple-800">Lanzamiento estimado: Marzo 2026</p>
                    <p className="text-purple-700 mt-1">Incluye kit de desarrollo VR</p>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Calendar className="mr-2 h-4 w-4" />
                    Notificarme
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  if (section === "materias") {
    if (selectedSubject) {
      const subjectDetails: Record<string, any> = {
        matematicas: {
          name: "Matemáticas",
          icon: Brain,
          color: "blue",
          description: "Ciencias exactas que estudian las propiedades de números, figuras y relaciones",
          courses: [
            {
              name: "Álgebra Avanzada",
              level: "Avanzado",
              duration: "12 semanas",
              students: 245,
              rating: 4.8,
              status: "En progreso",
              progress: 65,
              description: "Ecuaciones complejas, matrices y sistemas lineales",
            },
            {
              name: "Cálculo Diferencial",
              level: "Avanzado",
              duration: "16 semanas",
              students: 278,
              rating: 4.9,
              status: "Bloqueado",
              prerequisite: "Álgebra Avanzada",
              description: "Límites, derivadas y aplicaciones del cálculo",
            },
            {
              name: "Geometría Analítica",
              level: "Intermedio",
              duration: "10 semanas",
              students: 198,
              rating: 4.7,
              status: "Disponible",
              description: "Estudio de figuras geométricas mediante coordenadas",
            },
            {
              name: "Estadística y Probabilidad",
              level: "Intermedio",
              duration: "14 semanas",
              students: 312,
              rating: 4.8,
              status: "Disponible",
              description: "Análisis de datos y teoría de probabilidades",
            },
          ],
        },
        fisica: {
          name: "Física",
          icon: Target,
          color: "green",
          description: "Ciencia que estudia las propiedades de la materia y la energía",
          courses: [
            {
              name: "Física Cuántica",
              level: "Avanzado",
              duration: "16 semanas",
              students: 189,
              rating: 4.9,
              status: "En progreso",
              progress: 30,
              description: "Mecánica cuántica y comportamiento de partículas",
            },
            {
              name: "Física Relativista",
              level: "Avanzado",
              duration: "18 semanas",
              students: 98,
              rating: 4.8,
              status: "Bloqueado",
              prerequisite: "Física Cuántica",
              description: "Teoría de la relatividad especial y general",
            },
            {
              name: "Mecánica Clásica",
              level: "Básico",
              duration: "12 semanas",
              students: 456,
              rating: 4.7,
              status: "Disponible",
              description: "Leyes de Newton y movimiento de cuerpos",
            },
            {
              name: "Termodinámica",
              level: "Intermedio",
              duration: "14 semanas",
              students: 234,
              rating: 4.8,
              status: "Disponible",
              description: "Calor, energía y leyes termodinámicas",
            },
          ],
        },
        programacion: {
          name: "Programación",
          icon: Target,
          color: "purple",
          description: "Desarrollo de software y algoritmos computacionales",
          courses: [
            {
              name: "Python para IA",
              level: "Intermedio",
              duration: "20 semanas",
              students: 312,
              rating: 4.7,
              status: "Disponible",
              description: "Programación en Python para inteligencia artificial",
            },
            {
              name: "Machine Learning Avanzado",
              level: "Avanzado",
              duration: "24 semanas",
              students: 145,
              rating: 5.0,
              status: "Bloqueado",
              prerequisite: "Python para IA",
              description: "Redes neuronales y algoritmos de ML complejos",
            },
            {
              name: "Desarrollo Web Full Stack",
              level: "Intermedio",
              duration: "18 semanas",
              students: 567,
              rating: 4.9,
              status: "Disponible",
              description: "React, Node.js y bases de datos",
            },
            {
              name: "Algoritmos y Estructuras de Datos",
              level: "Básico",
              duration: "16 semanas",
              students: 423,
              rating: 4.8,
              status: "Disponible",
              description: "Fundamentos de algoritmos y estructuras",
            },
          ],
        },
      }

      const subject = subjectDetails[selectedSubject]
      const Icon = subject.icon

      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-3 bg-${subject.color}-100 rounded-lg`}>
                <Icon className={`h-8 w-8 text-${subject.color}-600`} />
              </div>
              <div>
                <h2 className="text-3xl font-bold">{subject.name}</h2>
                <p className="text-muted-foreground">{subject.description}</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => setSelectedSubject(null)}>
              Volver a Materias
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {subject.courses.map((course: any, index: number) => (
              <Card
                key={index}
                className={`hover:shadow-lg transition-shadow ${
                  course.status === "En progreso"
                    ? "border-l-4 border-l-blue-600"
                    : course.status === "Bloqueado"
                      ? "border-l-4 border-l-orange-600 opacity-75"
                      : "border-l-4 border-l-green-600"
                }`}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge
                      className={
                        course.status === "En progreso"
                          ? "bg-blue-600"
                          : course.status === "Bloqueado"
                            ? "bg-orange-600"
                            : "bg-green-600"
                      }
                    >
                      {course.status}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{course.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    {course.status === "Bloqueado" && <Lock className="h-5 w-5 text-orange-600" />}
                    <span>{course.name}</span>
                  </CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <Badge variant="outline">{course.level}</Badge>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{course.students}</span>
                        </div>
                      </div>
                    </div>

                    {course.status === "En progreso" && (
                      <>
                        <Progress value={course.progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">{course.progress}% completado</p>
                        <Button className="w-full">
                          <Play className="mr-2 h-4 w-4" />
                          Continuar Curso
                        </Button>
                      </>
                    )}

                    {course.status === "Bloqueado" && (
                      <>
                        <div className="p-2 bg-orange-50 rounded text-xs">
                          <p className="font-medium text-orange-800">Prerrequisito: {course.prerequisite}</p>
                        </div>
                        <Button className="w-full" disabled>
                          <Lock className="mr-2 h-4 w-4" />
                          Completa {course.prerequisite}
                        </Button>
                      </>
                    )}

                    {course.status === "Disponible" && (
                      <Button className="w-full bg-transparent" variant="outline">
                        <BookOpen className="mr-2 h-4 w-4" />
                        Ver Detalles e Inscribirse
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )
    }

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">{sectionInfo.title}</h2>
          <p className="text-muted-foreground">{sectionInfo.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedSubject("matematicas")}
          >
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-6 w-6 text-blue-500" />
                <span>Ciencias Exactas</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Matemáticas</h4>
                    <p className="text-sm text-muted-foreground">Álgebra, Cálculo, Geometría, Estadística</p>
                  </div>
                  <Badge>8 cursos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Física</h4>
                    <p className="text-sm text-muted-foreground">Mecánica, Termodinámica, Cuántica, Relatividad</p>
                  </div>
                  <Badge>6 cursos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Química</h4>
                    <p className="text-sm text-muted-foreground">Orgánica, Inorgánica, Analítica, Bioquímica</p>
                  </div>
                  <Badge>5 cursos</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-6 w-6 text-green-500" />
                <span>Humanidades</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Literatura</h4>
                    <p className="text-sm text-muted-foreground">Clásica, Contemporánea, Análisis Literario</p>
                  </div>
                  <Badge>7 cursos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Historia</h4>
                    <p className="text-sm text-muted-foreground">Universal, Nacional, Arte, Civilizaciones</p>
                  </div>
                  <Badge>9 cursos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Filosofía</h4>
                    <p className="text-sm text-muted-foreground">Ética, Lógica, Metafísica, Epistemología</p>
                  </div>
                  <Badge>4 cursos</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedSubject("programacion")}
          >
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-6 w-6 text-purple-500" />
                <span>Tecnología</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Programación</h4>
                    <p className="text-sm text-muted-foreground">Python, JavaScript, Java, C++</p>
                  </div>
                  <Badge>12 cursos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Inteligencia Artificial</h4>
                    <p className="text-sm text-muted-foreground">Machine Learning, Deep Learning, NLP</p>
                  </div>
                  <Badge>6 cursos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Robótica</h4>
                    <p className="text-sm text-muted-foreground">Diseño, Programación, Control, Automatización</p>
                  </div>
                  <Badge>4 cursos</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-6 w-6 text-orange-500" />
                <span>Idiomas</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Inglés</h4>
                    <p className="text-sm text-muted-foreground">Básico, Intermedio, Avanzado, Business</p>
                  </div>
                  <Badge>15 cursos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Francés</h4>
                    <p className="text-sm text-muted-foreground">Conversación, Gramática, Literatura</p>
                  </div>
                  <Badge>8 cursos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div>
                    <h4 className="font-medium">Mandarín</h4>
                    <p className="text-sm text-muted-foreground">Básico, Caracteres, Conversación</p>
                  </div>
                  <Badge>5 cursos</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (section === "maestros-top") {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">{sectionInfo.title}</h2>
          <p className="text-muted-foreground">{sectionInfo.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                CM
              </div>
              <CardTitle>Prof. Carlos Mendoza</CardTitle>
              <CardDescription>Especialista en Matemáticas Avanzadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Calificación</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.9</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Estudiantes</span>
                  <span className="font-medium">1,245</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Experiencia</span>
                  <span className="font-medium">12 años</span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Especialidades:</p>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary" className="text-xs">
                      Cálculo
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Álgebra
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Geometría
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Award className="h-4 w-4" />
                  <span>Profesor del Año 2023</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                AR
              </div>
              <CardTitle>Dra. Ana Rodríguez</CardTitle>
              <CardDescription>Experta en Física Cuántica</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Calificación</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.8</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Estudiantes</span>
                  <span className="font-medium">892</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Experiencia</span>
                  <span className="font-medium">15 años</span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Especialidades:</p>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary" className="text-xs">
                      Mecánica
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Cuántica
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Relatividad
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Award className="h-4 w-4" />
                  <span>Investigadora Destacada</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                LG
              </div>
              <CardTitle>Ing. Luis García</CardTitle>
              <CardDescription>Pionero en Inteligencia Artificial</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Calificación</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">4.9</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Estudiantes</span>
                  <span className="font-medium">2,156</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Experiencia</span>
                  <span className="font-medium">10 años</span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Especialidades:</p>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary" className="text-xs">
                      Python
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      ML
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Deep Learning
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Award className="h-4 w-4" />
                  <span>Innovador Tecnológico</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return null
}
