'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Link as LinkIcon, Search, MessageCircle } from 'lucide-react'

interface LinkedInReport {
  profileUrl: string
  visibilityScore: number
  profileStrength: number
  optimizedHeadline: string
  optimizedSummary: string
  recommendations: string[]
  sectionInsights: string[]
}

export function LinkedInOptimizer() {
  const [profileUrl, setProfileUrl] = useState('')
  const [profileText, setProfileText] = useState('')
  const [report, setReport] = useState<LinkedInReport | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    if (!profileUrl.trim()) {
      setError('Please enter your LinkedIn profile URL.')
      return
    }

    setLoading(true)
    setError(null)
    setReport(null)

    try {
      const response = await fetch('/api/profile/linkedin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profileUrl: profileUrl.trim(), profileText: profileText.trim() })
      })

      const data = await response.json()
      if (data.success) {
        setReport(data.report)
      } else {
        setError(data.error || 'Unable to optimize LinkedIn profile')
      }
    } catch (err) {
      console.error('LinkedIn optimization failed:', err)
      setError('Unable to optimize LinkedIn profile at this time')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <LinkIcon className="w-5 h-5 text-slate-700" />
          <div>
            <h3 className="text-xl font-semibold">LinkedIn Optimizer</h3>
            <p className="text-slate-600 text-sm">Optimize your professional branding for recruiter visibility.</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-700">LinkedIn Profile URL</label>
          <Input
            value={profileUrl}
            onChange={(event) => setProfileUrl(event.target.value)}
            placeholder="https://www.linkedin.com/in/your-profile"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Profile Summary / About Text</label>
          <Textarea
            value={profileText}
            onChange={(event) => setProfileText(event.target.value)}
            placeholder="Paste your headline, About section, or experience summary here for deeper optimization..."
            className="min-h-40"
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={handleAnalyze} disabled={loading} className="flex-1">
            {loading ? 'Optimizing…' : 'Optimize LinkedIn'}
          </Button>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        {report && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Recruiter Visibility</p>
              <h4 className="text-3xl font-semibold text-slate-900">{report.visibilityScore}%</h4>
              <p className="text-sm text-slate-600 mt-2">How discoverable and compelling your LinkedIn profile is for recruiters.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Profile Strength</p>
                <p className="text-2xl font-semibold text-slate-900">{report.profileStrength}%</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Headline</p>
                <p className="text-sm text-slate-700 mt-2">{report.optimizedHeadline}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Optimized Summary</p>
              <p className="text-sm text-slate-700 mt-2 whitespace-pre-line">{report.optimizedSummary}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-semibold text-slate-900">Recommendations</p>
              <ul className="mt-3 space-y-2 text-slate-600">
                {report.recommendations.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1 text-slate-900">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Section Insights</p>
              <ul className="mt-3 space-y-2 text-slate-600">
                {report.sectionInsights.map((insight, index) => (
                  <li key={index}>{insight}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
