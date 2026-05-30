import { NextRequest, NextResponse } from 'next/server'
import { generateTailoredResume } from '@/utils/ai-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeText, jobDescription, jobTitle } = body

    if (!resumeText || !jobDescription || !jobTitle) {
      return NextResponse.json(
        { error: 'Resume text, job description, and job title are required' },
        { status: 400 }
      )
    }

    const result = await generateTailoredResume(resumeText, jobDescription, jobTitle)

    return NextResponse.json({
      success: true,
      ...result
    })
  } catch (error) {
    console.error('Resume tailoring error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate tailored resume' },
      { status: 500 }
    )
  }
}
