import { motion } from 'framer-motion'

import { SiHtml5, SiCss3, SiJavascript, SiReact, SiTailwindcss, SiGit, SiVite, SiGithub } from 'react-icons/si'
import { HiDevicePhoneMobile } from 'react-icons/hi2'
import SectionHeader from '../components/SectionHeader'

const SKILLS = [
  { name:'HTML5',             icon:SiHtml5,            color:'#E34F26', bg:'bg-orange-50 dark:bg-orange-500/10', border:'border-orange-100/80 dark:border-orange-500/20', level:95 },
  { name:'CSS3',              icon:SiCss3,             color:'#264DE4', bg:'bg-blue-50 dark:bg-blue-500/10',     border:'border-blue-100/80 dark:border-blue-500/20',   level:92 },
  { name:'JavaScript',        icon:SiJavascript,       color:'#F7DF1E', bg:'bg-yellow-50 dark:bg-yellow-500/10',border:'border-yellow-100/80 dark:border-yellow-500/20',level:88 },
  { name:'React.js',          icon:SiReact,            color:'#61DAFB', bg:'bg-cyan-50 dark:bg-cyan-500/10',     border:'border-cyan-100/80 dark:border-cyan-500/20',    level:85 },
  { name:'TailwindCSS',       icon:SiTailwindcss,      color:'#06B6D4', bg:'bg-teal-50 dark:bg-teal-500/10',    border:'border-teal-100/80 dark:border-teal-500/20',    level:90 },
  { name:'Responsive Design', icon:HiDevicePhoneMobile,color:'#7C4DFF', bg:'bg-violet-50 dark:bg-violet-500/10',border:'border-violet-100/80 dark:border-violet-500/20',level:93 },
  { name:'Git',               icon:SiGit,              color:'#F05032', bg:'bg-red-50 dark:bg-red-500/10',      border:'border-red-100/80 dark:border-red-500/20',      level:82 },
  { name:'GitHub',            icon:SiGithub,           color:'#0F172A', bg:'bg-slate-100 dark:bg-slate-500/10', border:'border-slate-200/80 dark:border-slate-500/20',  level:83 },
  { name:'Vite',              icon:SiVite,             color:'#646CFF', bg:'bg-indigo-50 dark:bg-indigo-500/10',border:'border-indigo-100/80 dark:border-indigo-500/20',level:88 },
]

function SkillCard({ s, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22,1,0.36,1] }}
      whileHover={{ y: -6, scale: 1.02 }}
      className={`glass border ${s.border} p-5 flex flex-col gap-4 cursor-default`}
    >
      <div className="flex items-center justify-between">
        <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center`}>
          <s.icon className="w-6 h-6" style={{ color: s.color }} />
        </div>
        <span className="text-[11px] font-semibold font-body text-ink-400 dark:text-ink-500 tabular-nums">{s.level}%</span>
      </div>
      <div>
        <h3 className="font-display font-bold text-sm text-ink-900 dark:text-white mb-3">{s.name}</h3>
        <div className="h-1 bg-ink-100 dark:bg-white/[0.07] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${s.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.3 + i * 0.05, ease: [0.22,1,0.36,1] }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${s.color}99, ${s.color})` }}
          />
        </div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-[#F0F4FF]/60 dark:bg-white/[0.015] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-azure-600/[0.05] dark:bg-azure-600/[0.08] rounded-full blur-3xl pointer-events-none" />
      <div className="wrap">
        <SectionHeader
          eyebrow="Core Skills"
          title={<>My Technical <span className="grad-text">Toolkit</span></>}
          subtitle="Technologies and tools I use to craft fast, accessible, and beautiful web experiences."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {SKILLS.map((s, i) => <SkillCard key={s.name} s={s} i={i} />)}
        </div>
      </div>
    </section>
  )
}
