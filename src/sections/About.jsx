import { motion } from 'framer-motion'
import { HiCode, HiSparkles, HiDevicePhoneMobile, HiArrowRight } from 'react-icons/hi2'
import { Link } from 'react-scroll'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'

const CARDS = [
  { icon: HiCode, title: 'Clean Architecture', desc: 'I write maintainable, component-driven code with clear separation of concerns and best practices throughout.', color: '#2D6FFF', bg: 'bg-azure-50 dark:bg-azure-600/10' },
  { icon: HiSparkles, title: 'Premium UI Design', desc: 'Pixel-perfect interfaces with micro-animations, thoughtful typography, and visual details that elevate the experience.', color: '#7C4DFF', bg: 'bg-violet-50 dark:bg-violet-600/10' },
  { icon: HiDevicePhoneMobile, title: 'Mobile-First', desc: 'Every layout is built responsive from the ground up — flawless on phones, tablets, and desktops alike.', color: '#00C896', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
]

const TECHS = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'TailwindCSS', 'Framer Motion', 'Vite', 'Git & GitHub']

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/[0.06] dark:bg-violet-600/[0.09] rounded-full blur-3xl pointer-events-none" />
      <div className="wrap">
        <SectionHeader
          eyebrow="About Me"
          title={<>Passionate about<br /><span className="grad-text">great web experiences</span></>}
        />

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 xl:gap-20 items-start">
          {/* Left */}
          <div>
            <FadeIn delay={0.05}>
              <p className="body-lg mb-5">
                I'm a passionate front-end developer who transforms ideas into clean, functional,
                and visually engaging web applications. My development journey is driven by curiosity
                and a relentless focus on crafting exceptional digital experiences.
              </p>
            </FadeIn>
            <FadeIn delay={0.12}>
              <p className="body-lg mb-8">
                With a strong foundation in{' '}
                <span className="font-medium text-ink-800 dark:text-ink-100">HTML, CSS, JavaScript, and React.js</span>,
                I build apps that are performant, accessible, and beautifully designed —
                caring deeply about clean UI, user-friendly flows, and code quality that holds up at scale.
              </p>
            </FadeIn>
            <FadeIn delay={0.18}>
              <div className="mb-8">
                <p className="text-xs font-semibold font-body text-ink-600 dark:text-ink-300 uppercase tracking-[0.1em] mb-3">
                  My tech stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {TECHS.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.05 }}
                      className="chip bg-azure-50 dark:bg-azure-600/10 border border-azure-100 dark:border-azure-600/20 text-azure-700 dark:text-azure-300"
                    >{t}</motion.span>
                  ))}
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.26}>
              <Link to="contact" smooth duration={750} offset={-80}>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  className="btn-primary">
                  Let's Work Together <HiArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </FadeIn>
          </div>

          {/* Right – cards */}
          <div className="flex flex-col gap-4">
            {CARDS.map((c, i) => (
              <FadeIn key={c.title} delay={0.1 + i * 0.1} direction="left">
                <motion.div
                  whileHover={{ x: 4, scale: 1.01 }}
                  className="glass p-6 flex gap-5 items-start group"
                >
                  <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
                    <c.icon className="w-6 h-6" style={{ color: c.color }} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-ink-900 dark:text-white text-lg mb-1.5">{c.title}</h3>
                    <p className="body-sm">{c.desc}</p>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
