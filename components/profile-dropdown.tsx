"use client"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  User,
  Settings,
  LogOut,
  BookOpen,
  Award,
  Users,
  BarChart3,
  GraduationCap,
  TrendingUp,
  ChevronDown,
} from "lucide-react"

interface ProfileDropdownProps {
  userRole: string
  userName?: string
  onLogout: () => void
  onViewProfile: () => void
  onOpenWindow: (window: string) => void
}

export function ProfileDropdown({ userRole, userName, onLogout, onViewProfile, onOpenWindow }: ProfileDropdownProps) {
  const getRoleIcon = () => {
    switch (userRole) {
      case "student":
        return "👨‍🎓"
      case "teacher":
        return "👨‍🏫"
      case "institution":
        return "🏫"
      case "parent":
        return "👨‍👩‍👧‍👦"
      default:
        return "👤"
    }
  }

  const getRoleLabel = () => {
    switch (userRole) {
      case "student":
        return "Alumno"
      case "teacher":
        return "Maestro"
      case "institution":
        return "Institución"
      case "parent":
        return "Padre"
      default:
        return "Usuario"
    }
  }

  const getRoleInitials = () => {
    if (userName) {
      const names = userName.split(" ")
      if (names.length >= 2) {
        return (names[0][0] + names[1][0]).toUpperCase()
      }
      return userName.substring(0, 2).toUpperCase()
    }

    switch (userRole) {
      case "student":
        return "AL"
      case "teacher":
        return "MA"
      case "institution":
        return "IN"
      case "parent":
        return "PA"
      default:
        return "US"
    }
  }

  const getMenuOptions = () => {
    const commonOptions = [
      { icon: User, label: "Ver Perfil", action: onViewProfile },
      { icon: Settings, label: "Configuración", action: () => onOpenWindow("configuracion") },
    ]

    const roleSpecificOptions: Record<string, Array<{ icon: any; label: string; action: () => void }>> = {
      student: [
        { icon: BookOpen, label: "Mis Cursos", action: () => onOpenWindow("mis-cursos") },
        { icon: Award, label: "Mis Calificaciones", action: () => onOpenWindow("mis-calificaciones") },
      ],
      teacher: [
        { icon: BookOpen, label: "Mis Clases", action: () => onOpenWindow("mis-clases") },
        { icon: Users, label: "Mis Alumnos", action: () => onOpenWindow("mis-alumnos") },
        { icon: Award, label: "Calificar", action: () => onOpenWindow("calificar") },
      ],
      institution: [
        { icon: BarChart3, label: "Estadísticas", action: () => onOpenWindow("estadisticas") },
        { icon: GraduationCap, label: "Gestión de Maestros", action: () => onOpenWindow("maestros") },
        { icon: Users, label: "Gestión de Alumnos", action: () => onOpenWindow("alumnos") },
      ],
      parent: [
        { icon: Users, label: "Mis Hijos", action: () => onOpenWindow("mis-hijos") },
        { icon: TrendingUp, label: "Progreso Académico", action: () => onOpenWindow("progreso-academico") },
      ],
    }

    return {
      common: commonOptions,
      specific: roleSpecificOptions[userRole] || [],
    }
  }

  const menuOptions = getMenuOptions()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2 hover:bg-accent transition-colors">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
              {getRoleInitials()}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm font-medium leading-none">{userName || getRoleLabel()}</span>
            <span className="text-xs text-muted-foreground">{getRoleLabel()}</span>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="font-normal">
          <div className="flex items-center gap-3 py-2">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary text-primary-foreground text-lg font-bold">
                {getRoleInitials()}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-semibold leading-none">{userName || getRoleLabel()}</p>
              <p className="text-xs text-muted-foreground">
                {userRole === "student" && "Estudiante activo"}
                {userRole === "teacher" && "Docente"}
                {userRole === "institution" && "Administrador"}
                {userRole === "parent" && "Tutor"}
              </p>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {menuOptions.common.map((option, index) => (
          <DropdownMenuItem key={index} onClick={option.action} className="cursor-pointer">
            <option.icon className="mr-2 h-4 w-4" />
            <span>{option.label}</span>
          </DropdownMenuItem>
        ))}

        {menuOptions.specific.length > 0 && (
          <>
            <DropdownMenuSeparator />
            {menuOptions.specific.map((option, index) => (
              <DropdownMenuItem key={index} onClick={option.action} className="cursor-pointer">
                <option.icon className="mr-2 h-4 w-4" />
                <span>{option.label}</span>
              </DropdownMenuItem>
            ))}
          </>
        )}

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={onLogout} className="cursor-pointer text-destructive focus:text-destructive">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Cerrar Sesión</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
