'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Loader, Download, Sparkles } from 'lucide-react'

interface TailoredResumeGeneratorProps {
  jobTitle: string
  isLoading?: boolean
  onGenerate: () => void
}

export function TailoredResumeGenerator({
  jobTitle,
  isLoading = false,
  onGenerate
}: TailoredResumeGeneratorProps) {
  return (
    <Card className="border-purple-200 bg-purple-50">
      <CardHeader>
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          AI Resume Tailoring
        </h3>
        <p className="text-slate-600 mt-2">
          Generate a customized resume for the {jobTitle} position
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-white border border-purple-200 rounded-lg p-4 space-y-2">
          <p className="font-medium text-slate-900">What will be tailored:</p>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>✓ Resume bullet points rewritten to match job requirements</li>
            <li>✓ Relevant keywords and phrases added</li>
            <li>✓ Experience sections reordered by relevance</li>
            <li>✓ Technical skills highlighted that match the role</li>
            <li>✓ ATS-optimized formatting maintained</li>
          </ul>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={onGenerate}
            disabled={isLoading}
            className="flex-1 gap-2"
          >
            {isLoading ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Tailored Resume
              </>
            )}
          </Button>
        </div>

        <p className="text-xs text-slate-600 text-center">
          This uses AI to create a resume specifically for this role
        </p>
      </CardContent>
    </Card>
  )
}
