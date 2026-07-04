import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, BarChart3, Code2, Database, Download } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { heroWords, profile } from '@/data/content'

function TypingWord() {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = heroWords[index]
    const speed = deleting ? 45 : 90
    const pause = 1200

    if (!deleting && subIndex === word.length) {
      const t = setTimeout(() => setDeleting(true), pause)
      return () => clearTimeout(t)
    }
    if (deleting && subIndex === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % heroWords.length)
      return
    }

    const t = setTimeout(() => setSubIndex((s) => s + (deleting ? -1 : 1)), speed)
    return () => clearTimeout(t)
  }, [subIndex, deleting, index])

  return (
    <span className="font-mono text-brand-primary dark:text-brand-accent">
      {heroWords[index].slice(0, subIndex)}
      <span className="animate-pulse">|</span>
    </span>
  )
}

const icons = { chart: BarChart3, database: Database, layout: Code2 }

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 140])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const cards = [
    { key: 'analytics', label: 'Analytics', Icon: icons.chart },
    { key: 'database', label: 'Database', Icon: icons.database },
    { key: 'dashboard', label: 'Dashboard', Icon: icons.layout },
  ]

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* background grid */}
      <div className="absolute inset-0 bg-grid-faint bg-[length:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,black,transparent)]" />

      {/* gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-72 w-72 animate-blob rounded-full bg-brand-accent/25 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 animate-blob rounded-full bg-brand-primary/20 blur-3xl [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 animate-blob rounded-full bg-brand-deep/15 blur-3xl [animation-delay:4s]" />
      </div>

      {/* floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-brand-primary/40"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
            animate={{ y: [0, -18, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>

      <motion.div style={{ y, opacity }} className="section-shell relative w-full py-10 text-center">
        {/* floating stat cards */}
        <div className="mx-auto mb-10 flex max-w-md items-center justify-center gap-4">
          {cards.map(({ key, label, Icon }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * i, duration: 0.6, ease: 'easeOut' }}
              className="animate-float"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <div className="glass flex h-20 w-20 flex-col items-center justify-center gap-1.5 rounded-2xl shadow-soft sm:h-24 sm:w-24">
                <Icon size={22} className="text-brand-primary dark:text-brand-accent" />
                <span className="font-mono text-[10px] uppercase tracking-wide text-ink-muted dark:text-ink-soft">
                  {label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="eyebrow mb-4"
        >
          Data Analyst · {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
          className="text-balance mx-auto max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Turning Data Into
          <br />
          <span className="gradient-text">Business Intelligence</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="text-balance mx-auto mt-6 max-w-2xl text-lg text-ink-muted dark:text-ink-soft"
        >
          I specialize in SQL, Python, Excel and Power BI to transform raw business data into
          actionable insights, interactive dashboards and data-driven decisions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-4 h-6 font-mono text-sm text-ink-muted dark:text-ink-soft"
        >
          Currently exploring: <TypingWord />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            data-cursor-hover
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-soft-lg transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-ink"
          >
            View Projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={profile.resumeUrl}
            download
            data-cursor-hover
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-6 py-3 text-sm font-semibold text-ink backdrop-blur transition-colors hover:border-brand-primary hover:text-brand-primary dark:border-line-dark dark:bg-white/5 dark:text-ink-inverted"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        {/* signature: a hairline chart that draws itself under the CTAs */}
        <motion.svg
          viewBox="0 0 600 80"
          className="mx-auto mt-14 h-16 w-full max-w-lg opacity-70"
          initial="hidden"
          animate="visible"
        >
          <motion.path
            d="M0 60 L60 45 L120 52 L180 28 L240 36 L300 14 L360 22 L420 8 L480 18 L540 4 L600 12"
            fill="none"
            stroke="url(#heroLineGradient)"
            strokeWidth={2}
            strokeLinecap="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: { pathLength: 1, opacity: 1, transition: { duration: 1.6, delay: 0.9, ease: 'easeInOut' } },
            }}
          />
          <defs>
            <linearGradient id="heroLineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0891B2" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </motion.svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex h-9 w-6 items-start justify-center rounded-full border border-line p-1.5 dark:border-line-dark"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary dark:bg-brand-accent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
