import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Zap, Target, Brain } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-secondary-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
            ResumeIQ AI
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="outline" className="border-white/20 hover:bg-white/10">
                Sign In
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button className="bg-primary-500 hover:bg-primary-600">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center animate-slideUp">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Your Resume,
            <span className="bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
              {' '}AI-Optimized
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Stop getting rejected. Get hired. ResumeIQ AI uses advanced AI and NLP to optimize your resume for ATS systems, improve recruiter visibility, and generate personalized resumes tailored to specific job descriptions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="bg-primary-500 hover:bg-primary-600 gap-2">
                Start Optimizing <ArrowRight size={20} />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">Powerful Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: 'Resume Heatmap',
              description: 'Visualize strengths and weaknesses across resume sections with ATS and recruiter heatmaps.',
            },
            {
              icon: Target,
              title: 'GitHub Profile Analysis',
              description: 'Measure portfolio strength, repo quality, and developer branding from your GitHub profile.',
            },
            {
              icon: Brain,
              title: 'LinkedIn Optimization',
              description: 'Rewrite your headline and About section to improve recruiter visibility and profile discoverability.',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-lg p-8 hover:border-primary-400/50 transition-all hover:shadow-lg hover:shadow-primary-500/10"
            >
              <feature.icon className="w-12 h-12 text-primary-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
          <p>&copy; 2024 ResumeIQ AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
