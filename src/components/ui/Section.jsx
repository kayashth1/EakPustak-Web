const tones = { white: 'bg-white', mist: 'bg-mist', dark: 'bg-forest text-white' }
export default function Section({ eyebrow, title, intro, aside, center, tone = 'white', id, children }) {
  return (
    <section id={id} className={`scroll-mt-24 px-5 py-24 md:py-32 ${tones[tone]}`}>
      <div className="mx-auto max-w-6xl">
        {title && (
          <header className={center ? 'text-center' : 'flex flex-col justify-between gap-6 md:flex-row md:items-end'}>
            <div>
              {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
              <h2 className="text-3xl md:text-5xl">{title}</h2>
              {intro && <p className={`mt-4 max-w-xl text-lg opacity-75 ${center ? 'mx-auto' : ''}`}>{intro}</p>}
            </div>
            {aside}
          </header>
        )}
        <div className="mt-14">{children}</div>
      </div>
    </section>
  )
}
