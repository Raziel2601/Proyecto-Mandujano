"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LoginModal } from "@/components/login-modal"
import { ProfileDropdown } from "@/components/profile-dropdown"
import { ProfileModal } from "@/components/profile-modal"
import { ProfileWindow } from "@/components/profile-windows"
import { ContentSection } from "@/components/content-sections"
import { LandingPage } from "@/components/landing-page"
import { Brain, LogIn, BookMarked, BookOpen, Trophy, AlertCircle } from "lucide-react"

export default function SmartClassLanding() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [loginMode, setLoginMode] = useState<"login" | "register">("login")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userName, setUserName] = useState<string>("")
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [profileWindow, setProfileWindow] = useState<string | null>(null)
  const [currentSection, setCurrentSection] = useState<string | null>(null)

  const handleProtectedNavigation = (section: string) => {
    if (!isLoggedIn) {
      setLoginMode("login")
      setIsLoginOpen(true)
    } else {
      setCurrentSection(section)
    }
  }

  const handleLoginSuccess = (role: string, name: string) => {
    console.log("[v0] Login success - Role:", role, "Name:", name)
    setIsLoggedIn(true)
    setUserRole(role)
    setUserName(name)
    setIsLoginOpen(false)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    setUserName("")
    setCurrentSection(null)
    setProfileWindow(null)
  }

  const handleViewProfile = () => {
    setIsProfileOpen(true)
  }

  const handleOpenWindow = (window: string) => {
    setProfileWindow(window)
  }

  const openLogin = () => {
    setLoginMode("login")
    setIsLoginOpen(true)
  }

  const openRegister = () => {
    setLoginMode("register")
    setIsLoginOpen(true)
  }

  const getNavigationLabels = () => {
    switch (userRole) {
      case "student":
        return {
          first: "Cursos",
          second: "Materias",
          third: "Maestros Top",
        }
      case "teacher":
        return {
          first: "Mis Clases",
          second: "Mis Materias",
          third: "Mis Alumnos",
        }
      case "institution":
        return {
          first: "Cursos Ofrecidos",
          second: "Materias",
          third: "Personal Docente",
        }
      case "parent":
        return {
          first: "Cursos de mis Hijos",
          second: "Materias",
          third: "Maestros",
        }
      default:
        return {
          first: "Cursos",
          second: "Materias",
          third: "Maestros Top",
        }
    }
  }

  const navLabels = getNavigationLabels()

  if (currentSection && isLoggedIn) {
    return (
      <div className="min-h-screen bg-background">
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button
                onClick={() => setCurrentSection(null)}
                className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              >
                <Brain className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl text-foreground">SmartClass</span>
              </button>
              <div className="hidden md:flex items-center space-x-6">
                <button
                  onClick={() => setCurrentSection("cursos")}
                  className={`flex items-center space-x-1 transition-colors ${
                    currentSection === "cursos"
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <BookMarked className="h-4 w-4" />
                  <span>{navLabels.first}</span>
                </button>
                <button
                  onClick={() => setCurrentSection("materias")}
                  className={`flex items-center space-x-1 transition-colors ${
                    currentSection === "materias"
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{navLabels.second}</span>
                </button>
                <button
                  onClick={() => setCurrentSection("maestros-top")}
                  className={`flex items-center space-x-1 transition-colors ${
                    currentSection === "maestros-top"
                      ? "text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Trophy className="h-4 w-4" />
                  <span>{navLabels.third}</span>
                </button>
                <ProfileDropdown
                  userRole={userRole!}
                  userName={userName}
                  onLogout={handleLogout}
                  onViewProfile={handleViewProfile}
                  onOpenWindow={handleOpenWindow}
                />
              </div>
            </div>
          </div>
        </nav>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ContentSection section={currentSection as "cursos" | "materias" | "maestros-top"} userRole={userRole!} />
        </main>

        <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} userRole={userRole!} />
        <ProfileWindow
          isOpen={profileWindow !== null}
          onClose={() => setProfileWindow(null)}
          windowType={profileWindow || ""}
          userRole={userRole!}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-primary" />
              <span className="font-bold text-xl text-foreground">SmartClass</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => handleProtectedNavigation("cursos")}
                className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <BookMarked className="h-4 w-4" />
                <span>{navLabels.first}</span>
                {!isLoggedIn && <AlertCircle className="h-3 w-3 text-orange-500" />}
              </button>
              <button
                onClick={() => handleProtectedNavigation("materias")}
                className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                <span>{navLabels.second}</span>
                {!isLoggedIn && <AlertCircle className="h-3 w-3 text-orange-500" />}
              </button>
              <button
                onClick={() => handleProtectedNavigation("maestros-top")}
                className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Trophy className="h-4 w-4" />
                <span>{navLabels.third}</span>
                {!isLoggedIn && <AlertCircle className="h-3 w-3 text-orange-500" />}
              </button>
              {isLoggedIn ? (
                <ProfileDropdown
                  userRole={userRole!}
                  userName={userName}
                  onLogout={handleLogout}
                  onViewProfile={handleViewProfile}
                  onOpenWindow={handleOpenWindow}
                />
              ) : (
                <Button onClick={openLogin}>
                  <LogIn className="mr-2 h-4 w-4" />
                  Ingresar
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <LandingPage onLogin={openLogin} onRegister={openRegister} isLoggedIn={isLoggedIn} />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        mode={loginMode}
        onLoginSuccess={handleLoginSuccess}
      />

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} userRole={userRole!} />
      <ProfileWindow
        isOpen={profileWindow !== null}
        onClose={() => setProfileWindow(null)}
        windowType={profileWindow || ""}
        userRole={userRole!}
      />
    </div>
  )
}
