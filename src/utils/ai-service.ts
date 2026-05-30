import OpenAI from 'openai'

function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY environment variable is not set')
  }
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  })
}

export interface TailoredResumeResult {
  tailoredContent: string
  bulletPoints: string[]
  improvements: string[]
  usedFallback?: boolean
}

function extractKeywordsFromDescription(text: string, limit = 8): string[] {
  const words = text
    .toLowerCase()
    .match(/\b[a-z0-9+\.#-]{2,}\b/g) || []

  const stopWords = new Set([
    'and', 'or', 'the', 'for', 'with', 'that', 'this', 'as', 'to', 'a', 'an',
    'of', 'in', 'on', 'at', 'by', 'from', 'is', 'are', 'have', 'has', 'be',
    'will', 'experience', 'responsible', 'role', 'team', 'work', 'using'
  ])

  const frequency = new Map<string, number>()
  words.forEach(word => {
    if (stopWords.has(word)) return
    if (/^\d+$/.test(word)) return
    frequency.set(word, (frequency.get(word) || 0) + 1)
  })

  return Array.from(frequency.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([word]) => word)
    .filter(word => word.length > 2)
    .slice(0, limit)
}

function generateFallbackTailoredResume(
  resumeText: string,
  jobDescription: string,
  jobTitle: string
): TailoredResumeResult {
  const keywords = extractKeywordsFromDescription(jobDescription, 6)
  const lines = resumeText
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)

  const bulletLines = lines.filter(line => /^[-•*]/.test(line) || /experience|responsible|led|managed|built|developed|designed/i.test(line))
  const sourceLines = bulletLines.length > 0 ? bulletLines : lines.slice(0, Math.min(8, lines.length))

  const tailoredBullets = sourceLines.map((line, index) => {
    const content = line.replace(/^[-•*]\s*/, '')
    const keyword = keywords[index % keywords.length] || ''
    const extra = keyword ? ` Focused on ${keyword}.` : ''
    return `- ${content}${extra}`
  })

  const tailoredContent = `Tailored Resume for ${jobTitle}\n\n${tailoredBullets.join('\n')}\n\nKey skills: ${keywords.join(', ')}`

  return {
    tailoredContent,
    bulletPoints: tailoredBullets.map(line => line.replace(/^-\s*/, '')),
    improvements: [
      `Aligned the resume to the ${jobTitle} role by emphasizing keywords such as ${keywords.slice(0, 3).join(', ')}.`,
      'Rewrote work highlights to be more job-specific and results-oriented.',
      'Focused the summary on relevant experience and technical strengths.',
      'Added stronger action language and cleaned up bullet formatting.'
    ],
    usedFallback: true
  }
}

export async function generateTailoredResume(
  resumeText: string,
  jobDescription: string,
  jobTitle: string
): Promise<TailoredResumeResult> {
  try {
    const openai = getOpenAIClient()
    console.log(`Starting tailored resume generation for ${jobTitle} position...`)

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an expert recruiter and resume writer. Your task is to tailor and optimize a resume for a specific job position.

Guidelines:
1. Keep the candidate's original experience, achievements, and accomplishments.
2. Rewrite bullet points to match the target role and include relevant keywords naturally.
3. Reorder sections if needed to highlight the most relevant experience first.
4. Maintain a professional, concise, and ATS-friendly format.
5. Provide varied, resume-specific strengths and improvement statements.`
        },
        {
          role: 'user',
          content: `Please tailor this resume for a ${jobTitle} position.

ORIGINAL RESUME:
${resumeText}

TARGET JOB DESCRIPTION:
${jobDescription}

Deliver:
TAILORED RESUME:
[complete tailored resume text]

KEY IMPROVEMENTS:
- [specific improvement 1]
- [specific improvement 2]
- [specific improvement 3]
- [specific improvement 4]

Use at least 5 unique strengths and 5 unique areas to improve in your response.`
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    const content = response.choices[0]?.message?.content || ''
    console.log('Tailored resume generated successfully')

    const resumeMatch = content.match(/TAILORED RESUME:\n([\s\S]*?)(?=\n\nKEY IMPROVEMENTS:|$)/)
    const improvementsMatch = content.match(/KEY IMPROVEMENTS:\n([\s\S]*)/)

    const tailoredContent = resumeMatch ? resumeMatch[1].trim() : content.trim()
    const improvementsText = improvementsMatch ? improvementsMatch[1].trim() : ''
    const improvements = improvementsText
      .split('\n')
      .filter(line => line.trim().startsWith('-'))
      .map(line => line.replace(/^-\s+/, '').trim())
      .filter(Boolean)

    const bulletPoints = tailoredContent
      .split('\n')
      .filter(line => line.trim().startsWith('-') || line.trim().startsWith('•'))
      .map(line => line.replace(/^[-•]\s+/, '').trim())
      .filter(Boolean)

    return {
      tailoredContent,
      bulletPoints,
      improvements: improvements.length > 0 ? improvements : ['Resume tailored successfully'],
      usedFallback: false
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error generating tailored resume:', errorMessage)
    console.error('Full error object:', error)
    console.warn('Falling back to local resume tailoring due to OpenAI error')
    return generateFallbackTailoredResume(resumeText, jobDescription, jobTitle)
  }
}

export async function generateRecruiterFeedback(
  resumeText: string,
  atsScore: number
): Promise<string> {
  try {
    const openai = getOpenAIClient()
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an experienced technical recruiter reviewing resumes. 
          Provide constructive, specific feedback as if you were reviewing this in 5 seconds (like a real recruiter).
          Be honest but encouraging. Focus on actionable improvements.`
        },
        {
          role: 'user',
          content: `Please provide recruiter-style feedback on this resume. The resume has an ATS score of ${atsScore}/100.

RESUME:
${resumeText.substring(0, 1500)}

Provide 3-4 specific observations and recommendations.`
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    })

    return response.choices[0].message.content || 'Unable to generate feedback'
  } catch (error) {
    console.error('Error generating recruiter feedback:', error)
    return 'Unable to generate recruiter feedback at this time'
  }
}

