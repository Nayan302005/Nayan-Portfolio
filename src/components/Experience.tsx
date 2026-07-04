import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience, type ExperienceItem } from '@/data/content'
import SectionHeading from './SectionHeading'

const typeStyles: Record<ExperienceItem['type'], string> = {
  Internship: 'bg-brand-primary/10 text-brand-primary dark:text-brand-accent',
}

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-0 bg-mesh-light opacity-60" />
      <div className="section-shell relative">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-line dark:bg-line-dark sm:block" />

          <div className="space-y-6">
            {experience.map((item, i) => (
              <motion.div
                key={item.role + item.org}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative sm:pl-16"
              >
                <span className="absolute left-0 top-1 hidden h-10 w-10 place-items-center rounded-xl bg-surface shadow-soft ring-1 ring-line dark:bg-surface-dark dark:ring-line-dark sm:grid">
                  <Briefcase size={16} className="text-brand-primary dark:text-brand-accent" />
                </span>

                <div className="rounded-xl2 border border-line bg-white/70 p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-soft-lg dark:border-line-dark dark:bg-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold">{item.role}</h3>
                      <p className="text-sm text-ink-muted dark:text-ink-soft">{item.org}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${typeStyles[item.type]}`}>
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-ink-soft">{item.period}</span>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-1.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm leading-relaxed text-ink-muted dark:text-ink-soft">
                        <span className="mt-2 h-1 w-1 flex-none rounded-full bg-brand-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
