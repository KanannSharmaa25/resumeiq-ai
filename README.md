# ResumeIQ AI

An AI-powered full-stack web platform designed to help job seekers optimize their resumes for Applicant Tracking Systems (ATS), improve recruiter visibility, and generate personalized resumes tailored to specific job descriptions using advanced AI and NLP techniques.

## 🎯 Problem Statement

Most job applicants face rejection because:
- Resumes are not ATS optimized
- Important keywords are missing
- Resumes are generic and not tailored to specific roles
- Applicants don't understand recruiter expectations

ResumeIQ AI solves this using AI, NLP, semantic analysis, and intelligent document generation.

## 🚀 Core Features (MVP)

### 1. Resume Upload & Parsing
- Drag-and-drop resume upload (PDF/DOCX)
- Automatic text extraction and parsing
- Extraction of skills, experience, education, and projects

### 2. ATS Scoring Engine
- Real-time ATS score (0-100)
- Analysis of keyword density, formatting, and section completeness
- Detailed strengths, weaknesses, and suggestions

### 3. Job Description Matching
- Paste job description for analysis
- Semantic skill matching
- Identification of missing skills and keyword gaps
- Match score calculation

### 4. AI Resume Tailoring (Core Feature)
- AI-powered resume rewriting based on job description
- Role-specific bullet point optimization
- ATS keyword placement optimization
- Customized resume generation

### 5. PDF Resume Generation
- Download tailored resume as PDF
- Professional ATS-safe formatting
- Ready-to-apply resume

## 🧠 Future Features

- GitHub & LinkedIn profile analyzer
- AI cover letter generator
- Interview preparation system
- Resume heatmap visualization
- Analytics dashboard
- Career recommendations engine
- Multiple resume management

## 💻 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Framer Motion** - Animation library (future)
- **Recharts** - Chart library (future)

### Backend
- **Next.js API Routes** - Serverless functions
- **Node.js** - Runtime

### Database
- **PostgreSQL** - Relational database
- **Prisma ORM** - Database client
- **Supabase/Neon** - Hosting

### AI & NLP
- **OpenAI API** - GPT-3.5/GPT-4 for resume tailoring

### File Processing
- **pdf-parse** - PDF parsing
- **mammoth** - DOCX parsing

### Authentication
- **Clerk** - Modern authentication

### Deployment
- **Vercel** - Frontend deployment

## 🛠️ Project Structure

```
resumeiq-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/
│   │   │   │   ├── ats/route.ts
│   │   │   │   └── match-job/route.ts
│   │   │   ├── generate/
│   │   │   │   └── tailored-resume/route.ts
│   │   │   └── resume/
│   │   │       └── upload/route.ts
│   │   ├── dashboard/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   └── main-layout.tsx
│   │   ├── resume/
│   │   │   ├── file-upload.tsx
│   │   │   ├── ats-score-display.tsx
│   │   │   ├── job-matcher.tsx
│   │   │   └── tailored-resume-generator.tsx
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── textarea.tsx
│   │       └── badge.tsx
│   ├── utils/
│   │   ├── resume-parser.ts
│   │   ├── ats-scorer.ts
│   │   ├── job-matcher.ts
│   │   └── ai-service.ts
│   └── lib/
├── prisma/
│   └── schema.prisma
├── public/
├── .env.example
├── .gitignore
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL database (Supabase or Neon)
- OpenAI API key
- Clerk account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd resumeiq-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Fill in the following:
   ```
   DATABASE_URL=postgresql://...
   OPENAI_API_KEY=sk-...
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
   CLERK_SECRET_KEY=sk_...
   ```

4. **Set up database**
   ```bash
   npm run db:push
   npm run db:generate
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 API Endpoints

### Resume Management
- `POST /api/resume/upload` - Upload and parse resume file

### Analysis
- `POST /api/analyze/ats` - Get ATS score for resume
- `POST /api/analyze/match-job` - Match resume against job description

### Generation
- `POST /api/generate/tailored-resume` - Generate tailored resume

## 🔑 Key Features

### ATS Scoring Algorithm
Analyzes:
- Action verb usage
- Technical keyword coverage
- Quantifiable achievements
- Section organization
- Formatting and readability
- Resume length

### Resume Parsing
Extracts:
- Technical skills
- Work experience
- Education
- Projects
- Certifications
- Languages

### Job Matching
- Semantic similarity analysis
- Skill gap detection
- Keyword extraction
- Match score calculation
- Recommendations generation

### AI Tailoring
- GPT-powered resume rewriting
- Context-aware bullet point optimization
- Job description analysis
- Role-specific customization

## 📊 Database Schema

### User
- id, clerkId, email, name, avatar, createdAt, updatedAt

### Resume
- id, userId, fileName, fileUrl, originalText, parsedData, atsScore

### JobDescription
- id, userId, title, company, content, extractedKeywords

### Analysis
- id, userId, resumeId, jdId, atsScore, matchScore, feedback

### TailoredResume
- id, userId, resumeId, tailoredContent, tailoredData, pdfUrl

## 🧪 Testing

```bash
# Run tests
npm run test

# Run with coverage
npm run test:coverage
```

## 📈 Performance Optimization

- Image optimization with Next.js Image
- Code splitting and lazy loading
- API route optimization
- Database query optimization
- Caching strategies

## 🔐 Security

- Clerk authentication
- Database query parameterization
- File upload validation
- Rate limiting (future)
- Input sanitization

## 🚀 Deployment

### Vercel Deployment
```bash
npm run build
vercel deploy
```

### Environment variables on Vercel
Add all `.env.local` variables to Vercel project settings.

## 📱 Responsive Design

- Mobile-first approach
- Tailwind CSS responsive utilities
- Optimized for all screen sizes
- Touch-friendly UI

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🎯 Roadmap

- [ ] GitHub & LinkedIn analyzer
- [ ] AI cover letter generator
- [ ] Interview preparation system
- [ ] Resume heatmap visualization
- [ ] Analytics dashboard
- [ ] Career recommendations
- [ ] Multi-language support
- [ ] Mobile app
- [ ] Batch resume processing
- [ ] Resume version management

## 💡 Future Enhancements

- Advanced analytics dashboard
- Integration with job boards (LinkedIn, Indeed)
- Real-time collaboration
- Resume templates
- Video resume support
- Automated follow-up reminders
- Email integration
- Browser extension

## 📞 Support

For issues or questions, please create an GitHub issue or contact us at support@resumeiq.ai

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org)
- [Tailwind CSS](https://tailwindcss.com)
- [OpenAI](https://openai.com)
- [Clerk](https://clerk.com)
- [Prisma](https://prisma.io)
