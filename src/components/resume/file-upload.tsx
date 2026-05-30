'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, FileType } from 'lucide-react'

interface FileUploadProps {
  onUpload: (file: File) => void
  isLoading?: boolean
}

export function FileUpload({ onUpload, isLoading = false }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    
    if (!validTypes.includes(file.type)) {
      alert('Please upload a PDF or DOCX file')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB')
      return
    }

    onUpload(file)
  }

  return (
    <Card>
      <CardHeader>
        <h2 className="text-2xl font-bold">Upload Your Resume</h2>
        <p className="text-slate-600 mt-2">Supported formats: PDF, DOCX (Max 5MB)</p>
      </CardHeader>
      <CardContent>
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            dragActive
              ? 'border-primary-500 bg-primary-50'
              : 'border-slate-300 bg-slate-50 hover:border-slate-400'
          }`}
        >
          <Upload className="w-12 h-12 mx-auto text-slate-400 mb-4" />
          <p className="text-lg font-medium text-slate-900 mb-2">
            Drag and drop your resume here
          </p>
          <p className="text-slate-600 mb-6">or</p>
          
          <div>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.docx"
              onChange={handleFileInput}
              disabled={isLoading}
              className="hidden"
            />
            <label htmlFor="resume-upload">
              <Button
                onClick={() => document.getElementById('resume-upload')?.click()}
                disabled={isLoading}
                className="cursor-pointer"
              >
                {isLoading ? 'Uploading...' : 'Select File'}
              </Button>
            </label>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 max-w-xs mx-auto">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <FileType className="w-4 h-4" />
              <span>PDF Support</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <FileType className="w-4 h-4" />
              <span>DOCX Support</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
