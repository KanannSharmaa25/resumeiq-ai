import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ResumeIQ AI - AI-Powered Resume Optimization',
  description: 'Optimize your resume for ATS, improve recruiter visibility, and generate tailored resumes using advanced AI and NLP.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
