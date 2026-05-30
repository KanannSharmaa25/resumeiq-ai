import { redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs'
import { MainLayout } from '@/components/layout/main-layout'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  try {
    const { userId } = auth()
    
    if (!userId) {
      redirect('/sign-in')
    }
  } catch (error) {
    // If Clerk is not configured, allow access anyway for development
    console.log('Clerk not fully configured, allowing dashboard access for development')
  }

  return <MainLayout>{children}</MainLayout>
}
