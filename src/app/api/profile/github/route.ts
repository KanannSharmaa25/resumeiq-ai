import { NextRequest, NextResponse } from 'next/server'

function parseGitHubUsername(url: string) {
  const match = url.match(/github\.com\/(?:www\.)?([a-zA-Z0-9_-]+)/i)
  return match ? match[1] : null
}

function calculatePortfolioStrength(stats: {
  stars: number
  forks: number
  repoCount: number
  activeRepoCount: number
  languageCount: number
}) {
  const starScore = Math.min(30, Math.round(Math.log10(stats.stars + 1) * 10))
  const forksScore = Math.min(20, Math.round(Math.log10(stats.forks + 1) * 7))
  const repoScore = Math.min(15, stats.repoCount * 2)
  const activeScore = Math.min(20, Math.round(stats.activeRepoCount * 4))
  const languageScore = Math.min(15, stats.languageCount * 3)
  return Math.min(100, starScore + forksScore + repoScore + activeScore + languageScore)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { githubUrl } = body

    if (!githubUrl) {
      return NextResponse.json({ error: 'GitHub profile URL is required' }, { status: 400 })
    }

    const username = parseGitHubUsername(githubUrl)
    if (!username) {
      return NextResponse.json({ error: 'Invalid GitHub profile URL' }, { status: 400 })
    }

    const userResponse = await fetch(`https://api.github.com/users/${username}`)
    if (!userResponse.ok) {
      return NextResponse.json({ error: 'GitHub profile not found' }, { status: 404 })
    }

    const user = await userResponse.json()
    const repoResponse = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`)
    if (!repoResponse.ok) {
      return NextResponse.json({ error: 'Unable to fetch GitHub repositories' }, { status: 500 })
    }

    const repos = await repoResponse.json()
    const stars = repos.reduce((sum: number, repo: any) => sum + (repo.stargazers_count || 0), 0)
    const forks = repos.reduce((sum: number, repo: any) => sum + (repo.forks_count || 0), 0)
    const repoCount = repos.length
    const activeRepoCount = repos.filter((repo: any) => {
      const pushedAt = new Date(repo.pushed_at || '')
      const cutoff = new Date()
      cutoff.setMonth(cutoff.getMonth() - 6)
      return pushedAt > cutoff
    }).length
    const languages = Array.from(new Set(repos.map((repo: any) => repo.language).filter(Boolean)))

    const portfolioStrength = calculatePortfolioStrength({
      stars,
      forks,
      repoCount,
      activeRepoCount,
      languageCount: languages.length
    })

    const topRepositories = repos
      .sort((a: any, b: any) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
      .slice(0, 4)
      .map((repo: any) => ({
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        language: repo.language,
        url: repo.html_url
      }))

    const recommendations = [] as string[]
    if (repoCount < 4) {
      recommendations.push('Add more public repositories to demonstrate consistency and breadth.')
    }
    if (activeRepoCount < Math.max(1, Math.round(repoCount / 3))) {
      recommendations.push('Increase recent GitHub activity to show ongoing development momentum.')
    }
    if (languages.length < 3) {
      recommendations.push('Showcase more varied technologies to highlight framework and language diversity.')
    }
    if (stars < 10) {
      recommendations.push('Create one or two standout repositories with strong README documentation to attract attention.')
    }
    if (recommendations.length === 0) {
      recommendations.push('Your GitHub profile is well-positioned, with solid activity and repository strength.')
    }

    const summary = `This developer portfolio analysis measures your public GitHub activity, repository quality, and project visibility. It highlights top repositories, overall strength, and areas to improve for stronger recruiter and hiring manager appeal.`

    return NextResponse.json({
      success: true,
      report: {
        profileUrl: githubUrl,
        displayName: user.name || username,
        username,
        portfolioStrength,
        totalStars: stars,
        totalForks: forks,
        repoCount,
        activeRepos: activeRepoCount,
        languagesUsed: languages,
        topRepositories,
        recommendations,
        summary
      }
    })
  } catch (error) {
    console.error('GitHub profile analysis error:', error)
    return NextResponse.json({ error: 'Failed to analyze GitHub profile' }, { status: 500 })
  }
}
