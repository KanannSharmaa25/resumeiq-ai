'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Github, Star, Activity, TrendingUp } from 'lucide-react'

interface GitHubRepoSummary {
  name: string
  description: string | null
  stars: number
  forks: number
  language: string | null
  url: string
}

interface GitHubReport {
  profileUrl: string
  displayName: string
  username: string
  portfolioStrength: number
  totalStars: number
  totalForks: number
  repoCount: number
  activeRepos: number
  languagesUsed: string[]
  topRepositories: GitHubRepoSummary[]
  recommendations: string[]
  summary: string
}

export function GitHubProfileAnalyzer() {
  const [githubUrl, setGithubUrl] = useState('')
  const [report, setReport] = useState<GitHubReport | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const extractUsername = (url: string) => {
    const match = url.match(/github\.com\/(?:www\.)?([a-zA-Z0-9_-]+)/i)
    return match ? match[1] : null
  }

  const handleAnalyze = async () => {
    const username = extractUsername(githubUrl.trim())
    if (!username) {
      setError('Enter a valid GitHub profile URL.')
      return
    }

    setLoading(true)
    setError(null)
    setReport(null)

    try {
      const response = await fetch('/api/profile/github', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ githubUrl: githubUrl.trim() })
      })

      const data = await response.json()
      if (data.success) {
        setReport(data.report)
      } else {
        setError(data.error || 'Unable to analyze GitHub profile')
      }
    } catch (err) {
      console.error('GitHub analysis failed:', err)
      setError('Unable to analyze GitHub profile at this time')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Github className="w-5 h-5 text-slate-700" />
          <div>
            <h3 className="text-xl font-semibold">GitHub Profile Analyzer</h3>
            <p className="text-slate-600 text-sm">Evaluate your public portfolio and developer branding.</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-700">GitHub Profile URL</label>
          <Input
            value={githubUrl}
            onChange={(event) => setGithubUrl(event.target.value)}
            placeholder="https://github.com/your-username"
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={handleAnalyze} disabled={loading} className="flex-1">
            {loading ? 'Analyzing…' : 'Analyze GitHub Profile'}
          </Button>
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        {report && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Portfolio Strength</p>
              <h4 className="text-3xl font-semibold text-slate-900">{report.portfolioStrength}%</h4>
              <p className="text-sm text-slate-600 mt-2">A combined measure of activity, star power, project quality, and branding.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Stars</p>
                <p className="text-2xl font-semibold text-slate-900">{report.totalStars}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Forks</p>
                <p className="text-2xl font-semibold text-slate-900">{report.totalForks}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Projects</p>
                <p className="text-2xl font-semibold text-slate-900">{report.repoCount}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Active repos</p>
                <p className="text-2xl font-semibold text-slate-900">{report.activeRepos}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-semibold text-slate-900">Top Repositories</p>
              <div className="mt-3 space-y-3">
                {report.topRepositories.map((repo) => (
                  <a
                    key={repo.url}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-xl border border-slate-200 p-3 hover:border-slate-300"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="font-semibold text-slate-900">{repo.name}</h5>
                      <div className="flex items-center gap-2 text-slate-500 text-xs">
                        <Star className="w-4 h-4" />
                        <span>{repo.stars}</span>
                        <TrendingUp className="w-4 h-4" />
                        <span>{repo.forks}</span>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 mt-2">{repo.description || 'No repository description provided.'}</p>
                    {repo.language && <p className="text-xs uppercase text-slate-500 mt-2">{repo.language}</p>}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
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
          </div>
        )}
      </CardContent>
    </Card>
  )
}
