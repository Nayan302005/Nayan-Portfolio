import { Github, Linkedin, Mail } from 'lucide-react'
import { footerLinks, profile } from '@/data/content'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10 dark:border-line-dark">
      <div className="section-shell flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <p className="font-mono text-sm text-ink-muted dark:text-ink-soft">
          © {new Date().getFullYear()} {profile.name}. Built with focus on impact.
        </p>

        <ul className="flex items-center gap-5 text-sm text-ink-muted dark:text-ink-soft">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-ink dark:hover:text-ink-inverted">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted transition-colors hover:text-ink dark:border-line-dark dark:text-ink-soft dark:hover:text-ink-inverted"
          >
            <Mail size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted transition-colors hover:text-ink dark:border-line-dark dark:text-ink-soft dark:hover:text-ink-inverted"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted transition-colors hover:text-ink dark:border-line-dark dark:text-ink-soft dark:hover:text-ink-inverted"
          >
            <Github size={15} />
          </a>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-ink-soft">Designed &amp; developed by {profile.name}.</p>
    </footer>
  )
}
