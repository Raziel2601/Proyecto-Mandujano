// Base de datos de usuarios de prueba para validación
export interface TestUser {
  email: string
  password: string
  role: "student" | "teacher" | "institution" | "parent"
  name: string
}

export const testUsers: TestUser[] = [
  {
    email: "soto@hotmail.com",
    password: "260101",
    role: "student",
    name: "Soto Juárez",
  },
  {
    email: "yami@hotmail.com",
    password: "040303",
    role: "parent",
    name: "Yami García",
  },
  {
    email: "raziel@hotmail.com",
    password: "260101",
    role: "teacher",
    name: "Raziel Álvarez",
  },
  {
    email: "milo@hotmail.com",
    password: "123456",
    role: "institution",
    name: "Instituto Milo",
  },
]

export function validateUser(email: string, password: string): TestUser | null {
  const user = testUsers.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
  return user || null
}

export function registerUser(
  email: string,
  password: string,
  role: "student" | "teacher" | "institution" | "parent",
): boolean {
  // Verificar si el usuario ya existe
  const existingUser = testUsers.find((u) => u.email.toLowerCase() === email.toLowerCase())
  if (existingUser) {
    return false
  }

  // En un sistema real, aquí se guardaría en la base de datos
  // Por ahora solo simulamos el registro exitoso
  return true
}
