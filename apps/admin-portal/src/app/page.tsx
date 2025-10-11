import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'

export default async function HomePage() {
  const session = await getServerSession(authOptions)
  
  if (session?.user?.role && ['ADMIN', 'SUPER_ADMIN', 'PRINCIPAL'].includes(session.user.role)) {
    redirect('/dashboard')
  } else {
    redirect('/auth/signin')
  }
}
