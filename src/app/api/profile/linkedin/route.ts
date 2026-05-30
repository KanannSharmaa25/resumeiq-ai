import { NextRequest, NextResponse } from 'next/server'
import { optimizeLinkedInProfile } from '@/utils/ai-service'

function parseLinkedInUrl(url: string) {
  const match = url.match(/linkedin\.com\/(in|pub)\/([a-zA-Z0-9-_%]+)/i)
  return match ? match[2] : null
}

function calculateLinkedInScores(text: string) {
  const lower = text.toLowerCase()
  const hasHeadline = /headline|title/i.test(text)
  const hasAbout = /about|summary|profile/i.test(text)
  const hasExperience = /experience|worked|responsible|managed|led/i.test(text)
  const hasSkills = /skills|expertise|tools|technologies/i.test(text)
  const hasCertifications = /certification|certificate|aws|google|cisco|pmp/i.test(text)

  const keywordCount = (lower.match(/\b(software|engineer|developer|manager|react|python|aws|sql|cloud|product)\b/g) || []).length

  const visibilityScore = Math.min(100, 20 + (hasHeadline ? 15 : 0) + (hasAbout ? 15 : 0) + (hasExperience ? 20 : 0) + (hasSkills ? 15 : 0) + (hasCertifications ? 10 : 0) + keywordCount * 2)
  const profileStrength = Math.min(100, 20 + (hasAbout ? 20 : 0) + (hasExperience ? 20 : 0) + (hasSkills ? 15 : 0) + (hasCertifications ? 10 : 0) + Math.min(20, keywordCount * 2))

  const sectionInsights = [] as string[]
  if (!hasHeadline) sectionInsights.push('Headline appears weak or missing; use a keyword-rich professional title.')
  if (!hasAbout) sectionInsights.push('About section should be expanded with a clear summary of your impact.')
  if (!hasSkills) sectionInsights.push('Add a strong skills section with relevant tools and frameworks.')
  if (!hasExperience) sectionInsights.push('Include more detail in experience descriptions with measurable results.')
  if (!hasCertifications) sectionInsights.push('List certifications and training to boost recruiter confidence.')

  return { visibilityScore, profileStrength, sectionInsights }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { profileUrl, profileText = '' } = body

    if (!profileUrl) {
      return NextResponse.json({ error: 'LinkedIn profile URL is required' }, { status: 400 })
    }

    const profileId = parseLinkedInUrl(profileUrl)
    if (!profileId) {
      return NextResponse.json({ error: 'Invalid LinkedIn profile URL' }, { status: 400 })
    }

    const text = profileText.trim()
    const base = calculateLinkedInScores(text)
    let optimizedHeadline = 'Professional [Target Role] focused on impact and recruiter visibility.'
    let optimizedSummary = 'A results-driven professional with a strong track record in technical delivery, collaboration, and outcomes.'
    let recommendations = base.sectionInsights.slice()

    if (text) {
      try {
        const aiResult = await optimizeLinkedInProfile(text, 'Technology')
        optimizedHeadline = aiResult.optimizedHeadline
        optimizedSummary = aiResult.optimizedSummary
        recommendations = aiResult.recruiterRecommendations
      } catch (error) {
        console.warn('LinkedIn AI optimization failed, using heuristic fallback.', error)
      }
    } else {
      recommendations.push('Paste your LinkedIn About section or headline text for deeper optimization.')
    }

    return NextResponse.json({
      success: true,
      report: {
        profileUrl,
        visibilityScore: base.visibilityScore,
        profileStrength: base.profileStrength,
        optimizedHeadline,
        optimizedSummary,
        recommendations,
        sectionInsights: base.sectionInsights
      }
    })
  } catch (error) {
    console.error('LinkedIn optimization error:', error)
    return NextResponse.json({ error: 'Failed to optimize LinkedIn profile' }, { status: 500 })
  }
}
