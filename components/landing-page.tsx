"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Cloud,
  Users,
  Zap,
  BookOpen,
  BarChart3,
  Shield,
  Smartphone,
  GraduationCap,
  Heart,
  School,
  LogIn,
  UserPlus,
} from "lucide-react"
import Image from "next/image"

interface LandingPageProps {
  onLogin: () => void
  onRegister: () => void
  isLoggedIn?: boolean
}

export function LandingPage({ onLogin, onRegister, isLoggedIn = false }: LandingPageProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance mb-6 text-white">
                SmartClass: La nueva forma de aprender
              </h1>
              <p className="text-xl md:text-2xl text-white/90 text-pretty mb-8 leading-relaxed">
                Transformando la educación con inteligencia artificial y sistemas en la nube.
              </p>
              <div className="mb-8">
                <p className="text-white/80 text-lg">
                  Franco Álvarez Estefanía
                  <br />
                  Soto Juárez Raziel
                </p>
              </div>
              {!isLoggedIn && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" variant="secondary" className="text-lg px-8 py-6" onClick={onRegister}>
                    <UserPlus className="mr-2 h-5 w-5" />
                    Comenzar Ahora
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 py-6 bg-white/10 border-white/20 text-white hover:bg-white/20"
                    onClick={onLogin}
                  >
                    <LogIn className="mr-2 h-5 w-5" />
                    Iniciar Sesión
                  </Button>
                </div>
              )}
            </div>
            <div className="relative">
              <Image
                src="/images/smartclass-hero.png"
                alt="SmartClass - Aula inteligente con estudiantes usando tecnología"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">El Problema Actual</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Las escuelas enfrentan desafíos significativos en la era digital
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-semibold mb-2">Poca Digitalización</h3>
                <p className="text-sm text-muted-foreground">
                  Las escuelas tienen sistemas obsoletos y procesos manuales
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Cloud className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-semibold mb-2">Herramientas Limitadas</h3>
                <p className="text-sm text-muted-foreground">Los alumnos no aprovechan herramientas en la nube</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-semibold mb-2">Retroalimentación Lenta</h3>
                <p className="text-sm text-muted-foreground">La comunicación entre docente y alumno es ineficiente</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Qué es SmartClass?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Una plataforma integral que combina inteligencia artificial, almacenamiento en la nube y herramientas
              modernas para revolucionar la educación
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="relative overflow-hidden">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>IA en Tiempo Real</CardTitle>
                <CardDescription>
                  Retroalimentación instantánea para alumnos con inteligencia artificial avanzada
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Corrección automática de tareas</li>
                  <li>• Sugerencias personalizadas</li>
                  <li>• Análisis de progreso individual</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Cloud className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Almacenamiento en la Nube</CardTitle>
                <CardDescription>Guarda tareas, exámenes y proyectos de forma segura y accesible</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Acceso desde cualquier dispositivo</li>
                  <li>• Backup automático</li>
                  <li>• Colaboración en tiempo real</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Panel de Profesores</CardTitle>
                <CardDescription>
                  Dashboard completo para ver avances y áreas de mejora de cada estudiante
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Métricas de rendimiento</li>
                  <li>• Reportes automáticos</li>
                  <li>• Identificación de dificultades</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Público Objetivo</h2>
            <p className="text-xl text-muted-foreground">SmartClass está diseñado para toda la comunidad educativa</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Alumnos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Reciben asesoría inmediata y personalizada</p>
                <ul className="text-sm space-y-1">
                  <li>✓ Feedback instantáneo</li>
                  <li>✓ Aprendizaje adaptativo</li>
                  <li>✓ Acceso 24/7</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <CardTitle>Docentes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Ahorran tiempo en revisiones y obtienen insights valiosos</p>
                <ul className="text-sm space-y-1">
                  <li>✓ Corrección automática</li>
                  <li>✓ Análisis detallado</li>
                  <li>✓ Más tiempo para enseñar</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle>Escuelas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Modernizan sus procesos y mejoran la calidad educativa</p>
                <ul className="text-sm space-y-1">
                  <li>✓ Digitalización completa</li>
                  <li>✓ Reportes institucionales</li>
                  <li>✓ Ventaja competitiva</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section id="technology" className="py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Tecnologías que impulsan SmartClass</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Construido con las tecnologías más modernas y confiables del mercado
            </p>
          </div>

          <div className="mb-12 flex justify-center">
            <Image
              src="/images/smartclass-tech.png"
              alt="Tabla de tecnologías SmartClass"
              width={800}
              height={600}
              className="rounded-lg shadow-2xl"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-white/10 border-white/20 text-white">
              <CardHeader className="text-center">
                <CardTitle className="text-lg">Front-end</CardTitle>
                <CardDescription className="text-white/70">Interfaces intuitivas y responsivas</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <Badge variant="secondary">React / Angular</Badge>
                  <p className="text-sm text-white/80">Experiencia de usuario fluida y consistente</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardHeader className="text-center">
                <CardTitle className="text-lg">Back-end</CardTitle>
                <CardDescription className="text-white/70">Lógica de negocio robusta y escalable</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <Badge variant="secondary">Node.js / Java Spring</Badge>
                  <p className="text-sm text-white/80">Procesamiento eficiente y alta disponibilidad</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardHeader className="text-center">
                <CardTitle className="text-lg">Base de Datos</CardTitle>
                <CardDescription className="text-white/70">Almacenamiento seguro y flexible</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <Badge variant="secondary">PostgreSQL / MongoDB</Badge>
                  <p className="text-sm text-white/80">Integridad de datos y escalabilidad</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardHeader className="text-center">
                <CardTitle className="text-lg">DevOps & QA</CardTitle>
                <CardDescription className="text-white/70">Despliegue y mantenimiento continuo</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <div className="space-y-2">
                  <Badge variant="secondary">Docker, Kubernetes</Badge>
                  <p className="text-sm text-white/80">Rapidez en actualizaciones y estabilidad</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Beneficios Clave</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transforma la experiencia educativa con SmartClass
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Facilita el Aprendizaje</h3>
                <p className="text-muted-foreground">
                  Mejora la gestión académica con herramientas intuitivas y eficientes
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Brain className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Moderniza la Enseñanza</h3>
                <p className="text-muted-foreground">
                  Integra inteligencia artificial para una educación del siglo XXI
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Smartphone className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Acceso Multiplataforma</h3>
                <p className="text-muted-foreground">Disponible en web y móvil para aprender desde cualquier lugar</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <BarChart3 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Reduce Tiempos</h3>
                <p className="text-muted-foreground">
                  Automatiza correcciones y acelera la retroalimentación educativa
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/images/smartclass-impact.png"
                alt="Comunidad educativa diversa - estudiantes, padres, docentes"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Nuestro impacto: ¿Quién se beneficia?</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="h-6 w-6 text-accent" />
                    <h3 className="font-semibold text-lg">Alumnos 🎓</h3>
                  </div>
                  <p className="text-white/90 text-sm">
                    Aprenden de forma interactiva y reciben retroalimentación inmediata, mejorando su comprensión y
                    rendimiento.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Users className="h-6 w-6 text-accent" />
                    <h3 className="font-semibold text-lg">Docentes 👨‍🏫</h3>
                  </div>
                  <p className="text-white/90 text-sm">
                    Optimizan su tiempo corrigiendo y evaluando más rápido, permitiendo un mayor enfoque en la enseñanza
                    personalizada.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <School className="h-6 w-6 text-accent" />
                    <h3 className="font-semibold text-lg">Escuelas 🏫</h3>
                  </div>
                  <p className="text-white/90 text-sm">
                    Modernizan su propuesta educativa, atrayendo a más estudiantes y posicionándose como líderes en
                    innovación.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Heart className="h-6 w-6 text-accent" />
                    <h3 className="font-semibold text-lg">Padres 👨‍👩‍👧‍👦</h3>
                  </div>
                  <p className="text-white/90 text-sm">
                    Monitorean el progreso académico de sus hijos en tiempo real, participando activamente en su
                    educación.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Listo para Revolucionar tu Aula?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            SmartClass es la integración de tecnologías modernas al aula, formando profesionales preparados para el
            futuro.
          </p>
          {!isLoggedIn && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6" onClick={onRegister}>
                <Brain className="mr-2 h-5 w-5" />
                Solicitar Demo
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <Users className="mr-2 h-5 w-5" />
                Contactar Ventas
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-6 w-6" />
                <span className="font-bold text-lg">SmartClass</span>
              </div>
              <p className="text-sm text-muted">
                La nueva forma de aprender con inteligencia artificial y sistemas en la nube.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li>
                  <a href="#features" className="hover:text-background transition-colors">
                    Características
                  </a>
                </li>
                <li>
                  <a href="#technology" className="hover:text-background transition-colors">
                    Tecnología
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-background transition-colors">
                    Beneficios
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li>
                  <a href="#impact" className="hover:text-background transition-colors">
                    Impacto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Carreras
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2 text-sm text-muted">
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Documentación
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Contacto
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-background transition-colors">
                    Estado del Sistema
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-muted/20 mt-8 pt-8 text-center">
            <p className="text-sm text-muted">© 2025 SmartClass. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
