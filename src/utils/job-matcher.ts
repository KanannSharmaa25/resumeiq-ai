export interface MatchResult {
  matchScore: number
  missingSkills: string[]
  matchedSkills: string[]
  keywordGaps: string[]
  recommendations: string[]
}

const COMMON_SKILLS = [
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Rust',
  'React', 'Vue', 'Angular', 'Next.js', 'Svelte', 'Node.js', 'Express', 'Django', 'Flask', 'FastAPI',
  'PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Elasticsearch', 'Firebase',
  'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD',
  'REST API', 'GraphQL', 'WebSocket', 'OAuth', 'JWT',
  'Machine Learning', 'NLP', 'Deep Learning', 'TensorFlow', 'PyTorch',
  'Data Analysis', 'Data Science', 'SQL', 'Git', 'Linux',
  'Agile', 'Scrum', 'JIRA', 'Leadership', 'Communication'
]

export function extractSkillsFromJD(jobDescription: string): string[] {
  const skills = new Set<string>()
  const text = jobDescription.toLowerCase()

  COMMON_SKILLS.forEach(skill => {
    if (text.includes(skill.toLowerCase())) {
      skills.add(skill)
    }
  })

  // Extract years of experience requirement
  const yearsMatch = jobDescription.match(/(\d+)\+?\s*years?\s+of\s+experience/gi)
  if (yearsMatch) {
    yearsMatch.forEach(match => {
      skills.add(match.trim())
    })
  }

  return Array.from(skills)
}

export function extractKeywordsFromJD(jobDescription: string): string[] {
  const keywords = new Set<string>()
  
  // Extract phrases in quotes
  const quotedMatches = jobDescription.match(/"([^"]+)"/g)
  if (quotedMatches) {
    quotedMatches.forEach(match => {
      keywords.add(match.replace(/"/g, '').trim())
    })
  }

  // Extract bullet points
  const bulletMatches = jobDescription.match(/[-•]\s+([^\n]+)/g)
  if (bulletMatches) {
    bulletMatches.forEach(match => {
      const cleaned = match.replace(/^[-•]\s+/, '').trim()
      if (cleaned.length > 10 && cleaned.length < 200) {
        keywords.add(cleaned)
      }
    })
  }

  // Extract common keywords
  const commonKeywordPatterns = /(?:must have|required|experience with|proficient|expertise|skills?:|knowledge of|familiar with|experience in)\s+([^.,\n]+)/gi
  let match
  while ((match = commonKeywordPatterns.exec(jobDescription)) !== null) {
    const skill = match[1].trim()
    if (skill.length > 3) {
      keywords.add(skill)
    }
  }

  return Array.from(keywords)
}

export function calculateSemanticSimilarity(resumeSkills: string[], jdSkills: string[]): MatchResult {
  const resumeSkillsLower = resumeSkills.map(s => s.toLowerCase())
  const jdSkillsLower = jdSkills.map(s => s.toLowerCase())

  // Find matched skills
  const matchedSkills = jdSkillsLower.filter(skill =>
    resumeSkillsLower.some(rSkill =>
      rSkill.includes(skill) || skill.includes(rSkill) || levenshteinDistance(rSkill, skill) < 3
    )
  )

  // Find missing skills
  const missingSkills = jdSkillsLower.filter(skill => !matchedSkills.includes(skill))

  // Calculate match score
  const matchScore = Math.round((matchedSkills.length / jdSkillsLower.length) * 100)

  // Extract keyword gaps
  const keywordGaps = missingSkills.slice(0, 5)

  // Generate recommendations
  const recommendations = generateRecommendations(missingSkills, resumeSkills.length)

  return {
    matchScore: Math.max(0, Math.min(100, matchScore)),
    missingSkills: missingSkills.slice(0, 10),
    matchedSkills: matchedSkills.slice(0, 10),
    keywordGaps,
    recommendations
  }
}

function levenshteinDistance(str1: string, str2: string): number {
  const track = Array(str2.length + 1)
    .fill(null)
    .map(() => Array(str1.length + 1).fill(null))

  for (let i = 0; i <= str1.length; i += 1) {
    track[0][i] = i
  }
  for (let j = 0; j <= str2.length; j += 1) {
    track[j][0] = j
  }

  for (let j = 1; j <= str2.length; j += 1) {
    for (let i = 1; i <= str1.length; i += 1) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1
      track[j][i] = Math.min(
        track[j][i - 1] + 1,
        track[j - 1][i] + 1,
        track[j - 1][i - 1] + indicator
      )
    }
  }

  return track[str2.length][str1.length]
}

