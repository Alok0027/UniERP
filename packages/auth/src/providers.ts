import { db, hashPassword, UserRole } from '@college-erp/database'

export interface CreateUserData {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
  role: UserRole
  avatar?: string
}

export const createUser = async (userData: CreateUserData) => {
  const existingUser = await db.user.findUnique({
    where: { email: userData.email }
  })

  if (existingUser) {
    throw new Error('User with this email already exists')
  }

  const hashedPassword = await hashPassword(userData.password)

  const user = await db.user.create({
    data: {
      ...userData,
      password: hashedPassword
    }
  })

  // Remove password from response
  const { password, ...userWithoutPassword } = user
  return userWithoutPassword
}

export const getUserById = async (id: string): Promise<any> => {
  const user = await db.user.findUnique({
    where: { id },
    include: {
      student: true,
      faculty: true,
      staff: true,
      parent: true,
      permissions: true
    }
  })

  if (!user) {
    return null
  }

  const { password, ...userWithoutPassword } = user
  return userWithoutPassword
}

export const getUserByEmail = async (email: string): Promise<any> => {
  const user = await db.user.findUnique({
    where: { email },
    include: {
      student: true,
      faculty: true,
      staff: true,
      parent: true,
      permissions: true
    }
  })

  if (!user) {
    return null
  }

  const { password, ...userWithoutPassword } = user
  return userWithoutPassword
}

export const updateUser = async (id: string, data: Partial<CreateUserData>) => {
  const user = await db.user.update({
    where: { id },
    data
  })

  const { password, ...userWithoutPassword } = user
  return userWithoutPassword
}

export const deleteUser = async (id: string) => {
  return db.user.update({
    where: { id },
    data: { isActive: false }
  })
}

export const changePassword = async (id: string, newPassword: string) => {
  const hashedPassword = await hashPassword(newPassword)
  
  return db.user.update({
    where: { id },
    data: { password: hashedPassword }
  })
}
