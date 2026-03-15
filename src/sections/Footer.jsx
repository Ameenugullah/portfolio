import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { HiArrowUp } from 'react-icons/hi2'

const LINKS = ['About','Skills','AI Tools','Projects','Contact']
const LINK_IDS = { 'About':'about','Skills':'skills','AI Tools':'ai-tools','Projects':'projects','Contact':'contact' }

export default function Footer() {
  return (
    <footer className="relative bg-ink-900 dark:bg-[#04060E] overflow-hidden">
      {/* Top glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-azure-600/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-azure-600/[0.06] rounded-full blur-2xl pointer-events-none" />

      <div className="wrap py-14">
        <div className="grid sm:grid-cols-[1fr_auto] gap-10 items-start mb-12">
          {/* Brand */}
          <div>
            <Link to="hero" smooth duration={700} className="cursor-pointer inline-block mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-azure-600 to-violet-600 flex items-center justify-center">
                  <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                    <path d="M4 6.5 L9 10 L4 13.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M11 13.5 L17 13.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <span className="font-display font-bold text-base text-white tracking-tight">
                  Gullah<span className="bg-gradient-to-r from-azure-400 to-violet-400 bg-clip-text text-transparent">.dev</span>
                </span>
              </div>
            </Link>
            <p className="text-sm font-body text-ink-400 max-w-xs leading-relaxed">
              Building modern, responsive, and high-performance web experiences with React &amp; JavaScript.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-col gap-2">
            <p className="text-[10px] font-body uppercase tracking-[0.12em] text-ink-500 mb-1">Quick Links</p>
            {LINKS.map(l => (
              <Link key={l} to={LINK_IDS[l]} smooth duration={700} offset={-80}
                className="text-sm font-body text-ink-400 hover:text-azure-400 transition-colors cursor-pointer w-fit">
                {l}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-5">
          <p className="text-xs font-body text-ink-500 text-center sm:text-left">
            © {new Date().getFullYear()} Gullah Dev. Crafted with React, Vite &amp; ❤️
          </p>

          <div className="flex items-center gap-3">
            {[
              { Icon: FaGithub,   href:'https://github.com',   label:'GitHub' },
              { Icon: FaLinkedin, href:'https://linkedin.com', label:'LinkedIn' },
              { Icon: FaTwitter,  href:'https://twitter.com',  label:'Twitter' },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.05] border border-white/[0.07] text-ink-400 hover:text-azure-400 hover:bg-azure-600/10 hover:border-azure-600/30 hover:scale-110 transition-all">
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>

          {/* Back to top */}
          <Link to="hero" smooth duration={700}>
            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.92 }}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-br from-azure-600 to-violet-600 text-white shadow-md shadow-azure-600/20"
              aria-label="Back to top"
            >
              <HiArrowUp className="w-4 h-4" />
            </motion.button>
          </Link>
        </div>
      </div>
    </footer>
  )
}
