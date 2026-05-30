import pdfParse from 'pdf-parse'
import mammoth from 'mammoth'

export async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    const data = await pdfParse(buffer)
    return data.text
  } catch (error) {
    console.error('PDF parsing error:', error)
    throw new Error('Failed to parse PDF file')
  }
}

export async function parseDOCX(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer })
    return result.value
  } catch (error) {
    console.error('DOCX parsing error:', error)
    throw new Error('Failed to parse DOCX file')
  }
}

export async function parseResumeFile(buffer: Buffer, fileType: string): Promise<string> {
  if (fileType === 'application/pdf') {
    return parsePDF(buffer)
  } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return parseDOCX(buffer)
  } else {
    throw new Error('Unsupported file type. Please upload PDF or DOCX.')
  }
}

export function extractResumeSections(text: string) {
  const sections = {
    skills: [] as string[],
    experience: [] as string[],
    education: [] as string[],
    projects: [] as string[],
    certifications: [] as string[],
    languages: [] as string[],
  }

  const skillsMatch = text.match(/(?:skills|technical\s+skills|competencies)([\s\S]*?)(?=\n\n|education|experience|projects|certifications|$)/i)
  if (skillsMatch) {
    sections.skills = skillsMatch[1]
      .split(/[,\n]/)
      .map(s => s.trim())
      .filter(s => s.length > 0)
  }

  const expMatch = text.match(/(?:experience|professional\s+experience|work\s+experience)([\s\S]*?)(?=\n\n|education|skills|projects|certifications|$)/i)
  if (expMatch) {
    sections.experience = expMatch[1]
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0)
  }

  const eduMatch = text.match(/(?:education|academic\s+background)([\s\S]*?)(?=\n\n|experience|skills|projects|$)/i)
  if (eduMatch) {
    sections.education = eduMatch[1]
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0)
  }

  const projMatch = text.match(/(?:projects|portfolio)([\s\S]*?)(?=\n\n|experience|education|skills|$)/i)
  if (projMatch) {
    sections.projects = projMatch[1]
      .split('\n')
      .map(s => s.trim())
      .filter(s => s.length > 0)
  }

  return sections
}
