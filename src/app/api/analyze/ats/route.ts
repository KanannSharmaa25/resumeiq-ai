import { NextRequest, NextResponse } from 'next/server'
import { calculateATSScore } from '@/utils/ats-scorer'
import { generateAIATSFeedback, generateRecruiterFeedback } from '@/utils/ai-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeText } = body

    if (!resumeText) {
      return NextResponse.json({ error: 'Resume text is required' }, { status: 400 })
    }

    // Get basic ATS score
    const basicATSScore = calculateATSScore(resumeText)
    
    // Get AI-powered feedback (overrides basic feedback)
    let atsFeedback: any = basicATSScore
    let recruiterFeedback = ''
    
    try {
      // Try to get AI-powered feedback
      atsFeedback = await generateAIATSFeedback(resumeText, basicATSScore.score)
      atsFeedback.score = basicATSScore.score // Keep the numeric score from basic calculation
    } catch (aiError) {
      console.warn('AI ATS feedback failed, using basic feedback:', aiError)
      // Fall back to basic ATS score if AI fails
      atsFeedback = basicATSScore
    }

    try {
      // Get recruiter feedback
      recruiterFeedback = await generateRecruiterFeedback(resumeText, basicATSScore.score)
    } catch (recruiterError) {
      console.warn('Recruiter feedback generation failed:', recruiterError)
    }

    return NextResponse.json({
      success: true,
      ...atsFeedback,
      recruiterFeedback
    })
  } catch (error) {
    console.error('ATS scoring error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to score resume' },
      { status: 500 }
    )
  }
}
