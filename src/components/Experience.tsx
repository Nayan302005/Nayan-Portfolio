import { motion } from 'framer-motion'
import { Briefcase, ExternalLink, Github, Award } from 'lucide-react'
import { experience, type ExperienceItem } from '@/data/content'
import SectionHeading from './SectionHeading'

const typeStyles: Record<ExperienceItem['type'], string> = {
  Internship:
    'bg-brand-primary/10 text-brand-primary dark:text-brand-accent',
}

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-0 bg-mesh-light opacity-60" />

      <div className="section-shell relative">
        <SectionHeading eyebrow="Experience" title="Where I've worked" />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Timeline line */}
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
                {/* Timeline icon */}
                <span className="absolute left-0 top-1 hidden h-10 w-10 place-items-center rounded-xl bg-surface shadow-soft ring-1 ring-line dark:bg-surface-dark dark:ring-line-dark sm:grid">
                  <Briefcase
                    size={16}
                    className="text-brand-primary dark:text-brand-accent"
                  />
                </span>

                {/* Experience card */}
                <div className="rounded-xl2 border border-line bg-white/70 p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-soft-lg dark:border-line-dark dark:bg-white/5">

                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4">

                    {/* Company logo + company information */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-auto object-contain flex-none items-center justify-center rounded-xl border border-line bg-white p-2 shadow-sm dark:border-line-dark">
                        <img
                          src={item.logo}
                          alt={`${item.role} logo`}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div>
                        <h3 className="text-lg font-bold">
                          {item.role}
                        </h3>

                        <p className="mt-0.5 text-sm font-medium text-ink-muted dark:text-ink-soft">
                          {item.org}
                        </p>
                      </div>
                    </div>

                    {/* Internship type + date */}
                    <div className="flex flex-col items-end gap-1.5">
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${typeStyles[item.type]}`}
                      >
                        {item.type}
                      </span>

                      <span className="font-mono text-xs text-ink-soft">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {/* Experience points */}
                  <ul className="mt-5 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-sm leading-relaxed text-ink-muted dark:text-ink-soft"
                      >
                        <span className="mt-2 h-1 w-1 flex-none rounded-full bg-brand-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action buttons */}
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5 dark:border-line-dark">

                    {/* Certificate */}
                    <a
                      href={item.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-lg border border-brand-primary/30 bg-brand-primary/5 px-4 py-2 text-sm font-medium text-brand-primary transition-all hover:-translate-y-0.5 hover:bg-brand-primary/10 dark:text-brand-accent"
                    >
                      <Award size={16} />

                      View Certificate

                      <ExternalLink
                        size={13}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>

                    {/* GitHub */}
                    {item.github.map((link) => (
                      <a
                        key={link}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-brand-primary/40 hover:bg-brand-primary/5 dark:border-line-dark dark:text-ink-inverted"
                      >
                        <Github size={16} />

                        View Project

                        <ExternalLink
                          size={13}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    ))}

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}