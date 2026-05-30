# ResumeIQ AI - Copilot Instructions

## Project Overview
ResumeIQ AI is an AI-powered resume optimization platform built with Next.js, Tailwind CSS, and OpenAI. The project uses the following tech stack:

- **Frontend**: Next.js 14, React, Tailwind CSS, Lucide React
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **AI**: OpenAI API (GPT-3.5-turbo)
- **Auth**: Clerk
- **File Processing**: pdf-parse, mammoth

## Project Structure
- `/src/app` - Next.js App Router pages and API routes
- `/src/components` - Reusable React components (UI + Resume components)
- `/src/utils` - Utility functions (resume parsing, ATS scoring, job matching, AI service)
- `/prisma` - Database schema with Prisma ORM
- `/public` - Static assets

## Development Guidelines

### Code Style
- Use TypeScript for all new code
- Use functional components with hooks
- Follow React naming conventions (PascalCase for components)
- Use Tailwind CSS for styling (no custom CSS unless necessary)

### Component Structure
- Keep components small and focused
- Use props interfaces for type safety
- Store reusable UI components in `/src/components/ui`
- Store feature-specific components in `/src/components/{feature}`

### API Routes
- Place API routes in `/src/app/api/{feature}/route.ts`
- Always validate user authentication with `auth()` from Clerk
- Return consistent JSON responses
- Use proper HTTP status codes

### Database Operations
- Use Prisma Client for database operations
- All database queries should be in server components or API routes
- Never expose database errors to the client
- Use transactions for multi-step operations

### Environment Variables
- Reference `.env.example` for required variables
- Never commit `.env.local` to version control
- Add new env vars to `.env.example` for documentation

## MVP Feature Priority
1. ✅ Resume Upload & Parsing (DONE)
2. ✅ ATS Scoring Engine (DONE)
3. ✅ Job Description Matching (DONE - pending full implementation)
4. ✅ AI Resume Tailoring (DONE - pending OpenAI integration)
5. Next: PDF Resume Generation
6. Next: Dashboard & Analytics

## Key Files & Functions

### Resume Parsing (`src/utils/resume-parser.ts`)
- `parseResumeFile()` - Main entry point for parsing PDF/DOCX
- `parsePDF()` - PDF parsing with pdf-parse
- `parseDOCX()` - DOCX parsing with mammoth
- `extractResumeSections()` - Extract sections from parsed text

### ATS Scoring (`src/utils/ats-scorer.ts`)
- `calculateATSScore()` - Main ATS scoring algorithm
- `extractKeywords()` - Extract technical keywords

### Job Matching (`src/utils/job-matcher.ts`)
- `extractSkillsFromJD()` - Extract skills from job description
- `calculateSemanticSimilarity()` - Match resume against JD
- `generateRecommendations()` - Generate improvement suggestions

### AI Service (`src/utils/ai-service.ts`)
- `generateTailoredResume()` - AI-powered resume tailoring
- `generateRecruiterFeedback()` - Simulate recruiter feedback
- `generateCareerRecommendations()` - Career improvement suggestions

## Common Tasks

### Adding a New Feature
1. Create new utility function in `/src/utils`
2. Create API route in `/src/app/api/{feature}`
3. Create React component in `/src/components/{feature}`
4. Add types/interfaces
5. Test with API and frontend

### Adding a Database Model
1. Update `prisma/schema.prisma`
2. Run `npm run db:push`
3. Run `npm run db:generate`
4. Use Prisma Client in API routes

### Testing APIs
- Use the interactive dashboard at `/dashboard`
- All APIs require Clerk authentication
- Check browser console for errors

## Performance Considerations
- Limit file upload size to 5MB
- Cache AI responses when possible
- Use Next.js Image optimization
- Implement request debouncing for search/input fields
- Consider implementing queue for batch processing

## Known Limitations & TODOs
- PDF generation not yet implemented
- Analytics dashboard pending
- GitHub/LinkedIn integration not started
- Database operations need error handling improvements
- No rate limiting currently

## Debugging Tips
1. Check `.env.local` has all required variables
2. Verify Clerk configuration in `layout.tsx`
3. Check OpenAI API key and remaining credits
4. Use `npm run db:studio` to view database
5. Check browser DevTools and terminal logs

## Next Steps
1. Implement PDF resume export functionality
2. Add database persistence for user resumes
3. Build analytics dashboard
4. Implement career recommendations
5. Add resume version history
