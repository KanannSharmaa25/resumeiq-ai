'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BarChart3, Eye, Shield, Sparkles } from 'lucide-react'

interface HeatmapIssue {
  title: string
  description: string
}

interface AttentionSegment {
  section: string
  score: number
  note: string
}

interface ResumeHeatmapReport {
  overallScore: number
  sectionScores: Record<string, number>
  attentionPattern: AttentionSegment[]
  keywordDensity: {
    found: number
    required: number
    missingKeywords: string[]
  }
  issues: HeatmapIssue[]
  summary: string
}

interface ResumeHeatmapProps {
  resumeText: string
  jobDescription?: string
}

function getScoreColor(score: number) {
  if (score >= 80) return 'bg-emerald-500'
  if (score >= 60) return 'bg-amber-400'
  return 'bg-red-500'
}

export function ResumeHeatmap({ resumeText, jobDescription }: ResumeHeatmapProps) {
  const [report, setReport] = useState<ResumeHeatmapReport | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const analyzeHeatmap = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/analyze/heatmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription })
      })

      const data = await response.json()
      if (data.success) {
        setReport(data.report)
      } else {
        setError(data.error || 'Failed to generate resume heatmap')
      }
    } catch (err) {
      console.error('Heatmap analysis failed:', err)
      setError('Unable to generate resume heatmap at this time')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <BarChart3 className="w-5 h-5 text-slate-700" />
          <div>
            <h3 className="text-xl font-semibold">Resume Heatmap</h3>
            <p className="text-slate-600 text-sm">View visual section strength, keyword density, and recruiter attention.</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <Button onClick={analyzeHeatmap} disabled={loading} className="flex-1">
            {loading ? 'Analyzing…' : 'Generate Heatmap'}
          </Button>
          <div className="flex-1 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-700">Resume Intelligence</p>
            <p className="text-xs text-slate-500 mt-1">Analyze structure, ATS parsing, recruiter focus, and section performance.</p>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {report && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-medium text-slate-500">Overall Resume Health</p>
                <p className="mt-4 text-4xl font-semibold text-slate-900">{report.overallScore}%</p>
                <p className="text-sm text-slate-600 mt-2">Higher scores mean cleaner structure and stronger recruiter impact.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-emerald-500" />
                  <div>
                    <p className="font-semibold text-slate-900">ATS Compatibility</p>
                    <p className="text-sm text-slate-600">Analyzes keyword density and parsing stability.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Eye className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="font-semibold text-slate-900">Recruiter Scan</p>
                    <p className="text-sm text-slate-600">Predicts which sections attract the most attention.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  <div>
                    <p className="font-semibold text-slate-900">Format Quality</p>
                    <p className="text-sm text-slate-600">Detects formatting issues and weak action verbs.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-slate-900">Section Strength</h4>
              <div className="space-y-4">
                {Object.entries(report.sectionScores).map(([section, score]) => (
                  <div key={section} className="space-y-2">
                    <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                      <span>{section}</span>
                      <span>{score}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
                      <div className={`h-full rounded-full ${getScoreColor(score)}`} style={{ width: `${score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="border-slate-200 bg-slate-50">
                <CardHeader>
                  <h4 className="text-base font-semibold">Recruiter Attention Map</h4>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {report.attentionPattern.map((segment) => (
                      <div key={segment.section} className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-medium text-slate-900">{segment.section}</p>
                          <span className="text-sm text-slate-500">{segment.score}%</span>
                        </div>
                        <p className="text-sm text-slate-600 mt-2">{segment.note}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 bg-slate-50">
                <CardHeader>
                  <h4 className="text-base font-semibold">Keyword Density</h4>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-700">Matched keywords: <span className="font-semibold text-slate-900">{report.keywordDensity.found}</span></p>
                  <p className="text-sm text-slate-700">Required keywords: <span className="font-semibold text-slate-900">{report.keywordDensity.required}</span></p>
                  {report.keywordDensity.missingKeywords.length > 0 ? (
                    <div className="mt-3 space-y-2">
                      <p className="text-sm font-medium text-slate-900">Missing keyword gaps</p>
                      <div className="flex flex-wrap gap-2">
                        {report.keywordDensity.missingKeywords.map((keyword) => (
                          <span key={keyword} className="rounded-full bg-red-100 px-3 py-1 text-xs text-red-700">{keyword}</span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-600 mt-3">No major keyword gaps detected.</p>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card className="border-slate-200 bg-yellow-50">
              <CardHeader>
                <h4 className="text-base font-semibold">Key Opportunities</h4>
              </CardHeader>
              <CardContent className="space-y-3">
                {report.issues.map((issue) => (
                  <div key={issue.title} className="rounded-xl border border-yellow-200 bg-white p-4">
                    <p className="font-medium text-slate-900">{issue.title}</p>
                    <p className="text-sm text-slate-600 mt-1">{issue.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-slate-50">
              <CardHeader>
                <h4 className="text-base font-semibold">Analysis Summary</h4>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-700 whitespace-pre-line">{report.summary}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
