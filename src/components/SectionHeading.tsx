import { motion } from 'framer-motion'

export default function SectionHeading({
  eyebrow,
  title,
  align = 'center',
}: {
  eyebrow: string
  title: string
  align?: 'center' | 'left'
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={align === 'center' ? 'text-center' : 'text-left'}
    >
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
    </motion.div>
  )
}