function generateRecommendations(missingSkills: string[], resumeSkillCount: number): string[] {
  const recommendations: string[] = []

  if (missingSkills.length > 5) {
    recommendations.push('Consider learning the top missing technologies to improve compatibility')
  }

  if (missingSkills.some(s => s.includes('aws') || s.includes('cloud'))) {
    recommendations.push('Cloud platform experience would significantly improve your prospects')
  }

  if (missingSkills.some(s => s.includes('docker') || s.includes('kubernetes'))) {
    recommendations.push('DevOps and containerization skills are in high demand')
  }

  if (missingSkills.some(s => s.includes('machine learning') || s.includes('ai'))) {
    recommendations.push('AI/ML skills are highly sought after - consider building projects')
  }

  if (resumeSkillCount < 5) {
    recommendations.push('Expand your skills section - include tools, frameworks, and languages you know')
  }

  if (recommendations.length === 0) {
    recommendations.push('Your resume matches well with this role!')
  }

  return recommendations
}

export interface SkillGap {
  category: string
  skill: string
  importance: 'critical' | 'high' | 'medium' | 'nice-to-have'
  timelineToLearn: string
  resources: string[]
  actionItems: string[]
}

export interface SkillGapAnalysis {
  totalGaps: number
  criticalGaps: SkillGap[]
  highPriorityGaps: SkillGap[]
  mediumPriorityGaps: SkillGap[]
  learningPathSummary: string
}

export function generateSkillGapAnalysis(
  missingSkills: string[],
  jobTitle: string,
  resumeText: string
): SkillGapAnalysis {
  const skillCategoryMap: { [key: string]: { category: string; importance: 'critical' | 'high' | 'medium' | 'nice-to-have' } } = {
    // Programming languages (high priority)
    'python': { category: 'Programming Language', importance: 'high' },
    'javascript': { category: 'Programming Language', importance: 'high' },
    'typescript': { category: 'Programming Language', importance: 'high' },
    'java': { category: 'Programming Language', importance: 'high' },
    'c++': { category: 'Programming Language', importance: 'high' },
    'go': { category: 'Programming Language', importance: 'high' },
    'rust': { category: 'Programming Language', importance: 'high' },
    
    // Frontend frameworks (high priority for frontend roles)
    'react': { category: 'Frontend Framework', importance: 'critical' },
    'vue': { category: 'Frontend Framework', importance: 'high' },
    'angular': { category: 'Frontend Framework', importance: 'high' },
    'next.js': { category: 'Frontend Framework', importance: 'high' },
    
    // Backend & Databases (critical)
    'node.js': { category: 'Backend/Runtime', importance: 'critical' },
    'express': { category: 'Backend Framework', importance: 'high' },
    'postgresql': { category: 'Database', importance: 'critical' },
    'mongodb': { category: 'Database', importance: 'high' },
    'mysql': { category: 'Database', importance: 'high' },
    'sql': { category: 'Database', importance: 'critical' },
    
    // DevOps & Cloud (high priority)
    'aws': { category: 'Cloud Platform', importance: 'high' },
    'azure': { category: 'Cloud Platform', importance: 'high' },
    'docker': { category: 'DevOps', importance: 'high' },
    'kubernetes': { category: 'DevOps', importance: 'medium' },
    'ci/cd': { category: 'DevOps', importance: 'high' },
    'github actions': { category: 'DevOps', importance: 'medium' },
    
    // ML/AI (based on role)
    'machine learning': { category: 'AI/ML', importance: 'critical' },
    'tensorflow': { category: 'ML Framework', importance: 'high' },
    'pytorch': { category: 'ML Framework', importance: 'high' },
    'nlp': { category: 'AI/ML', importance: 'high' },
    
    // Tools & Soft skills
    'git': { category: 'Version Control', importance: 'critical' },
    'agile': { category: 'Methodology', importance: 'medium' },
    'leadership': { category: 'Soft Skill', importance: 'medium' },
    'communication': { category: 'Soft Skill', importance: 'medium' },
  }

  const learningResources: { [key: string]: string[] } = {
    'Programming Language': ['Codecademy', 'LeetCode', 'HackerRank', 'Udemy'],
    'Frontend Framework': ['Scrimba', 'Frontend Masters', 'Udemy', 'YouTube'],
    'Backend/Runtime': ['Node.js Official Docs', 'Udemy', 'Frontend Masters'],
    'Backend Framework': ['Official Documentation', 'Udemy', 'Pluralsight'],
    'Database': ['Mode Analytics SQL Tutorial', 'DataCamp', 'Udemy'],
    'Cloud Platform': ['Cloud Provider Certification', 'Pluralsight', 'A Cloud Guru'],
    'DevOps': ['Docker/Kubernetes Docs', 'Linux Academy', 'Udemy'],
    'AI/ML': ['Fast.ai', 'Coursera', 'Kaggle', 'Andrew Ng courses'],
    'ML Framework': ['Official PyTorch/TF Docs', 'Fast.ai', 'Coursera'],
    'Version Control': ['Git Documentation', 'GitHub Learning Lab', 'Atlassian Tutorials'],
    'Methodology': ['Scrum Master Courses', 'Agile Alliance', 'PMI'],
    'Soft Skill': ['LinkedIn Learning', 'Coursera', 'Udemy'],
  }

  const timelineEstimates: { [key: string]: string } = {
    'critical': '2-4 weeks',
    'high': '3-8 weeks',
    'medium': '4-12 weeks',
    'nice-to-have': '2-3 months',
  }

  const gaps: SkillGap[] = missingSkills.map(skill => {
    const skillLower = skill.toLowerCase()
    const categoryInfo = skillCategoryMap[skillLower] || {
      category: 'Technical Skill',
      importance: 'medium' as const
    }

    return {
      category: categoryInfo.category,
      skill,
      importance: categoryInfo.importance,
      timelineToLearn: timelineEstimates[categoryInfo.importance],
      resources: learningResources[categoryInfo.category] || ['Udemy', 'Coursera', 'Official Documentation'],
      actionItems: generateActionItems(skill, categoryInfo.category, jobTitle),
    }
  })

  const criticalGaps = gaps.filter(g => g.importance === 'critical').slice(0, 3)
  const highPriorityGaps = gaps.filter(g => g.importance === 'high').slice(0, 3)
  const mediumPriorityGaps = gaps.filter(g => g.importance === 'medium' || g.importance === 'nice-to-have').slice(0, 2)

  return {
    totalGaps: gaps.length,
    criticalGaps,
    highPriorityGaps,
    mediumPriorityGaps,
    learningPathSummary: generateLearningPathSummary(criticalGaps, highPriorityGaps),
  }
}

