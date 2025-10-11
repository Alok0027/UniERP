import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@college-erp/auth'

export default async function HomePage() {
  const session = await getServerSession(authOptions)
  
  if (session?.user?.role === 'FACULTY') {
    redirect('/dashboard')
  } else {
    redirect('/auth/signin')
  }
}
