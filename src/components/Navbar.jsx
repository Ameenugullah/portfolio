import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { HiSun, HiMoon } from 'react-icons/hi2'
import { useTheme } from '../context/ThemeContext'

const LINKS = [
  { label: 'About',    to: 'about' },
  { label: 'Skills',   to: 'skills' },
  { label: 'AI Tools', to: 'ai-tools' },
  { label: 'Projects', to: 'projects' },
  { label: 'Contact',  to: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-white/80 dark:bg-[#080A12]/85 backdrop-blur-2xl border-b border-ink-100/60 dark:border-white/[0.06] shadow-sm shadow-black/[0.05]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="wrap flex items-center justify-between">
          {/* Logo */}
          <Link to="hero" smooth duration={700} className="cursor-pointer">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-azure-600 to-violet-600 flex items-center justify-center shadow-md shadow-azure-600/30">
                <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                  <path d="M4 6.5 L9 10 L4 13.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M11 13.5 L17 13.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-display font-bold text-base text-ink-900 dark:text-white hidden sm:block tracking-tight">
                Gullah<span className="grad-text">.dev</span>
              </span>
            </motion.div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {LINKS.map(l => (
              <Link
                key={l.to} to={l.to} smooth duration={700} offset={-80} spy
                activeClass="!text-azure-600 dark:!text-azure-400 bg-azure-50 dark:bg-azure-600/10"
                className="px-4 py-2 rounded-lg text-sm font-medium font-body text-ink-500 dark:text-ink-300
                           hover:text-azure-600 dark:hover:text-azure-400
                           hover:bg-azure-50 dark:hover:bg-azure-600/10
                           transition-all duration-150 cursor-pointer"
              >{l.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <motion.button
              whileTap={{ scale: 0.88, rotate: 15 }}
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-xl text-ink-500 dark:text-ink-400
                         hover:bg-ink-100/70 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDark
                ? <HiSun className="w-5 h-5 text-amber-400" />
                : <HiMoon className="w-5 h-5" />
              }
            </motion.button>

            {/* Hire me */}
            <Link to="contact" smooth duration={700} offset={-80} className="hidden md:block cursor-pointer">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="btn-primary text-xs px-5 py-2">
                Hire Me
              </motion.button>
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen(o => !o)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-ink-600 dark:text-ink-300 hover:bg-ink-100/70 dark:hover:bg-white/10 transition-colors"
            >
              {open ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[62px] left-4 right-4 z-40 glass p-3 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {LINKS.map(l => (
                <Link
                  key={l.to} to={l.to} smooth duration={700} offset={-80}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-medium font-body text-ink-700 dark:text-ink-200
                             hover:text-azure-600 dark:hover:text-azure-400
                             hover:bg-azure-50 dark:hover:bg-azure-600/10
                             transition-all cursor-pointer"
                >{l.label}</Link>
              ))}
              <div className="pt-2 mt-1 border-t border-ink-100/60 dark:border-white/[0.06]">
                <Link to="contact" smooth duration={700} onClick={() => setOpen(false)}>
                  <button className="w-full btn-primary justify-center">Hire Me</button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
