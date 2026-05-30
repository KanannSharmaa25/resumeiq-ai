import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-primary-900 flex items-center justify-center">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-slate-300">Start optimizing your resume today</p>
        </div>

        <div className="bg-white/10 border border-white/20 rounded-lg p-8 space-y-6 backdrop-blur-md">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-white">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-primary-400"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-white">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-primary-400"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-white">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-primary-400"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="terms"
              className="rounded bg-white/5 border border-white/20"
            />
            <label htmlFor="terms" className="text-sm text-slate-300">
              I agree to the Terms of Service
            </label>
          </div>

          <Button className="w-full bg-primary-500 hover:bg-primary-600">
            Create Account
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gradient-to-br from-slate-900 to-primary-900 text-slate-400">
                Or sign up with
              </span>
            </div>
          </div>

          <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
            GitHub
          </Button>
        </div>

        <div className="text-center">
          <p className="text-slate-300">
            Already have an account?{' '}
            <Link href="/sign-in" className="text-primary-400 hover:text-primary-300 font-medium">
              Sign in
            </Link>
          </p>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
          <p className="text-sm text-blue-200">
            <strong>Demo Mode:</strong> Click "Get Started" on the home page to access the dashboard and test resume features immediately!
          </p>
        </div>
      </div>
    </div>
  )
}