function generateActionItems(skill: string, category: string, jobTitle: string): string[] {
  const items: string[] = []

  // Programming languages
  if (category === 'Programming Language') {
    items.push(`Build 2-3 projects using ${skill}`)
    items.push(`Solve 20+ problems on LeetCode/HackerRank in ${skill}`)
    items.push(`Contribute to open-source projects using ${skill}`)
    items.push(`Create a portfolio project demonstrating ${skill} mastery`)
  }

  // Frameworks
  if (category.includes('Framework')) {
    items.push(`Complete official ${skill} tutorial`)
    items.push(`Build a full-stack application with ${skill}`)
    items.push(`Deploy a project built with ${skill}`)
    items.push(`Study best practices and design patterns for ${skill}`)
  }

  // Cloud/DevOps
  if (category === 'Cloud Platform' || category === 'DevOps') {
    items.push(`Pursue ${skill} certification`)
    items.push(`Set up and deploy an application on ${skill}`)
    items.push(`Practice infrastructure-as-code with ${skill}`)
    items.push(`Build a real project using ${skill} services`)
  }

  // AI/ML
  if (category.includes('ML') || category.includes('AI')) {
    items.push(`Complete a course on Coursera or Fast.ai`)
    items.push(`Build 2-3 projects demonstrating ${skill}`)
    items.push(`Participate in Kaggle competitions`)
    items.push(`Write blog posts explaining ${skill} concepts`)
  }

  // Default
  if (items.length === 0) {
    items.push(`Learn ${skill} through online courses`)
    items.push(`Build a project incorporating ${skill}`)
    items.push(`Practice and document your learning`)
    items.push(`Demonstrate proficiency in interviews`)
  }

  return items
}

function generateLearningPathSummary(criticalGaps: SkillGap[], highPriorityGaps: SkillGap[]): string {
  const criticalSkills = criticalGaps.map(g => g.skill).join(', ')
  const highSkills = highPriorityGaps.map(g => g.skill).join(', ')

  let summary = ''

  if (criticalGaps.length > 0) {
    summary += `🔴 CRITICAL (Start immediately): ${criticalSkills}\n`
    summary += `Focus on these for 2-4 weeks to significantly improve job fit.\n\n`
  }

  if (highPriorityGaps.length > 0) {
    summary += `🟡 HIGH PRIORITY: ${highSkills}\n`
    summary += `Learn these over 4-8 weeks to strengthen your candidacy.\n\n`
  }

  if (criticalGaps.length === 0 && highPriorityGaps.length === 0) {
    summary = `✅ Great match! Your skills align well with this role. Consider learning complementary skills to stay competitive.`
  }

  return summary
}
