'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { AlertCircle, TrendingUp, CheckCircle } from 'lucide-react'

interface SkillGap {
  category: string
  skill: string
  importance: 'critical' | 'high' | 'medium' | 'nice-to-have'
  timelineToLearn: string
  resources: string[]
  actionItems: string[]
}

interface SkillGapAnalysisProps {
  totalGaps: number
  criticalGaps: SkillGap[]
  highPriorityGaps: SkillGap[]
  mediumPriorityGaps: SkillGap[]
  learningPathSummary: string
}

export function SkillGapAnalysis({ 
  totalGaps, 
  criticalGaps, 
  highPriorityGaps, 
  mediumPriorityGaps,
  learningPathSummary 
}: SkillGapAnalysisProps) {
  return (
    <div className="space-y-6">
      {/* Summary */}
      <Card className="border-amber-200 bg-amber-50">
        <CardContent className="pt-6">
          <div className="whitespace-pre-wrap text-sm text-amber-900 font-medium">
            {learningPathSummary}
          </div>
        </CardContent>
      </Card>

      {/* Critical Gaps */}
      {criticalGaps.length > 0 && (
        <Card className="border-red-200">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h3 className="font-semibold text-red-900">
                🔴 Critical Skills (Start Immediately)
              </h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {criticalGaps.map((gap, idx) => (
              <SkillGapCard key={idx} gap={gap} />
            ))}
          </CardContent>
        </Card>
      )}

      {/* High Priority Gaps */}
      {highPriorityGaps.length > 0 && (
        <Card className="border-yellow-200">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-yellow-600" />
              <h3 className="font-semibold text-yellow-900">
                🟡 High Priority Skills (4-8 weeks)
              </h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {highPriorityGaps.map((gap, idx) => (
              <SkillGapCard key={idx} gap={gap} />
            ))}
          </CardContent>
        </Card>
      )}

      {/* Medium Priority Gaps */}
      {mediumPriorityGaps.length > 0 && (
        <Card className="border-blue-200">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-blue-900">
                🟢 Medium Priority Skills (Learning Roadmap)
              </h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {mediumPriorityGaps.map((gap, idx) => (
              <SkillGapCard key={idx} gap={gap} />
            ))}
          </CardContent>
        </Card>
      )}

      {/* No gaps message */}
      {totalGaps === 0 && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-green-900 mb-2">Perfect Match!</h3>
              <p className="text-green-700">Your skills align well with this role. Focus on maintaining and deepening your expertise.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function SkillGapCard({ gap }: { gap: SkillGap }) {
  return (
    <div className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-slate-900">{gap.skill}</h4>
          <p className="text-sm text-slate-600">{gap.category} • {gap.timelineToLearn}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          gap.importance === 'critical' ? 'bg-red-100 text-red-700' :
          gap.importance === 'high' ? 'bg-yellow-100 text-yellow-700' :
          'bg-blue-100 text-blue-700'
        }`}>
          {gap.importance.toUpperCase()}
        </span>
      </div>

      <div className="space-y-3">
        {/* Resources */}
        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">📚 Learning Resources:</p>
          <div className="flex flex-wrap gap-2">
            {gap.resources.map((resource, idx) => (
              <span key={idx} className="px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded">
                {resource}
              </span>
            ))}
          </div>
        </div>

        {/* Action Items */}
        <div>
          <p className="text-sm font-medium text-slate-700 mb-2">✓ Action Items:</p>
          <ul className="space-y-1">
            {gap.actionItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="text-primary-600 font-bold">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
