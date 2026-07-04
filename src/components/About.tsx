import { motion } from 'framer-motion'
import { aboutCards, stats } from '@/data/content'
import AnimatedCounter from './AnimatedCounter'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="section-shell py-28">
      <SectionHeading eyebrow="About" title="About me" />

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {aboutCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: i * 0.12, ease: 'easeOut' }}
            className="group rounded-xl2 border border-line bg-white/70 p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-soft-lg dark:border-line-dark dark:bg-white/5"
          >
            <span className="font-mono text-xs text-brand-primary dark:text-brand-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 text-xl font-bold">{card.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-ink-soft">{card.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="mt-16 grid grid-cols-2 gap-6 rounded-xl2 border border-line bg-gradient-to-br from-brand-primary/5 to-brand-accent/5 p-8 sm:grid-cols-4 dark:border-line-dark"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="text-3xl font-extrabold text-ink dark:text-ink-inverted sm:text-4xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-xs uppercase tracking-wide text-ink-muted dark:text-ink-soft">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
