'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react'

interface ATSScoreDisplayProps {
  score: number
  strengths?: string[]
  weaknesses?: string[]
  suggestions?: string[]
  recruiterFeedback?: string
}

export function ATSScoreDisplay({ score, strengths = [], weaknesses = [], suggestions = [], recruiterFeedback }: ATSScoreDisplayProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBadgeVariant = (score: number): 'success' | 'warning' | 'error' => {
    if (score >= 80) return 'success'
    if (score >= 60) return 'warning'
    return 'error'
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    return 'Needs Improvement'
  }

  return (
    <Card>
      <CardHeader>
        <h3 className="text-xl font-bold flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          ATS Score
        </h3>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Score Display */}
          <div className="flex items-center gap-6">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-200"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={`${(score / 100) * 282.7} 282.7`}
                  className={`${getScoreColor(score)} transition-all`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className={`text-4xl font-bold ${getScoreColor(score)}`}>
                    {score}
                  </div>
                  <div className="text-sm text-slate-600">/100</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <Badge variant={getScoreBadgeVariant(score)}>
                {getScoreLabel(score)}
              </Badge>
              
              <div className="space-y-2">
                <p className="text-sm font-medium text-slate-700">
                  This resume is optimized for ATS systems
                </p>
                <p className="text-xs text-slate-600">
                  {score >= 80
                    ? 'Your resume is well-optimized for ATS. Consider uploading a job description for role-specific tailoring.'
                    : score >= 60
                    ? 'Your resume has good ATS compatibility. Review suggestions below to improve further.'
                    : 'Your resume needs ATS optimization. Check the suggestions below to improve compatibility.'}
                </p>
              </div>
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-medium text-green-700">
                <CheckCircle2 className="w-4 h-4" />
                Strengths
              </div>
              <ul className="text-sm text-slate-600 space-y-1">
                {strengths.length > 0 ? (
                  strengths.map((item, index) => (
                    <li key={index}>✓ {item}</li>
                  ))
                ) : (
                  <> 
                    <li>✓ Good keyword coverage</li>
                    <li>✓ Proper section structure</li>
                    <li>✓ Action verb usage</li>
                  </>
                )}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-medium text-red-700">
                <AlertCircle className="w-4 h-4" />
                Areas to Improve
              </div>
              <ul className="text-sm text-slate-600 space-y-1">
                {weaknesses.length > 0 ? (
                  weaknesses.map((item, index) => (
                    <li key={index}>• {item}</li>
                  ))
                ) : (
                  <>
                    <li>• Add more quantified metrics</li>
                    <li>• Expand technical skills section</li>
                    <li>• Use more action verbs</li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {suggestions.length > 0 && (
            <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg p-3">
              <p className="text-sm font-medium text-slate-800">Suggestions</p>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1 mt-2">
                {suggestions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {recruiterFeedback && (
            <div className="mt-4 bg-white border border-slate-200 rounded-lg p-4">
              <p className="text-sm font-semibold text-slate-900">Recruiter Feedback</p>
              <p className="text-sm text-slate-700 mt-2 whitespace-pre-line">{recruiterFeedback}</p>
            </div>
          )}

          {/* Next Step */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>Next Step:</strong> Upload a job description to see role-specific recommendations and generate a tailored resume.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
