import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { HiArrowRight, HiArrowDown } from 'react-icons/hi2'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const ORBS = [
  { w:520, h:520, top:'-12%', left:'-10%', from:'from-azure-600/[0.13]', to:'to-violet-600/[0.10]', anim:'animate-float-slow' },
  { w:400, h:400, bottom:'-15%', right:'-8%', from:'from-violet-600/[0.12]', to:'to-azure-400/[0.08]', anim:'animate-float-med' },
  { w:260, h:260, top:'35%', right:'18%', from:'from-emerald-500/[0.10]', to:'to-azure-600/[0.08]', anim:'animate-float-fast' },
]

const CODE_LINES = [
  { indent: 0, text: 'const developer = {', color: 'text-violet-400' },
  { indent: 1, text: 'name: "Gullah Dev",', color: 'text-azure-400' },
  { indent: 1, text: 'stack: ["React","JS","CSS"],', color: 'text-emerald-400' },
  { indent: 1, text: 'passion: "clean UIs",', color: 'text-amber-400' },
  { indent: 1, text: 'available: true,', color: 'text-green-400' },
  { indent: 0, text: '}', color: 'text-violet-400' },
]

const TAGS = ['React.js', 'JavaScript', 'TailwindCSS', 'Framer Motion', 'Vite']

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-grid-subtle overflow-hidden pt-20">
      {/* Orbs */}
      {ORBS.map((o, i) => (
        <div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${o.from} ${o.to} blur-3xl pointer-events-none ${o.anim}`}
          style={{ width: o.w, height: o.h, top: o.top, left: o.left, bottom: o.bottom, right: o.right }}
        />
      ))}

      {/* Subtle radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(45,111,255,0.07),transparent)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(45,111,255,0.12),transparent)] pointer-events-none" />

      <div className="wrap relative z-10 py-16 lg:py-24 w-full">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 xl:gap-20 items-center">
          {/* ── Left column ── */}
          <div className="max-w-2xl">
            {/* Status */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass-sm mb-8"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium font-body text-ink-500 dark:text-ink-300 tracking-wide">
                Open to freelance &amp; full-time roles
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22,1,0.36,1] }}
              className="heading-xl mb-6"
            >
              Front-End
              <br />
              <span className="grad-text">Web Developer</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22,1,0.36,1] }}
              className="body-lg max-w-xl mb-10"
            >
              I build <span className="font-medium text-ink-800 dark:text-ink-100">modern, responsive,</span>{' '}
              and <span className="font-medium text-ink-800 dark:text-ink-100">high-performance</span> websites
              using JavaScript and React — turning ideas into polished, user-centric digital products.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Link to="projects" smooth duration={750} offset={-80}>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  className="btn-primary text-sm px-8 py-3.5">
                  View My Projects <HiArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <Link to="contact" smooth duration={750} offset={-80}>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  className="btn-ghost text-sm px-8 py-3.5">
                  Hire Me
                </motion.button>
              </Link>
            </motion.div>

            {/* Tech chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.46, duration: 0.6 }}
              className="flex flex-wrap gap-2 mb-10"
            >
              {TAGS.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.07 }}
                  className="chip bg-white/80 dark:bg-white/[0.05] border border-ink-200/60 dark:border-white/[0.08] text-ink-500 dark:text-ink-300"
                >{t}</motion.span>
              ))}
            </motion.div>

            {/* Social + divider */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-4"
            >
              {[
                { Icon: FaGithub,   href: 'https://github.com',   label: 'GitHub' },
                { Icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { Icon: FaTwitter,  href: 'https://twitter.com',  label: 'Twitter' },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl glass-sm
                             text-ink-400 dark:text-ink-400
                             hover:text-azure-600 dark:hover:text-azure-400
                             hover:scale-110 transition-all duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
              <div className="h-6 w-px bg-ink-200/60 dark:bg-white/[0.08] mx-1" />
              <span className="text-xs font-body text-ink-400 dark:text-ink-500">Based in Kano, Nigeria 🇳🇬</span>
            </motion.div>
          </div>

          {/* ── Right column – code card ── */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22,1,0.36,1] }}
            className="hidden lg:block"
          >
            <div className="glass w-72 xl:w-80 overflow-hidden">
              {/* Window chrome */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/60 dark:border-white/[0.06] bg-ink-50/50 dark:bg-white/[0.02]">
                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                <span className="ml-3 text-[10px] font-body text-ink-400 dark:text-ink-500 tracking-wider">developer.js</span>
              </div>
              {/* Code */}
              <div className="p-5 font-mono text-xs leading-6">
                {CODE_LINES.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    className={`${line.color}`}
                    style={{ paddingLeft: line.indent * 16 }}
                  >
                    {line.text}
                  </motion.div>
                ))}
              </div>
              {/* Cursor blink */}
              <div className="px-5 pb-5 -mt-1">
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1.1, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-azure-500 rounded-sm"
                />
              </div>
            </div>

            {/* Floating stat badges */}
            {[
              { label: '20+ Projects', sub: 'delivered', top: '-18px', right: '-22px', delay: 1.0 },
              { label: '5 AI Tools',   sub: 'integrated', bottom: '-18px', left: '-22px', delay: 1.2 },
            ].map(({ label, sub, delay, ...pos }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay, type: 'spring', stiffness: 200 }}
                className="absolute glass-sm px-4 py-2.5 flex items-center gap-2.5"
                style={pos}
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-br from-azure-500 to-violet-500" />
                <div>
                  <p className="text-xs font-semibold font-body text-ink-800 dark:text-ink-100 leading-tight">{label}</p>
                  <p className="text-[10px] text-ink-400 dark:text-ink-500 font-body">{sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-body text-ink-400 dark:text-ink-500 uppercase tracking-[0.16em]">Scroll</span>
        <motion.div animate={{ y: [0,7,0] }} transition={{ duration: 1.6, repeat: Infinity }}
          className="w-7 h-7 glass-sm flex items-center justify-center rounded-full">
          <HiArrowDown className="w-3.5 h-3.5 text-ink-400 dark:text-ink-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}
