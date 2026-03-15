import { motion } from 'framer-motion'
import { SiOpenai, SiGoogle, SiGithub } from 'react-icons/si'
import { HiSparkles, HiCpuChip, HiBolt } from 'react-icons/hi2'
import SectionHeader from '../components/SectionHeader'
import FadeIn from '../components/FadeIn'

const TOOLS = [
  {
    name: 'ChatGPT',       company: 'OpenAI',
    icon: SiOpenai,        iconColor: '#10A37F',
    bg: 'from-emerald-50 to-teal-50 dark:from-emerald-500/[0.08] dark:to-teal-500/[0.08]',
    border: 'border-emerald-100 dark:border-emerald-500/20',
    uses: ['Code generation','Debugging','Docs'],
    desc: 'My go-to for daily code reviews, rapid boilerplate, and breaking down complex problems into clear solutions.',
  },
  {
    name: 'Claude AI',     company: 'Anthropic',
    icon: HiSparkles,      iconColor: '#C07B4A',
    bg: 'from-amber-50 to-orange-50 dark:from-amber-500/[0.08] dark:to-orange-500/[0.08]',
    border: 'border-amber-100 dark:border-amber-500/20',
    uses: ['Deep reasoning','UI design','Architecture'],
    desc: 'Leverage for architectural decisions, high-quality UI components, and nuanced technical writing.',
  },
  {
    name: 'Gemini AI',     company: 'Google',
    icon: SiGoogle,        iconColor: '#4285F4',
    bg: 'from-blue-50 to-indigo-50 dark:from-blue-500/[0.08] dark:to-indigo-500/[0.08]',
    border: 'border-blue-100 dark:border-blue-500/20',
    uses: ['Research','Multimodal','API docs'],
    desc: 'Excellent for technical research, reading lengthy docs quickly, and cross-referencing information.',
  },
  {
    name: 'Kimi AI',       company: 'Moonshot AI',
    icon: HiCpuChip,       iconColor: '#6366F1',
    bg: 'from-indigo-50 to-violet-50 dark:from-indigo-500/[0.08] dark:to-violet-500/[0.08]',
    border: 'border-indigo-100 dark:border-indigo-500/20',
    uses: ['Long context','Code review','Analysis'],
    desc: 'Ideal for analyzing entire codebases, processing large documents, and detailed multi-file reviews.',
  },
  {
    name: 'GitHub Copilot',company: 'GitHub / OpenAI',
    icon: SiGithub,        iconColor: '#0F172A',
    bg: 'from-slate-50 to-gray-50 dark:from-slate-500/[0.08] dark:to-gray-500/[0.08]',
    border: 'border-slate-200 dark:border-slate-500/20',
    uses: ['Autocomplete','Tests','Refactoring'],
    desc: 'My in-editor copilot — intelligent completions, tab-to-accept suggestions that feel almost telepathic.',
  },
]

const HOW = [
  { icon: HiBolt, label: 'Faster Delivery',  desc: 'Ship production-ready features significantly faster' },
  { icon: HiSparkles, label: 'Better Quality', desc: 'Cleaner, optimised code on first attempt' },
  { icon: HiCpuChip, label: 'Smart Debugging', desc: 'Pinpoint issues before they reach users' },
  { icon: HiSparkles, label: 'Continuous Learning', desc: 'Stay current with AI-assisted research' },
]

export default function AITools() {
  return (
    <section id="ai-tools" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-violet-600/[0.06] dark:bg-violet-600/[0.09] rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="wrap">
        <SectionHeader
          eyebrow="AI-Powered Development"
          title={<>AI Tools I Use to <span className="grad-text">Build Faster</span></>}
          subtitle="Cutting-edge AI tools integrated into my daily workflow to accelerate development, boost quality, and ship better products."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {TOOLS.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className={`glass border ${t.border} p-6 flex flex-col gap-4 h-full`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.bg} flex items-center justify-center flex-shrink-0`}>
                    <t.icon className="w-5 h-5" style={{ color: t.iconColor }} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-ink-900 dark:text-white leading-tight">{t.name}</h3>
                    <p className="text-[11px] text-ink-400 dark:text-ink-500 font-body">{t.company}</p>
                  </div>
                </div>
                <p className="body-sm flex-1">{t.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {t.uses.map(u => (
                    <span key={u} className="chip bg-ink-100/70 dark:bg-white/[0.05] border border-ink-200/60 dark:border-white/[0.07] text-ink-500 dark:text-ink-400 text-[10px]">{u}</span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* How strip */}
        <FadeIn delay={0.1}>
          <div className="glass p-7 sm:p-8">
            <p className="eyebrow-text mb-6">How AI enhances my workflow</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOW.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-azure-50 dark:bg-azure-600/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <h.icon className="w-4 h-4 text-azure-600 dark:text-azure-400" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-ink-900 dark:text-white text-sm leading-tight mb-1">{h.label}</p>
                    <p className="text-[11px] text-ink-500 dark:text-ink-400 font-body">{h.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
