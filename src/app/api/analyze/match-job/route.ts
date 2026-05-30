import { NextRequest, NextResponse } from 'next/server'
import { extractSkillsFromJD, calculateSemanticSimilarity, extractKeywordsFromJD, generateSkillGapAnalysis } from '@/utils/job-matcher'
import { extractKeywords } from '@/utils/ats-scorer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeText, jobDescription, jobTitle } = body

    if (!resumeText || !jobDescription) {
      return NextResponse.json({ success: false, error: 'Resume and job description are required' }, { status: 400 })
    }

    const resumeSkills = extractKeywords(resumeText)
    const jdSkills = extractSkillsFromJD(jobDescription)
    const jdKeywords = extractKeywordsFromJD(jobDescription)

    const matchResult = calculateSemanticSimilarity(resumeSkills, jdSkills)
    
    // Generate skill gap analysis
    const skillGapAnalysis = generateSkillGapAnalysis(matchResult.missingSkills, jobTitle || 'Unknown Position', resumeText)

    return NextResponse.json({
      success: true,
      ...matchResult,
      jobKeywords: jdKeywords.slice(0, 10),
      resumeSkills: resumeSkills.slice(0, 10),
      skillGapAnalysis
    })
  } catch (error) {
    console.error('Job matching error:', error)
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Failed to match job description' },
      { status: 500 }
    )
  }
}
