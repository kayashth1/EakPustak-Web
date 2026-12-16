import { useState } from 'react'
import IMG from '../../data/images'

const COPY = {
  en: { label: 'English', chapter: 'Chapter 6: Life Processes • NCERT Aligned', title: '6.2 Autotrophic Nutrition & Photosynthetic Chlorophyll', body: 'Carbon and energy requirements of the autotrophic organism are fulfilled by photosynthesis. It is the process by which autotrophs take in substances from the outside and convert them into stored forms of chemical energy.' },
  hi: { label: 'हिन्दी', chapter: 'अध्याय 6: जैव प्रक्रम', title: 'स्वपोषी पोषण', body: 'स्वपोषी बाहर से पदार्थ लेते हैं और प्रकाश संश्लेषण द्वारा उन्हें संचित ऊर्जा में बदलते हैं।' },
}

export default function TabletMockup() {
  const [lang, setLang] = useState('en')
  const t = COPY[lang]
  return (
    <div className="mx-auto max-w-4xl rounded-[36px] bg-ink p-3 text-left shadow-2xl ring-1 ring-white/20 md:p-4">
      <div className="overflow-hidden rounded-[26px] bg-white text-ink">
        <div className="flex items-center justify-between gap-3 bg-mist px-5 py-3">
          <span className="text-sm font-semibold">EAK Reader • Grade X Biology</span>
          <div className="flex rounded-full bg-white p-1 text-xs font-semibold">
            {Object.entries(COPY).map(([key, c]) => (
              <button key={key} aria-pressed={key === lang} onClick={() => setLang(key)}
                className={`rounded-full px-3 py-1 ${key === lang ? 'bg-teal text-white' : 'text-muted'}`}>{c.label}</button>
            ))}
          </div>
        </div>
        <div lang={lang} className="grid gap-8 p-6 md:grid-cols-[2fr_1fr] md:p-10">
          <div>
          <p className="text-sm font-semibold text-teal">{t.chapter}</p>
          <h2 className="mt-2 text-2xl md:text-3xl">{t.title}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{t.body}</p>
          <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl bg-mint p-4">
            <div><p className="text-sm font-semibold">Interactive 3D Cell Simulator</p><p className="text-xs text-leaf">Tap to observe stomatal chloroplast pore response</p></div>
            <button className="shrink-0 rounded-full bg-forest px-3 py-2 text-xs font-semibold text-white">Launch Sim</button>
          </div>
          </div>
          <figure><img src={IMG[0]} alt="Cross-section of a leaf" className="h-44 w-full rounded-2xl object-cover" /><figcaption className="mt-2 text-center text-xs italic text-muted">Fig 6.3 — Transverse section of leaf showing stomata</figcaption></figure>
        </div>
      </div>
    </div>
  )
}
