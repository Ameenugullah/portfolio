import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import {
  HiArrowTopRightOnSquare, HiArrowRight, HiChevronDown,
  HiCheckCircle
} from 'react-icons/hi2'
import {
  SiReact, SiTailwindcss, SiJavascript, SiVite,
  SiCss3, SiHtml5
} from 'react-icons/si'
import SectionHeader from '../components/SectionHeader'
import FadeIn from '../components/FadeIn'

/* ─── Tech icon registry ─────────────────────────────────────────── */
const TECH_MAP = {
  'React':         { icon: SiReact,        color: '#61DAFB' },
  'React.js':      { icon: SiReact,        color: '#61DAFB' },
  'TailwindCSS':   { icon: SiTailwindcss,  color: '#06B6D4' },
  'JavaScript':    { icon: SiJavascript,   color: '#F7DF1E' },
  'Vite':          { icon: SiVite,         color: '#646CFF' },
  'CSS3':          { icon: SiCss3,         color: '#264DE4' },
  'HTML5':         { icon: SiHtml5,        color: '#E34F26' },
  'Framer Motion': { icon: null,           color: '#EF0477' },
  'Chart.js':      { icon: null,           color: '#FF6384' },
  'React Router':  { icon: null,           color: '#CA4245' },
  'Recharts':      { icon: null,           color: '#22c55e' },
  'Paystack':      { icon: null,           color: '#00C3F7' },
  'Context API':   { icon: null,           color: '#61DAFB' },
}

/* ─── Project data ───────────────────────────────────────────────── */
const PROJECTS = [
  {
    title: 'Aminci SaaS Dashboard',
    sub: 'Enterprise Admin Platform',
    shortDesc:
      'A production-ready, enterprise-grade SaaS admin dashboard with 8 fully functional pages, real-time charts, user management, and a polished dark/light design system.',
    fullDesc:
      'Aminci is a complete admin platform built for SaaS businesses. It ships with animated KPI cards, Recharts-powered data visualisations (area, bar, pie, line), a full CRUD user management table with multi-filter search, transaction history with CSV export, and a settings panel covering profile, 2FA, theme, and notifications — all wrapped in smooth Framer Motion page transitions.',
    techs: ['React', 'Vite', 'TailwindCSS', 'Framer Motion', 'Recharts', 'React Router'],
    features: [
      'Login & Register with animated validation and demo credentials',
      'KPI dashboard with 4 chart types powered by Recharts',
      'Full CRUD User Management — search, filter, add/edit/delete modals',
      'Transactions table with CSV export and status badges',
      'Tabbed Settings — Profile, 2FA, Notifications, Appearance',
      'Persistent Dark / Light mode with system-preference detection',
    ],
    grad: 'from-[#1a3a8f] via-[#2D6FFF] to-[#7C4DFF]',
    iconEmoji: '📊',
    iconBg: 'from-blue-900/40 to-violet-700/40',
    tag: 'SaaS Dashboard',
    tagStyle: 'bg-azure-50/80 dark:bg-azure-600/20 text-azure-700 dark:text-azure-300',
    featured: true,
    github: 'https://github.com/Ameenugullah/saas-dashboard',
    demo: 'https://saas-dashboard-seven-roan.vercel.app',
  },
  {
    title: 'NowPay Wallet v3',
    sub: 'Fintech Digital Wallet',
    shortDesc:
      'A modern Nigerian fintech wallet app with Paystack/Flutterwave integration, real-time balance, QR code generation, and an analytics dashboard.',
    fullDesc:
      'NowPay v3 is a fully functional digital wallet tailored for Nigeria. Users can send money to pre-loaded recipients across 16 Nigerian banks or add new recipients inline, track transaction history with type filters, view spending analytics via Chart.js, generate QR codes for receiving funds, and convert between NGN and USD live — all backed by a robust Context API state layer.',
    techs: ['React', 'Vite', 'TailwindCSS', 'Chart.js', 'Paystack', 'Context API'],
    features: [
      'Send money with 16 Nigerian bank dropdown + new recipient form',
      'Live NGN ↔ USD currency converter built-in',
      'QR code generator using Canvas API with NowPay branding',
      'Analytics Chart (Week / Month / Year) via Chart.js',
      'Filterable transaction history — Credits, Debits, Pending, Failed',
      'Multi-gateway API Key Manager (Paystack, Flutterwave, PayPal)',
    ],
    grad: 'from-[#070B14] via-[#1a3060] to-[#4E7CF6]',
    iconEmoji: '💸',
    iconBg: 'from-slate-900/60 to-blue-700/40',
    tag: 'Fintech',
    tagStyle: 'bg-sky-50/80 dark:bg-sky-600/20 text-sky-700 dark:text-sky-300',
    featured: false,
    github: 'https://github.com/Ameenugullah/nowpay-final-version',
    demo: 'https://nowpay-v3.vercel.app',
  },
  {
    title: 'Nura Bahar Boutique',
    sub: 'Nigerian Fashion E-Commerce',
    shortDesc:
      'A full-stack e-commerce store for a real Nigerian women's fashion brand — complete with product catalog, cart, Paystack checkout, and an admin orders dashboard.',
    fullDesc:
      'Built for Nura Bahar Nigeria (nura_bahar.ng), this app features a complete storefront with real product images cleaned from the brand\'s Instagram, ₦ pricing, a 2-step Paystack checkout, and a WhatsApp-based returns FAQ. The admin dashboard includes real-time order notifications with a notification bell, a full orders table with search/filter, and status management — all styled to match the brand\'s blush-and-cream aesthetic.',
    techs: ['React', 'Vite', 'TailwindCSS', 'Framer Motion', 'React Router', 'Paystack'],
    features: [
      'Product catalog with category filters, price range, and search',
      '2-step Paystack checkout with Nigeria-localised shipping form',
      'Persistent shopping cart with free-delivery threshold indicator',
      'Admin dashboard with real-time order notifications + bell badge',
      'Full order management — search, filter, status updates',
      'Product detail pages with image gallery and size/colour selector',
    ],
    grad: 'from-[#7a1f2e] via-[#E8A8A8] to-[#f9d4d4]',
    iconEmoji: '👗',
    iconBg: 'from-rose-900/40 to-pink-400/30',
    tag: 'E-Commerce',
    tagStyle: 'bg-rose-50/80 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300',
    featured: false,
    github: 'https://github.com/Ameenugullah/femme-boutique',
    demo: 'https://femme-boutique-beta.vercel.app',
  },
  {
    title: 'Paystack Wallet Demo',
    sub: 'Payment Integration Showcase',
    shortDesc:
      'A clean wallet UI built to showcase Paystack payment gateway integration — fund your wallet, view balance, and complete real test transactions.',
    fullDesc:
      'This project demonstrates a complete Paystack payment integration with a wallet interface. It covers the full payment lifecycle: initialising a transaction, redirecting to Paystack\'s hosted checkout, verifying the callback, and updating the wallet balance — all without a backend framework, using vanilla JavaScript with clean CSS custom properties for theming.',
    techs: ['JavaScript', 'CSS3', 'HTML5', 'Paystack'],
    features: [
      'Full Paystack inline payment flow — fund wallet with real test keys',
      'Wallet balance display with fund/withdraw actions',
      'Transaction reference generation and verification',
      'Clean CSS custom-property theming (light & dark)',
      'Zero-dependency vanilla JS — no build tools required',
      'Mobile-responsive layout with CSS Grid & Flexbox',
    ],
    grad: 'from-[#064e3b] via-[#059669] to-[#34d399]',
    iconEmoji: '🔐',
    iconBg: 'from-emerald-900/40 to-emerald-500/30',
    tag: 'Fintech',
    tagStyle: 'bg-emerald-50/80 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300',
    featured: false,
    github: 'https://github.com/Ameenugullah/New-Wallet',
    demo: 'https://6999aa3e94508c6f6a40b3f2--capable-dieffenbachia-23f40e.netlify.app/',
  },
]

