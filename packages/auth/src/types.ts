import { DefaultSession, DefaultUser } from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      role: string
      student?: any
      faculty?: any
      staff?: any
      parent?: any
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    role: string
    student?: any
    faculty?: any
    staff?: any
    parent?: any
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: string
    student?: any
    faculty?: any
    staff?: any
    parent?: any
  }
}
