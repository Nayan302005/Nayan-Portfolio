import { motion, useScroll } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { useRef } from 'react'
import { education } from '@/data/content'
import SectionHeading from './SectionHeading'

export default function Education() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })

  return (
    <section id="education" className="section-shell py-28">
      <SectionHeading eyebrow="Education" title="Education & certifications" />

      <div ref={ref} className="relative mx-auto mt-16 max-w-2xl">
        <div className="absolute left-[19px] top-0 h-full w-px bg-line dark:bg-line-dark" />
        <motion.div
          style={{ scaleY: scrollYProgress, transformOrigin: 'top' }}
          className="absolute left-[19px] top-0 h-full w-px bg-gradient-to-b from-brand-primary to-brand-accent"
        />

        <div className="space-y-10">
          {education.map((item, i) => (
            <motion.div
              key={item.course}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative pl-14"
            >
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-xl bg-surface shadow-soft ring-1 ring-line dark:bg-surface-dark dark:ring-line-dark">
                <GraduationCap size={18} className="text-brand-primary dark:text-brand-accent" />
              </span>

              <div className="rounded-xl2 border border-line bg-white/60 p-5 shadow-soft dark:border-line-dark dark:bg-white/5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold">{item.course}</h3>
                  <span className="font-mono text-xs text-ink-soft">{item.year}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-brand-primary dark:text-brand-accent">
                  {item.institute}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-ink-soft">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