/* ─── Single card ────────────────────────────────────────────────── */
function ProjectCard({ p, i }) {
  const [featuresOpen, setFeaturesOpen] = useState(false)

  return (
    <FadeIn delay={i * 0.1}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        className="glass flex flex-col overflow-hidden h-full group"
      >
        {/* ── Thumbnail ── */}
        <div className={`relative h-52 bg-gradient-to-br ${p.grad} overflow-hidden flex-shrink-0`}>
          {/* Grid texture */}
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />
          {/* Radial glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_80%,rgba(0,0,0,0.35),transparent)]" />

          {/* Central icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${p.iconBg}
                          backdrop-blur-md border border-white/20 flex items-center justify-center
                          shadow-xl group-hover:scale-110 transition-transform duration-500`}
            >
              <span className="text-3xl leading-none" role="img" aria-label={p.title}>
                {p.iconEmoji}
              </span>
            </div>
          </div>

          {/* Badges */}
          <span
            className="absolute top-3.5 left-3.5 chip bg-white/20 backdrop-blur-sm text-white border border-white/25 text-[10px]"
          >
            {p.tag}
          </span>
          {p.featured && (
            <span className="absolute top-3.5 right-3.5 chip bg-amber-400/90 text-amber-900 text-[10px] font-semibold">
              ⭐ Featured
            </span>
          )}

          {/* Hover dim */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/12 transition-colors duration-300" />
        </div>

        {/* ── Body ── */}
        <div className="p-6 flex flex-col gap-4 flex-1">
          {/* Header */}
          <div>
            <p className="text-[11px] font-semibold font-body text-azure-600 dark:text-azure-400 uppercase tracking-wider mb-1">
              {p.sub}
            </p>
            <h3 className="font-display font-bold text-xl text-ink-900 dark:text-white mb-2 leading-tight">
              {p.title}
            </h3>
            <p className="body-sm text-[13px] leading-relaxed">{p.shortDesc}</p>
          </div>

          {/* Tech stack chips */}
          <div className="flex flex-wrap gap-1.5">
            {p.techs.map(t => {
              const td = TECH_MAP[t]
              return (
                <div
                  key={t}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                             bg-ink-50/80 dark:bg-white/[0.05]
                             border border-ink-200/60 dark:border-white/[0.07]"
                >
                  {td?.icon && (
                    <td.icon className="w-3 h-3 flex-shrink-0" style={{ color: td.color }} />
                  )}
                  {!td?.icon && td && (
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: td.color }}
                    />
                  )}
                  <span className="text-[11px] font-medium font-body text-ink-600 dark:text-ink-300">
                    {t}
                  </span>
                </div>
              )
            })}
          </div>

          {/* ── Key Features collapsible ── */}
          <div className="border border-ink-100/80 dark:border-white/[0.07] rounded-xl overflow-hidden">
            <button
              onClick={() => setFeaturesOpen(o => !o)}
              className="w-full flex items-center justify-between px-4 py-3
                         bg-ink-50/60 dark:bg-white/[0.03]
                         hover:bg-ink-100/60 dark:hover:bg-white/[0.06]
                         transition-colors duration-150"
              aria-expanded={featuresOpen}
            >
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-azure-500 to-violet-500" />
                <span className="text-[11px] font-semibold font-body text-ink-600 dark:text-ink-300 uppercase tracking-[0.08em]">
                  Key Features
                </span>
              </div>
              <motion.div
                animate={{ rotate: featuresOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <HiChevronDown className="w-4 h-4 text-ink-400 dark:text-ink-500" />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {featuresOpen && (
                <motion.div
                  key="features"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="px-4 py-3 flex flex-col gap-2">
                    {p.features.map((f, fi) => (
                      <motion.li
                        key={fi}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: fi * 0.045 }}
                        className="flex items-start gap-2.5"
                      >
                        <HiCheckCircle className="w-3.5 h-3.5 text-azure-500 dark:text-azure-400 flex-shrink-0 mt-[2px]" />
                        <span className="text-[12px] font-body text-ink-600 dark:text-ink-300 leading-relaxed">
                          {f}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── CTA buttons ── */}
          <div className="flex gap-3 mt-auto">
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                         border border-ink-200/80 dark:border-white/[0.08]
                         text-ink-600 dark:text-ink-300
                         hover:bg-ink-50 dark:hover:bg-white/5
                         hover:border-ink-300 dark:hover:border-white/20
                         transition-all duration-200 text-xs font-semibold font-body"
            >
              <FaGithub className="w-3.5 h-3.5" />
              View Code
            </a>
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                         bg-gradient-to-r from-azure-600 to-violet-600
                         text-white
                         hover:opacity-90 hover:shadow-md hover:shadow-azure-600/20
                         transition-all duration-200 text-xs font-semibold font-body"
            >
              <HiArrowTopRightOnSquare className="w-3.5 h-3.5" />
              Live Demo
            </a>
          </div>
        </div>
      </motion.div>
    </FadeIn>
  )
}

/* ─── Section ────────────────────────────────────────────────────── */
export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-azure-600/[0.05] dark:bg-azure-600/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-600/[0.04] dark:bg-violet-600/[0.07] rounded-full blur-3xl pointer-events-none" />

      <div className="wrap">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-14">
          <div>
            <div className="section-eyebrow">
              <div className="eyebrow-line" />
              <span className="eyebrow-text">Featured Work</span>
            </div>
            <h2 className="heading-lg">
              Projects I've <span className="grad-text">Built</span>
            </h2>
          </div>
          <a
            href="https://github.com/Ameenugullah"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium font-body
                       text-azure-600 dark:text-azure-400
                       hover:gap-3 transition-all whitespace-nowrap self-start sm:self-auto pb-2"
          >
            View all on GitHub <HiArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Project grid — 2 columns on desktop for 4 cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <FadeIn delay={0.3}>
          <div className="mt-14 glass p-7 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <p className="font-display font-bold text-lg text-ink-900 dark:text-white mb-1">
                Interested in working together?
              </p>
              <p className="body-sm text-[13px]">
                I'm available for freelance projects and full-time roles.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <a
                href="https://github.com/Ameenugullah"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-xs px-5 py-2.5 flex items-center gap-2"
              >
                <FaGithub className="w-4 h-4" /> GitHub Profile
              </a>
              <button
                onClick={() =>
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-primary text-xs px-5 py-2.5"
              >
                Hire Me
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
