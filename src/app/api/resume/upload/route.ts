import { NextRequest, NextResponse } from 'next/server'
import { parseResumeFile } from '@/utils/resume-parser'

export async function POST(request: NextRequest) {
  try {
    console.log('Upload request received')
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      console.log('No file in request')
      return NextResponse.json({ success: false, error: 'No file provided' }, { status: 400 })
    }

    console.log('File received:', file.name, 'Type:', file.type, 'Size:', file.size)

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!validTypes.includes(file.type)) {
      console.log('Invalid file type:', file.type)
      return NextResponse.json({ success: false, error: 'Invalid file type. Please upload PDF or DOCX.' }, { status: 400 })
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      console.log('File too large:', file.size)
      return NextResponse.json({ success: false, error: 'File too large. Maximum 5MB.' }, { status: 400 })
    }

    console.log('Parsing file...')
    const buffer = await file.arrayBuffer()
    const text = await parseResumeFile(Buffer.from(buffer), file.type)
    
    console.log('File parsed successfully, text length:', text.length)

    return NextResponse.json({
      success: true,
      fileName: file.name,
      fileType: file.type,
      text: text.substring(0, 10000), // Return first 10k chars for preview
      fullText: text,
      size: file.size
    })
  } catch (error) {
    console.error('Upload error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Failed to process file'
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    )
  }
}
