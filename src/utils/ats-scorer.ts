interface ATSScore {
  score: number
  strengths: string[]
  weaknesses: string[]
  suggestions: string[]
}

const ACTION_VERBS = [
  'achieved', 'accelerated', 'accomplished', 'addressed', 'administered',
  'advanced', 'advocated', 'analyzed', 'applied', 'appointed', 'approved',
  'architected', 'arranged', 'assembled', 'assessed', 'assigned', 'assisted',
  'assumed', 'assured', 'augmented', 'automated', 'awarded', 'balanced',
  'built', 'campaigned', 'captured', 'caused', 'championed', 'changed',
  'checked', 'clarified', 'classified', 'coached', 'collaborated', 'collected',
  'commanded', 'commented', 'commissioned', 'committed', 'communicated', 'compared',
  'compiled', 'completed', 'composed', 'computed', 'conceptualized', 'concluded',
  'conducted', 'confirmed', 'consolidated', 'constructed', 'consulted', 'contributed',
  'controlled', 'converted', 'coordinated', 'corrected', 'corresponded', 'created',
  'critiqued', 'cultivated', 'customized', 'decreased', 'decided', 'defined',
  'delegated', 'delivered', 'demonstrated', 'deployed', 'derived', 'described',
  'designed', 'detected', 'determined', 'developed', 'devised', 'diagnosed',
  'dialed', 'differentiated', 'directed', 'discovered', 'discussed', 'dispatched',
  'displayed', 'dissolved', 'distinguished', 'distributed', 'documented', 'drafted',
  'drove', 'earned', 'edited', 'educated', 'effected', 'eliminated', 'emphasized',
  'employed', 'enabled', 'enacted', 'encouraged', 'endeavored', 'engineered',
  'enhanced', 'ensured', 'entertained', 'entitled', 'equipped', 'erected',
  'established', 'estimated', 'evaluated', 'examined', 'exceeded', 'executed',
  'exercised', 'exhibited', 'expanded', 'expedited', 'experimented', 'explained',
  'explored', 'expressed', 'extended', 'extracted', 'fabricated', 'facilitated',
  'failed', 'fashioned', 'finalized', 'financed', 'focused', 'forecasted',
  'formalized', 'formatted', 'formed', 'formulated', 'fostered', 'found',
  'founded', 'framed', 'freed', 'fulfilled', 'furnished', 'furthered'
]

const TECHNICAL_KEYWORDS = [
  'python', 'javascript', 'typescript', 'java', 'c++', 'c#', 'php', 'ruby',
  'react', 'vue', 'angular', 'nextjs', 'nodejs', 'express', 'django', 'flask',
  'postgresql', 'mongodb', 'mysql', 'firebase', 'redis', 'elasticsearch',
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'git', 'github',
  'rest', 'graphql', 'api', 'oauth', 'jwt', 'html', 'css', 'sql',
  'agile', 'scrum', 'jira', 'confluence', 'linux', 'bash', 'shell',
  'machine learning', 'nlp', 'tensorflow', 'pytorch', 'scikit-learn',
  'data analysis', 'pandas', 'numpy', 'matplotlib', 'plotly'
]

