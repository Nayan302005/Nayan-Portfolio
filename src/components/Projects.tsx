import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { projectFilters, projects, type ProjectStack } from '@/data/content'
import GitHubRepos from './GitHubRepos'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const [filter, setFilter] = useState<ProjectStack | 'All'>('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesFilter = filter === 'All' || p.stack.includes(filter)
      const matchesQuery = p.title.toLowerCase().includes(query.trim().toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [filter, query])

  return (
    <section id="projects" className="section-shell py-28">
      <SectionHeading eyebrow="Work" title="Featured projects" />

      <div className="mt-10 flex flex-col items-center gap-5">
        <div className="relative w-full max-w-sm">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-full border border-line bg-white/70 py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-brand-primary dark:border-line-dark dark:bg-white/5"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              data-cursor-hover
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-ink text-white dark:bg-white dark:text-ink'
                  : 'border border-line text-ink-muted hover:text-ink dark:border-line-dark dark:text-ink-soft dark:hover:text-ink-inverted'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="group flex flex-col rounded-xl2 border border-line bg-white/70 p-7 shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-soft-lg dark:border-line-dark dark:bg-white/5"
            >
              <div className="mb-5 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/10 via-brand-accent/10 to-transparent">
                <span className="font-mono text-4xl font-bold text-brand-primary/30 dark:text-brand-accent/30">
                  {project.title
                    .split(' ')
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join('')}
                </span>
              </div>

              <div className="mb-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-ink-muted dark:border-line-dark dark:text-ink-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted dark:text-ink-soft">
                {project.description}
              </p>
              <p className="mt-3 border-l-2 border-brand-accent/50 pl-3 text-xs text-ink-muted dark:text-ink-soft">
                {project.impact}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-hover
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink dark:border-line-dark dark:text-ink-inverted"
                >
                  <Github size={14} /> GitHub
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-hover
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-ink"
                  >
                    Live demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-sm text-ink-muted dark:text-ink-soft">
          No projects match “{query}”. Try a different search or filter.
        </p>
      )}

      <GitHubRepos />
    </section>
  )
}
