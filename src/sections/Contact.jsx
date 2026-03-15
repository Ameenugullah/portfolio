import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiEnvelope, HiMapPin, HiPaperAirplane, HiCheckCircle } from 'react-icons/hi2'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import SectionHeader from '../components/SectionHeader'
import FadeIn from '../components/FadeIn'

const INFO = [
  { icon: HiEnvelope, label: 'Email',    val: 'hello@gullahdevelopment.com', href: 'mailto:hello@gullahdevelopment.com', color: 'text-azure-600 dark:text-azure-400', bg: 'bg-azure-50 dark:bg-azure-600/10' },
  { icon: FaGithub,   label: 'GitHub',   val: 'github.com/gullahdev',         href: 'https://github.com',               color: 'text-ink-700 dark:text-ink-200',    bg: 'bg-ink-100/70 dark:bg-white/[0.06]' },
  { icon: FaLinkedin, label: 'LinkedIn', val: 'linkedin.com/in/gullahdev',    href: 'https://linkedin.com',             color: 'text-blue-600 dark:text-blue-400',  bg: 'bg-blue-50 dark:bg-blue-500/10' },
  { icon: HiMapPin,   label: 'Location', val: 'Kano, Nigeria 🇳🇬',             href: null,                               color: 'text-rose-600 dark:text-rose-400',  bg: 'bg-rose-50 dark:bg-rose-500/10' },
]

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Name is required'
  if (!f.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Valid email required'
  if (f.message.trim().length < 10) e.message = 'At least 10 characters'
  return e
}

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', message:'' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | done

  const change = e => {
    const { name, value } = e.target
    setForm(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }))
  }

  const submit = async e => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStatus('loading')
    await new Promise(r => setTimeout(r, 1600))
    setStatus('done')
  }

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F0F4FF]/60 dark:bg-white/[0.015] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-60 bg-azure-600/[0.06] dark:bg-azure-600/[0.1] rounded-full blur-3xl pointer-events-none" />
      <div className="wrap">
        <SectionHeader
          eyebrow="Get In Touch"
          title={<>Let's Build Something <span className="grad-text">Amazing</span></>}
          subtitle="Have a project in mind or just want to say hi? Drop me a message — I typically respond within 24 hours."
          center
        />

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
          {/* Left */}
          <FadeIn direction="right">
            <div className="flex flex-col gap-4">
              <div className="glass p-7">
                <h3 className="font-display font-bold text-xl text-ink-900 dark:text-white mb-2">Ready to collaborate?</h3>
                <p className="body-sm mb-6 text-[13px]">
                  Available for freelance projects and full-time opportunities. Whether you need a landing page,
                  full web app, or simply want to chat about tech — I'm always happy to connect.
                </p>
                <div className="grid sm:grid-cols-2 gap-1">
                  {INFO.map((info, i) => (
                    <motion.div
                      key={info.label}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                    >
                      {info.href ? (
                        <a href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-ink-50 dark:hover:bg-white/[0.04] group transition-colors">
                          <div className={`w-9 h-9 rounded-lg ${info.bg} flex items-center justify-center flex-shrink-0`}>
                            <info.icon className={`w-4 h-4 ${info.color}`} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[9px] uppercase tracking-[0.12em] text-ink-400 dark:text-ink-500 font-body mb-0.5">{info.label}</p>
                            <p className="text-xs font-medium font-body text-ink-700 dark:text-ink-200 truncate group-hover:text-azure-600 dark:group-hover:text-azure-400 transition-colors">{info.val}</p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 p-3 rounded-xl">
                          <div className={`w-9 h-9 rounded-lg ${info.bg} flex items-center justify-center flex-shrink-0`}>
                            <info.icon className={`w-4 h-4 ${info.color}`} />
                          </div>
                          <div>
                            <p className="text-[9px] uppercase tracking-[0.12em] text-ink-400 dark:text-ink-500 font-body mb-0.5">{info.label}</p>
                            <p className="text-xs font-medium font-body text-ink-700 dark:text-ink-200">{info.val}</p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="glass p-5">
                <p className="text-[10px] font-body uppercase tracking-[0.12em] text-ink-400 dark:text-ink-500 mb-3">Connect with me</p>
                <div className="flex gap-2.5">
                  {[
                    { Icon: FaGithub,   href:'https://github.com',   label:'GitHub' },
                    { Icon: FaLinkedin, href:'https://linkedin.com', label:'LinkedIn' },
                    { Icon: FaTwitter,  href:'https://twitter.com',  label:'Twitter' },
                  ].map(({ Icon, href, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                      className="w-9 h-9 flex items-center justify-center rounded-xl glass-sm text-ink-500 dark:text-ink-400 hover:text-azure-600 dark:hover:text-azure-400 hover:scale-110 transition-all">
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right – Form */}
          <FadeIn direction="left" delay={0.1}>
            <div className="glass p-7 sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'done' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-10 gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
                      <HiCheckCircle className="w-9 h-9 text-emerald-500" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink-900 dark:text-white">Message Sent!</h3>
                    <p className="body-sm max-w-xs">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                    <button onClick={() => setStatus('idle')}
                      className="text-sm font-medium text-azure-600 dark:text-azure-400 hover:underline font-body mt-1">
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} className="flex flex-col gap-5" noValidate>
                    <h3 className="font-display font-bold text-xl text-ink-900 dark:text-white">Send a Message</h3>

                    {[
                      { name:'name',    label:'Your Name',    type:'text',  ph:'John Doe' },
                      { name:'email',   label:'Email Address',type:'email', ph:'john@example.com' },
                    ].map(f => (
                      <div key={f.name}>
                        <label className="block text-[10px] font-semibold font-body text-ink-500 dark:text-ink-400 uppercase tracking-[0.1em] mb-2">{f.label}</label>
                        <input
                          type={f.type} name={f.name} value={form[f.name]} onChange={change} placeholder={f.ph}
                          className={`input-field ${errors[f.name] ? 'error' : ''}`}
                        />
                        {errors[f.name] && <p className="mt-1.5 text-[11px] text-red-500 font-body">{errors[f.name]}</p>}
                      </div>
                    ))}

                    <div>
                      <label className="block text-[10px] font-semibold font-body text-ink-500 dark:text-ink-400 uppercase tracking-[0.1em] mb-2">Your Message</label>
                      <textarea name="message" value={form.message} onChange={change} rows={5} placeholder="Tell me about your project..."
                        className={`input-field resize-none ${errors.message ? 'error' : ''}`} />
                      {errors.message && <p className="mt-1.5 text-[11px] text-red-500 font-body">{errors.message}</p>}
                    </div>

                    <motion.button
                      type="submit" disabled={status === 'loading'}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      className="w-full btn-primary justify-center py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3"/>
                            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>Send Message <HiPaperAirplane className="w-4 h-4" /></>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
