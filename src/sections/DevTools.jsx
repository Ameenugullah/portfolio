import { motion } from 'framer-motion'
import { SiReplit, SiVisualstudiocode, SiGithub, SiVite } from 'react-icons/si'
import { HiHeart } from 'react-icons/hi2'
import SectionHeader from '../components/SectionHeader'
import FadeIn from '../components/FadeIn'

const TOOLS = [
  {
    name: 'VS Code', icon: SiVisualstudiocode, color: '#007ACC',
    bg: 'from-sky-50 to-blue-50 dark:from-sky-500/[0.08] dark:to-blue-500/[0.08]',
    border: 'border-sky-100 dark:border-sky-500/20', cat: 'Editor',
    desc: 'Primary code editor — powerful extensions, integrated Git, and a debugger that truly understands my projects.',
  },
  {
    name: 'GitHub', icon: SiGithub, color: '#171515',
    bg: 'from-slate-50 to-gray-100 dark:from-slate-500/[0.08] dark:to-gray-500/[0.08]',
    border: 'border-slate-200 dark:border-slate-500/20', cat: 'Version Control',
    desc: 'All my code lives here. From solo experiments to collaborative projects — GitHub keeps everything organized.',
  },
  {
    name: 'Vite', icon: SiVite, color: '#646CFF',
    bg: 'from-indigo-50 to-purple-50 dark:from-indigo-500/[0.08] dark:to-purple-500/[0.08]',
    border: 'border-indigo-100 dark:border-indigo-500/20', cat: 'Build Tool',
    desc: 'Lightning HMR and optimised production builds. My React projects start with Vite — always.',
  },
  {
    name: 'Replit', icon: SiReplit, color: '#F26207',
    bg: 'from-orange-50 to-amber-50 dark:from-orange-500/[0.08] dark:to-amber-500/[0.08]',
    border: 'border-orange-100 dark:border-orange-500/20', cat: 'Cloud IDE',
    desc: 'For quick prototypes, live pair-programming sessions, and sharing runnable code demos with clients.',
  },
  {
    name: 'Lovable', icon: HiHeart, color: '#E11D48',
    bg: 'from-rose-50 to-pink-50 dark:from-rose-500/[0.08] dark:to-pink-500/[0.08]',
    border: 'border-rose-100 dark:border-rose-500/20', cat: 'AI Builder',
    desc: 'AI-powered full-stack app builder. Perfect for rapid prototyping and shipping production apps fast.',
  },
]

export default function DevTools() {
  return (
    <section id="dev-tools" className="py-24 sm:py-32 bg-[#F0F4FF]/60 dark:bg-white/[0.015] relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/[0.05] dark:bg-emerald-500/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="wrap">
        <SectionHeader
          eyebrow="Dev Environment"
          title={<>Tools That Power My <span className="grad-text">Development</span></>}
          subtitle="My curated stack of editors, platforms, and utilities that keep my workflow sharp and productive."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOLS.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.09}>
              <motion.div
                whileHover={{ y: -7 }}
                className={`glass border ${t.border} p-7 flex flex-col gap-5 group h-full`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${t.bg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                    <t.icon className="w-7 h-7" style={{ color: t.color }} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-ink-900 dark:text-white">{t.name}</h3>
                    <span className="chip bg-ink-100/70 dark:bg-white/[0.05] text-ink-500 dark:text-ink-400 text-[10px] mt-0.5">{t.cat}</span>
                  </div>
                </div>
                <p className="body-sm flex-1">{t.desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
