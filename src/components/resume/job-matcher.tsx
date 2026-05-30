'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

interface JobMatcherProps {
  onJobSubmit: (jobDescription: string, jobTitle: string) => void
}

export function JobMatcher({ onJobSubmit }: JobMatcherProps) {
  const [jobTitle, setJobTitle] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = () => {
    if (!jobTitle.trim() || !jobDescription.trim()) {
      alert('Please enter both job title and description')
      return
    }
    onJobSubmit(jobDescription, jobTitle)
  }

  return (
    <Card>
      <CardHeader>
        <h3 className="text-xl font-bold">Job Description Matching</h3>
        <p className="text-slate-600 mt-2">Paste a job description to see how well your resume matches</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Job Title *
          </label>
          <Input
            placeholder="e.g., Senior React Developer"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Job Description *
          </label>
          <Textarea
            placeholder="Paste the full job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="min-h-64"
          />
          <p className="text-xs text-slate-500 mt-2">
            Include the full job posting for best results
          </p>
        </div>

        {isExpanded && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
            <p className="text-sm font-medium text-blue-900">What we'll analyze:</p>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ Required skills and keywords</li>
              <li>✓ Experience level match</li>
              <li>✓ Missing skills gap</li>
              <li>✓ Personalized resume tailoring</li>
            </ul>
          </div>
        )}

        <div className="flex gap-2">
          <Button
            onClick={handleSubmit}
            className="flex-1"
          >
            Analyze Match
          </Button>
          <Button
            variant="outline"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Less Info' : 'More Info'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
