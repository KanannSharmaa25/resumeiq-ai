'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileUpload } from '@/components/resume/file-upload'
import { ATSScoreDisplay } from '@/components/resume/ats-score-display'
import { JobMatcher } from '@/components/resume/job-matcher'
import { TailoredResumeGenerator } from '@/components/resume/tailored-resume-generator'
import { SkillGapAnalysis } from '@/components/resume/skill-gap-analysis'
import { ResumePreview } from '@/components/resume/improved-resume-preview'
import { ResumeHeatmap } from '@/components/resume/resume-heatmap'
import { GitHubProfileAnalyzer } from '@/components/resume/github-profile-analyzer'
import { LinkedInOptimizer } from '@/components/resume/linkedin-optimizer'
import { Loader } from 'lucide-react'

interface AnalysisState {
  step: 'upload' | 'ats-scoring' | 'job-matching' | 'tailoring' | 'complete'
  resumeText?: string
  fileName?: string
  atsScore?: number
  jobDescription?: string
  jobTitle?: string
  skillGapAnalysis?: any
  atsStrengths?: string[]
  atsWeaknesses?: string[]
  atsSuggestions?: string[]
  recruiterFeedback?: string
  tailoredContent?: string
  tailoredImprovements?: string[]
  tailoredBullets?: string[]
}

