'use client'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, Copy, FileText } from 'lucide-react'
import { useState } from 'react'

interface ResumePreviewProps {
  resumeText: string
  fileName?: string
  className?: string
}

export function ResumePreview({ resumeText, fileName = 'resume.txt', className = '' }: ResumePreviewProps) {
  const [copied, setCopied] = useState(false)
  
  const handleCopy = () => {
    navigator.clipboard.writeText(resumeText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeText))
    element.setAttribute('download', fileName.replace('.pdf', '.txt'))
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  // Calculate some statistics
  const lines = resumeText.split('\n').length
  const words = resumeText.split(/\s+/).length
  const sections = (resumeText.match(/[A-Z][A-Z\s]+(?=\n)/g) || []).length

  return (
    <Card className={`${className}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-primary-600" />
              <h3 className="font-semibold text-lg">Resume Preview</h3>
            </div>
            <p className="text-sm text-slate-600">{fileName}</p>
          </div>
          <div className="flex gap-2">
            <Button 
              size="sm" 
              variant="outline"
              onClick={handleCopy}
              title="Copy to clipboard"
            >
              <Copy className="w-4 h-4" />
              {copied ? 'Copied!' : 'Copy'}
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={handleDownload}
              title="Download as text file"
            >
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Statistics */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="bg-slate-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-primary-600">{words}</div>
            <div className="text-xs text-slate-600 mt-1">Words</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-primary-600">{lines}</div>
            <div className="text-xs text-slate-600 mt-1">Lines</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-primary-600">{sections}</div>
            <div className="text-xs text-slate-600 mt-1">Sections</div>
          </div>
        </div>

        {/* Preview Text */}
        <div className="bg-slate-50 rounded-lg p-4 max-h-96 overflow-y-auto border border-slate-200">
          <pre className="text-sm text-slate-700 font-mono whitespace-pre-wrap break-words">
            {resumeText}
          </pre>
        </div>

        {/* Quick Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 mb-2">💡 Quick Tips:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Review the preview to ensure formatting is correct</li>
            <li>• Check that all sections are clearly organized</li>
            <li>• Ensure dates, contact info, and links are accurate</li>
            <li>• Use the tailored version for job-specific applications</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
