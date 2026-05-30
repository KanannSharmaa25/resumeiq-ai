import { NextRequest, NextResponse } from 'next/server'

const SECTIONS = ['Skills', 'Projects', 'Experience', 'Education', 'Certifications']
const COMMON_KEYWORDS = [
  'python', 'javascript', 'typescript', 'react', 'next.js', 'node', 'express', 'aws', 'docker',
  'kubernetes', 'sql', 'postgresql', 'mongodb', 'git', 'ci/cd', 'graphql', 'api', 'machine learning',
  'leadership', 'communication', 'team', 'project', 'design', 'deployment', 'performance'
]
const ACTION_VERBS = [
  'achieved', 'led', 'delivered', 'created', 'built', 'designed', 'implemented', 'optimized',
  'improved', 'launched', 'managed', 'developed', 'orchestrated', 'automated', 'scaled'
]

function parseSections(text: string) {
  const lines = text.split(/\r?\n/)
  const sections: Record<string, string[]> = {
    Skills: [],
    Projects: [],
    Experience: [],
    Education: [],
    Certifications: []
  }
  let currentSection: string | null = null

  lines.forEach((line) => {
    const normalized = line.trim()
    if (!normalized) return

    const heading = SECTIONS.find((section) => normalized.toLowerCase().startsWith(section.toLowerCase()))
    if (heading) {
      currentSection = heading
      return
    }

    if (currentSection) {
      sections[currentSection].push(normalized)
    }
  })

  return Object.fromEntries(
    Object.entries(sections).map(([section, content]) => [section, content.join('\n')])
  )
}

function countKeywords(text: string, keywords: string[]) {
  const lower = text.toLowerCase()
  return keywords.reduce((count, keyword) => count + (lower.includes(keyword.toLowerCase()) ? 1 : 0), 0)
}

function countActionVerbs(text: string) {
  return ACTION_VERBS.reduce((count, verb) => {
    const regex = new RegExp(`\\b${verb}\\b`, 'gi')
    const matches = text.match(regex)
    return count + (matches ? matches.length : 0)
  }, 0)
}

function countMetrics(text: string) {
  const matches = text.match(/(\d+%|\$\d+|\d+\s*(years|months|days|users|customers|projects|clients))/gi)
  return matches ? matches.length : 0
}

function calculateSectionScore(text: string, keywords: string[]) {
  if (!text.trim()) return 20
  const lengthScore = Math.min(30, Math.round(Math.log10(text.length + 10) * 10))
  const keywordScore = Math.min(30, keywords.length * 4)
  const bulletScore = Math.min(30, (text.split(/[-•*]/).length - 1) * 5)
  return Math.min(100, lengthScore + keywordScore + bulletScore + 10)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeText, jobDescription = '' } = body

    if (!resumeText) {
      return NextResponse.json({ error: 'Resume text is required' }, { status: 400 })
    }

    const sections = parseSections(resumeText)
    const keywordSet = Array.from(new Set([...COMMON_KEYWORDS, ...(jobDescription ? jobDescription.toLowerCase().match(/\b[a-z0-9+#\.\-]{2,}\b/g) || [] : [])]))

    const sectionScores: Record<string, number> = {}
    let rawTotal = 0

    SECTIONS.forEach((section) => {
      const content = sections[section] || ''
      const matchedKeywords = keywordSet.filter((keyword) =>
        content.toLowerCase().includes(keyword.toLowerCase())
      )
      const score = calculateSectionScore(content, matchedKeywords)
      sectionScores[section] = score
      rawTotal += score
    })

    const keywordHits = countKeywords(resumeText, keywordSet)
    const requiredKeywordMatches = jobDescription ? countKeywords(jobDescription, keywordSet) : 0
    const missingKeywords = jobDescription
      ? keywordSet.filter((keyword) => keyword && !resumeText.toLowerCase().includes(keyword.toLowerCase())).slice(0, 8)
      : []

    const actionVerbCount = countActionVerbs(resumeText)
    const metricCount = countMetrics(resumeText)
    const avgLineLength = resumeText
      .split(/\r?\n/)
      .reduce((acc: number, line: string) => acc + line.length, 0) / Math.max(1, resumeText.split(/\r?\n/).length)
    const bulletPoints = Math.max(0, resumeText.split(/[-•*]/).length - 1)
    const bulletRatio = Math.min(1, bulletPoints / Math.max(1, resumeText.split(/\r?\n/).length))

    const attentionPattern = [
      { section: 'Experience', score: 95, note: 'Recruiters tend to scan your most recent work first.' },
      { section: 'Skills', score: 82, note: 'Skills are a high-value section for ATS and recruiters.' },
      { section: 'Projects', score: 72, note: 'Strong project descriptions improve credibility.' },
      { section: 'Education', score: 58, note: 'Education is important for early-career candidates.' },
      { section: 'Certifications', score: 50, note: 'Certifications can boost recruiter confidence when relevant.' }
    ]

    const issues = [] as any[]
    if (actionVerbCount < 5) {
      issues.push({ title: 'Weak action verbs', description: 'The resume has few strong action verbs. Add verbs like Achieved, Built, Led, Delivered.' })
    }
    if (metricCount < 3) {
      issues.push({ title: 'Missing measurable achievements', description: 'There are not enough metrics or outcomes. Add numbers to make impact visible.' })
    }
    if (avgLineLength > 100) {
      issues.push({ title: 'Long line lengths', description: 'Many lines exceed 100 characters, which reduces readability for ATS and recruiters.' })
    }
    if (bulletRatio < 0.2) {
      issues.push({ title: 'Low bullet usage', description: 'Using more bullet points in experience sections improves scanability.' })
    }
    if (missingKeywords.length > 0) {
      issues.push({ title: 'Keyword gaps', description: `The resume is missing important keywords such as ${missingKeywords.slice(0, 4).join(', ')}.` })
    }
    if (issues.length === 0) {
      issues.push({ title: 'Strong resume structure', description: 'Your resume is well-formatted and ready to capture recruiter attention.' })
    }

    const summary = `This heatmap evaluates how a recruiter and ATS would scan your resume. Sections such as Experience and Skills are scored separately, and the analysis highlights weak action verbs, measurable achievements, formatting issues, and keyword gaps. Use the visual section scores to focus improvements on the areas with the lowest strength.`

    const overallScore = Math.round(rawTotal / SECTIONS.length)

    return NextResponse.json({
      success: true,
      report: {
        overallScore,
        sectionScores,
        attentionPattern,
        keywordDensity: {
          found: keywordHits,
          required: requiredKeywordMatches,
          missingKeywords
        },
        issues,
        summary
      }
    })
  } catch (error) {
    console.error('Heatmap analysis error:', error)
    return NextResponse.json({ error: 'Failed to generate resume heatmap' }, { status: 500 })
  }
}
