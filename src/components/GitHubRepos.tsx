import { motion } from 'framer-motion'
import { GitFork, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '@/data/content'

type Repo = {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
}

export default function GitHubRepos() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    let cancelled = false

    fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=6`)
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API error')
        return res.json()
      })
      .then((data: Repo[]) => {
        if (!cancelled) {
          setRepos(data)
          setStatus('ready')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [])

  if (status === 'error') return null

  return (
    <div className="mt-16">
      <h3 className="mb-6 text-center text-sm font-semibold uppercase tracking-wide text-ink-muted dark:text-ink-soft">
        Latest from GitHub
      </h3>

      {status === 'loading' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-xl2 border border-line bg-line/30 dark:border-line-dark" />
          ))}
        </div>
      )}

      {status === 'ready' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl2 border border-line bg-white/60 p-5 text-sm shadow-soft transition-all hover:-translate-y-1 hover:shadow-soft-lg dark:border-line-dark dark:bg-white/5"
            >
              <p className="truncate font-mono font-semibold text-ink dark:text-ink-inverted">{repo.name}</p>
              <p className="mt-1.5 line-clamp-2 text-xs text-ink-muted dark:text-ink-soft">
                {repo.description ?? 'No description provided.'}
              </p>
              <div className="mt-3 flex items-center gap-4 text-xs text-ink-soft">
                {repo.language && <span>{repo.language}</span>}
                <span className="flex items-center gap-1">
                  <Star size={12} /> {repo.stargazers_count}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork size={12} /> {repo.forks_count}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </div>
  )
}