export default function DashboardPage() {
  const [analysis, setAnalysis] = useState<AnalysisState>({ step: 'upload' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleResumeUpload = async (file: File) => {
    setLoading(true)
    setError(null)
    try {
      console.log('Uploading file:', file.name)
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/resume/upload', {
        method: 'POST',
        body: formData
      })

      console.log('Upload response status:', response.status)
      const data = await response.json()
      console.log('Upload response data:', data)

      if (data.success && data.fullText) {
        console.log('Upload successful, starting ATS scoring')
        setAnalysis({
          step: 'ats-scoring',
          resumeText: data.fullText,
          fileName: data.fileName
        })

        // Start ATS scoring
        await performATSScoring(data.fullText)
      } else {
        const errorMsg = data.error || 'Upload failed'
        console.error('Upload error:', errorMsg)
        setError(errorMsg)
      }
    } catch (error) {
      console.error('Upload failed:', error)
      setError('Failed to upload resume. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const performATSScoring = async (resumeText: string) => {
    try {
      const response = await fetch('/api/analyze/ats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText })
      })

      const data = await response.json()
      if (data.success) {
        setAnalysis(prev => ({
          ...prev,
          step: 'job-matching',
          atsScore: data.score,
          atsStrengths: data.strengths || [],
          atsWeaknesses: data.weaknesses || [],
          atsSuggestions: data.suggestions || [],
          recruiterFeedback: data.recruiterFeedback || ''
        }))
      }
    } catch (error) {
      console.error('ATS scoring failed:', error)
      setAnalysis(prev => ({ ...prev, step: 'job-matching' }))
    }
  }

  const handleJobDescriptionAnalysis = async (jd: string, jobTitle: string) => {
    setLoading(true)
    setError(null)
    try {
      // Fetch skill gap analysis
      const response = await fetch('/api/analyze/match-job', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: analysis.resumeText,
          jobDescription: jd,
          jobTitle
        })
      })

      const data = await response.json()
      if (data.success) {
        setAnalysis(prev => ({
          ...prev,
          step: 'tailoring',
          jobDescription: jd,
          jobTitle,
          skillGapAnalysis: data.skillGapAnalysis
        }))
      } else {
        setError(data.error || 'Failed to analyze job description')
      }
    } catch (error) {
      console.error('Job analysis failed:', error)
      setError('Failed to analyze job description')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateTailoredResume = async () => {
    if (!analysis.resumeText || !analysis.jobDescription || !analysis.jobTitle) {
      setError('Missing resume or job information')
      return
    }

    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/generate/tailored-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: analysis.resumeText,
          jobDescription: analysis.jobDescription,
          jobTitle: analysis.jobTitle
        })
      })

      const data = await response.json()
      if (data.success) {
        setAnalysis(prev => ({
          ...prev,
          step: 'complete',
          tailoredContent: data.tailoredContent,
          tailoredImprovements: data.improvements || [],
          tailoredBullets: data.bulletPoints || []
        }))
      } else {
        setError(`Failed to generate tailored resume: ${data.error}. You can manually tailor your resume using the skill gaps shown above.`)
      }
    } catch (error) {
      console.error('Tailoring failed:', error)
      setError('Failed to generate tailored resume. Please try again or manually adjust your resume based on the skill gaps shown above.')
    } finally {
      setLoading(false)
    }
  }

  const resetAnalysis = () => {
    setAnalysis({ step: 'upload' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Resume Analysis</h1>
        <p className="text-slate-600 mt-2">Upload your resume to get started</p>
      </div>

      {/* Error Alert */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <div className="text-red-600 mt-0.5">✕</div>
              <div>
                <h3 className="font-semibold text-red-900">Error</h3>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
              <button 
                onClick={() => setError(null)}
                className="ml-auto text-red-400 hover:text-red-600"
              >
                ✕
              </button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress Indicator */}
      {analysis.step !== 'upload' && (
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <Badge variant="success">✓ Resume Uploaded</Badge>
          {(analysis.step === 'ats-scoring' || analysis.step === 'job-matching' || analysis.step === 'tailoring' || analysis.step === 'complete') && (
            <Badge variant="success">✓ ATS Analyzed</Badge>
          )}
          {(analysis.step === 'job-matching' || analysis.step === 'tailoring' || analysis.step === 'complete') && (
            <Badge variant="success">✓ Job Matched</Badge>
          )}
          {analysis.step === 'complete' && (
            <Badge variant="success">✓ Resume Tailored</Badge>
          )}
        </div>
      )}

      {/* Step 1: Upload Resume */}
      {analysis.step === 'upload' && (
        <FileUpload onUpload={handleResumeUpload} isLoading={loading} />
      )}

      {/* Step 2 onwards: Show Resume Analysis */}
      {analysis.step !== 'upload' && analysis.resumeText && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* ATS Score */}
            {analysis.atsScore !== undefined && (
              <ATSScoreDisplay
                score={analysis.atsScore}
                strengths={analysis.atsStrengths}
                weaknesses={analysis.atsWeaknesses}
                suggestions={analysis.atsSuggestions}
                recruiterFeedback={analysis.recruiterFeedback}
              />
            )}

            {/* Resume Heatmap */}
            {analysis.resumeText && (
              <ResumeHeatmap resumeText={analysis.resumeText} jobDescription={analysis.jobDescription} />
            )}

            {/* Job Description Matching */}
            {analysis.step === 'job-matching' && (
              <JobMatcher onJobSubmit={handleJobDescriptionAnalysis} />
            )}

            {/* Skill Gap Analysis */}
            {analysis.step === 'tailoring' && analysis.skillGapAnalysis && (
              <div className="space-y-6">
                <SkillGapAnalysis {...analysis.skillGapAnalysis} />
                
                {/* Tailored Resume Generation */}
                {analysis.jobDescription && (
                  <TailoredResumeGenerator
                    jobTitle={analysis.jobTitle || ''}
                    isLoading={loading}
                    onGenerate={handleGenerateTailoredResume}
                  />
                )}
              </div>
            )}

            {/* Complete */}
            {analysis.step === 'complete' && (
              <div className="space-y-6">
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="pt-6">
                    <div className="text-center space-y-4">
                      <h2 className="text-2xl font-bold text-green-900">Resume Tailored Successfully!</h2>
                      <p className="text-green-700">Your customized resume is ready for review and download.</p>
                    </div>
                  </CardContent>
                </Card>

                {analysis.tailoredImprovements && analysis.tailoredImprovements.length > 0 && (
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold">AI Resume Improvements</h3>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside space-y-2 text-slate-700">
                        {analysis.tailoredImprovements.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {analysis.tailoredContent && (
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold">Tailored Resume Preview</h3>
                    </CardHeader>
                    <CardContent>
                      <pre className="whitespace-pre-wrap break-words text-sm text-slate-800 bg-slate-50 rounded-lg p-4">
                        {analysis.tailoredContent}
                      </pre>
                    </CardContent>
                  </Card>
                )}

                <Button onClick={resetAnalysis} className="mt-2">
                  Analyze Another Resume
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar: Resume Preview */}
          {analysis.resumeText && (
            <div className="lg:col-span-1 space-y-6">
              <ResumePreview 
                resumeText={analysis.resumeText}
                fileName={analysis.fileName || 'resume.txt'}
              />
              <GitHubProfileAnalyzer />
              <LinkedInOptimizer />
            </div>
          )}
        </div>
      )}

      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-8 space-y-4">
            <Loader className="w-8 h-8 animate-spin mx-auto" />
            <p className="text-center">Processing your resume...</p>
          </div>
        </div>
      )}
    </div>
  )
}
