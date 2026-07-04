import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/content'
import SectionHeading from './SectionHeading'

export default function Contact() {


  const links = [
    { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
    { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
    { label: 'GitHub', href: profile.github, Icon: Github },
    { label: 'Resume', href: profile.resumeUrl, Icon: Download },
  ]

  return (
    <section id="contact" className="section-shell py-28">
      <SectionHeading eyebrow="Contact" title="Let's build something with data" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-14 max-w-2xl rounded-xl2 border border-line bg-white/70 p-8 shadow-soft-lg backdrop-blur-xl dark:border-line-dark dark:bg-white/5 sm:p-10"
      >
       <div className="text-center">
        <h3 className="text-2xl font-semibold text-ink dark:text-ink-inverted">
          Let's Connect
        </h3>
        
      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-ink-muted dark:text-ink-soft">
        I'm actively seeking Data Analyst, Business Intelligence, and Data Visualization opportunities. Whether you have a job opportunity, internship, or simply want to connect, I'd love to hear from you.
      </p>
      </div>

        

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-line pt-8 dark:border-line-dark">
          {links.map(({ label, href, Icon }) => (
            <a
                key={label}
                href={href}
                target={label !== 'Resume' && href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                download={label === 'Resume'}
              data-cursor-hover
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary hover:shadow-glow dark:border-line-dark dark:text-ink-inverted"
            >
              <Icon size={15} />
              {label}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