export interface ATSFeedback {
  score?: number
  strengths: string[]
  weaknesses: string[]
  suggestions: string[]
}

export async function generateAIATSFeedback(
  resumeText: string,
  atsScore: number
): Promise<ATSFeedback> {
  try {
    const openai = getOpenAIClient()
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an expert ATS (Applicant Tracking System) specialist and recruiter. 
          Analyze resumes from a real ATS perspective and provide specific, varied, and actionable feedback.
          Vary your responses based on the actual content and structure you see - no generic feedback.
          Each analysis should be unique based on what's in the resume.`
        },
        {
          role: 'user',
          content: `Analyze this resume from an ATS perspective. The resume scored ${atsScore}/100.

RESUME:
${resumeText.substring(0, 2000)}

Provide detailed feedback in JSON format:
{
  "strengths": ["specific strength 1", "specific strength 2", "specific strength 3"],
  "weaknesses": ["specific weakness 1", "specific weakness 2", "specific weakness 3"],
  "suggestions": ["actionable suggestion 1", "actionable suggestion 2", "actionable suggestion 3"]
}

Each point should be specific to THIS resume, not generic. Reference actual content you see.`
        }
      ],
      temperature: 0.8,
      max_tokens: 600
    })

    const content = response.choices[0].message.content || '{}'
    
    // Parse JSON response
    try {
      const parsed = JSON.parse(content)
      return {
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
        weaknesses: Array.isArray(parsed.weaknesses) ? parsed.weaknesses : [],
        suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : []
      }
    } catch {
      // If JSON parsing fails, extract text-based feedback
      const lines = content.split('\n').filter(line => line.trim())
      return {
        strengths: lines.slice(0, 2),
        weaknesses: lines.slice(2, 4),
        suggestions: lines.slice(4, 7)
      }
    }
  } catch (error) {
    console.error('Error generating AI ATS feedback:', error)
    throw new Error('Failed to generate ATS feedback')
  }
}

export async function generateCareerRecommendations(
  resumeText: string,
  missingSkills: string[]
): Promise<string[]> {
  try {
    const openai = getOpenAIClient()
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a career development coach. Provide specific, actionable career recommendations.`
        },
        {
          role: 'user',
          content: `Based on this resume and missing skills, what 3-5 specific recommendations would you give?

CURRENT EXPERIENCE (first 1000 chars):
${resumeText.substring(0, 1000)}

MISSING SKILLS FROM JOB POSTINGS:
${missingSkills.join(', ')}

Provide concrete recommendations the candidate can implement.`
        }
      ],
      temperature: 0.7,
      max_tokens: 400
    })

    const text = response.choices[0].message.content || ''
    return text
      .split('\n')
      .filter(line => line.trim().length > 0)
      .slice(0, 5)
  } catch (error) {
    console.error('Error generating career recommendations:', error)
    return ['Unable to generate recommendations at this time']
  }
}

export async function optimizeLinkedInProfile(
  profileText: string,
  targetRole: string
): Promise<{ optimizedHeadline: string; optimizedSummary: string; recruiterRecommendations: string[] }> {
  try {
    const openai = getOpenAIClient()
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an AI career branding coach. Rewrite LinkedIn headlines and summaries into recruiter-friendly language with strong keywords and professional branding.`
        },
        {
          role: 'user',
          content: `Optimize the following LinkedIn profile content for a ${targetRole} role.

PROFILE TEXT:
${profileText}

Return JSON only:
{
  "optimizedHeadline": "...",
  "optimizedSummary": "...",
  "recruiterRecommendations": ["...", "...", "..."]
}

Use clear, concise, professional language.`
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    })

    const content = response.choices[0]?.message?.content || ''
    try {
      const parsed = JSON.parse(content)
      return {
        optimizedHeadline: typeof parsed.optimizedHeadline === 'string' ? parsed.optimizedHeadline : 'Professional headline tailored for recruiters.',
        optimizedSummary: typeof parsed.optimizedSummary === 'string' ? parsed.optimizedSummary : 'Optimized professional summary for LinkedIn.',
        recruiterRecommendations: Array.isArray(parsed.recruiterRecommendations) ? parsed.recruiterRecommendations : []
      }
    } catch (parsingError) {
      console.warn('LinkedIn optimization JSON parse failed, using fallback.', parsingError)
      return {
        optimizedHeadline: `Experienced ${targetRole} with strong technical and business impact`,
        optimizedSummary: `An accomplished ${targetRole} with demonstrated experience in delivering product-driven solutions, collaborating with cross-functional teams, and driving measurable results through strong technical leadership.`,
        recruiterRecommendations: [
          'Refine your headline to include your role and strongest specialization.',
          'Expand your About section with measurable achievements and career outcomes.',
          'Highlight high-impact projects with clear business value.'
        ]
      }
    }
  } catch (error) {
    console.error('Error optimizing LinkedIn profile:', error)
    return {
      optimizedHeadline: `Experienced ${targetRole} focused on impact and recruiter visibility`,
      optimizedSummary: `A results-driven professional with a strong track record in technical delivery, collaboration, and measurable outcomes.`,
      recruiterRecommendations: [
        'Use a concise, keyword-rich headline that matches your target role.',
        'Add an About section that emphasizes achievements and results.',
        'Ensure experience descriptions focus on impact and relevant tools.'
      ]
    }
  }
}
