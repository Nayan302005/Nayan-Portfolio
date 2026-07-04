import { motion } from 'framer-motion'
import { Brain, Code2, Database, Layers, LineChart } from 'lucide-react'
import { skillCategories } from '@/data/content'
import SectionHeading from './SectionHeading'

const iconMap = { code: Code2, library: Layers, chart: LineChart, database: Database, brain: Brain }

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-0 bg-mesh-light" />
      <div className="section-shell relative">
        <SectionHeading eyebrow="Skills" title="Skills & expertise" />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = iconMap[category.icon]
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: 'easeOut' }}
                className="group relative rounded-xl2 border border-line bg-white/60 p-6 shadow-soft backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent/60 hover:shadow-glow dark:border-line-dark dark:bg-white/5"
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 text-brand-primary dark:text-brand-accent"
                  >
                    <Icon size={20} />
                  </motion.div>
                  <h3 className="text-lg font-bold">{category.title}</h3>
                </div>

                <div className="mt-6 space-y-4">
                  {category.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-ink dark:text-ink-inverted">{skill.name}</span>
                        <span className="font-mono text-xs text-ink-muted dark:text-ink-soft">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-line dark:bg-line-dark">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-accent"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
