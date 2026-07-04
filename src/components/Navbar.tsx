import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks, profile } from '@/data/content'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useTheme } from '@/hooks/useTheme'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const activeId = useActiveSection(navLinks.map((l) => l.href.replace('#', '')))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line/70 bg-surface/75 backdrop-blur-xl dark:border-line-dark/70 dark:bg-surface-dark/75'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#home" className="font-mono text-sm font-semibold tracking-tight" data-cursor-hover>
          {profile.name}
          <span className="text-ink-muted dark:text-ink-soft"> · {profile.role}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = activeId === id
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  data-cursor-hover
                  className={`relative block px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? 'text-ink dark:text-ink-inverted'
                      : 'text-ink-muted hover:text-ink dark:text-ink-soft dark:hover:text-ink-inverted'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-4 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-brand-primary to-brand-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            data-cursor-hover
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted transition-colors hover:text-ink dark:border-line-dark dark:text-ink-soft dark:hover:text-ink-inverted"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={profile.resumeUrl}
            download
            data-cursor-hover
            className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-ink sm:inline-block"
          >
            Resume
          </a>

          <button
            aria-label="Open menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink dark:border-line-dark dark:text-ink-inverted md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-line bg-surface/95 backdrop-blur-xl dark:border-line-dark dark:bg-surface-dark/95 md:hidden"
          >
            <ul className="section-shell flex flex-col py-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-sm text-ink-muted transition-colors hover:text-ink dark:text-ink-soft dark:hover:text-ink-inverted"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="py-3">
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-block rounded-full bg-ink px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-ink"
                >
                  Download resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