export function calculateATSScore(resumeText: string): ATSScore {
  const text = resumeText.toLowerCase()
  const lines = resumeText.split('\n')
  
  let score = 0
  const strengths: string[] = []
  const weaknesses: string[] = []
  const suggestions: string[] = []

  // Check for action verbs (max 15 points)
  let actionVerbCount = 0
  ACTION_VERBS.forEach(verb => {
    const regex = new RegExp(`\\b${verb}\\b`, 'gi')
    const matches = text.match(regex)
    if (matches) {
      actionVerbCount += matches.length
    }
  })

  if (actionVerbCount > 10) {
    score += 15
    strengths.push(`Strong use of action verbs with ${actionVerbCount} action-oriented phrases.`)
  } else if (actionVerbCount > 5) {
    score += 10
    suggestions.push(`Use more action verbs to strengthen achievements; found ${actionVerbCount} so far.`)
  } else {
    weaknesses.push('Resume needs stronger action language to highlight impact and ownership.')
    suggestions.push('Replace passive descriptions with verbs like Achieved, Led, Delivered, and Built.')
  }

  // Check for technical keywords (max 15 points)
  const matchedKeywords = TECHNICAL_KEYWORDS.filter(keyword => text.includes(keyword))
  const techKeywordCount = matchedKeywords.length
  
  if (techKeywordCount > 15) {
    score += 15
    strengths.push(`Excellent technical keyword coverage, including ${matchedKeywords.slice(0, 6).join(', ')}.`)
  } else if (techKeywordCount > 8) {
    score += 10
    suggestions.push(`Add a few more relevant technical keywords. Currently detected: ${matchedKeywords.slice(0, 6).join(', ')}.`)
  } else if (techKeywordCount > 3) {
    score += 5
    weaknesses.push(`Limited technical keyword variety with only ${techKeywordCount} detected.`)
  } else {
    weaknesses.push('Very few technical keywords detected; add tools, languages, and platforms relevant to your role.')
  }

  // Check for quantifiable achievements (max 15 points)
  const quantifiableMatches = text.match(/(\d+%|\$\d+|x\d+|\d+\s*(years|months|days|projects|users|customers|employees))/gi)
  const quantifiableCount = quantifiableMatches ? quantifiableMatches.length : 0
  
  if (quantifiableCount > 8) {
    score += 15
    strengths.push(`Strong use of ${quantifiableCount} quantifiable achievements and metrics.`)
  } else if (quantifiableCount > 4) {
    score += 10
    suggestions.push(`Add ${6 - quantifiableCount} more quantifiable metrics to show impact clearly.`)
  } else {
    weaknesses.push('Missing quantifiable achievements; add numbers, percentages, and measurable outcomes.')
    suggestions.push('Include specifics such as revenue growth, efficiency gains, or team size managed.')
  }

  // Check for section organization (max 15 points)
  const hasSummary = /summary|objective|overview|profile/i.test(text)
  const hasExperience = /experience|employment|work history/i.test(text)
  const hasEducation = /education|degree|certification/i.test(text)
  const hasSkills = /skills|technical|competencies/i.test(text)

  const sectionCount = [hasSummary, hasExperience, hasEducation, hasSkills].filter(Boolean).length
  
  if (sectionCount === 4) {
    score += 15
    strengths.push('Well-structured resume with all key sections present.')
  } else if (sectionCount === 3) {
    score += 10
    suggestions.push(`Resume is missing one key section: ${!hasSkills ? 'Skills' : !hasEducation ? 'Education' : !hasExperience ? 'Experience' : 'Summary'}.`)
  } else {
    weaknesses.push('Resume structure is incomplete and should include core sections like Skills, Experience, Education, and Summary.')
  }

  // Check for formatting issues (max 15 points)
  const avgLineLength = text.split('\n').reduce((sum, line) => sum + line.length, 0) / lines.length
  const hasGoodFormatting = avgLineLength < 100 && lines.length > 10
  
  if (hasGoodFormatting) {
    score += 15
    strengths.push('Good formatting and clear readability with concise line lengths.')
  } else {
    score += 8
    suggestions.push('Improve formatting by shortening line lengths and separating sections with whitespace.')
  }

  // Check for length (max 10 points)
  const wordCount = text.split(/\s+/).filter(Boolean).length
  if (wordCount >= 200 && wordCount <= 600) {
    score += 10
    strengths.push(`Appropriate resume length at ${wordCount} words.`)
  } else if (wordCount < 200) {
    weaknesses.push(`Resume is short at ${wordCount} words; add more details to support your experience.`)
    suggestions.push('Expand your experience descriptions and include more specific achievements.')
  } else {
    weaknesses.push(`Resume is long at ${wordCount} words; consider trimming outdated or less relevant content.`)
    suggestions.push('Condense older roles and keep the most relevant experience front and center.')
  }

  // Normalize score to 0-100
  score = Math.min(100, Math.max(0, score))

  return {
    score: Math.round(score),
    strengths,
    weaknesses,
    suggestions
  }
}

export function extractKeywords(text: string): string[] {
  const keywords = new Set<string>()
  
  TECHNICAL_KEYWORDS.forEach(keyword => {
    if (text.toLowerCase().includes(keyword)) {
      keywords.add(keyword)
    }
  })

  // Extract years of experience mentions
  const yearsMatch = text.match(/(\d+)\+?\s*years?\s+of\s+experience/gi)
  if (yearsMatch) {
    yearsMatch.forEach(match => {
      keywords.add(match.trim())
    })
  }

  return Array.from(keywords)
}
