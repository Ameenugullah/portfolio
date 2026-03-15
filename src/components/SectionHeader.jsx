import FadeIn from './FadeIn'

export default function SectionHeader({ eyebrow, title, subtitle, center = false }) {
  return (
    <FadeIn className={`mb-14 ${center ? 'text-center' : ''}`}>
      <div className={`section-eyebrow ${center ? 'justify-center' : ''}`}>
        <div className="eyebrow-line" />
        <span className="eyebrow-text">{eyebrow}</span>
        {center && <div className="eyebrow-line" />}
      </div>
      <h2 className="heading-lg mb-4">{title}</h2>
      {subtitle && (
        <p className={`body-lg max-w-2xl ${center ? 'mx-auto' : ''}`}>{subtitle}</p>
      )}
    </FadeIn>
  )
}
