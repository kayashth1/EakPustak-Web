import Hero from '../components/sections/Hero'
import RoleTabs from '../components/sections/RoleTabs'
import DemoCTA from '../components/sections/DemoCTA'
import Section from '../components/ui/Section'
import Button from '../components/ui/Button'
import Icon, { Badge, Mark } from '../components/ui/Icon'
import IMG from '../data/images'
import { PROOF, PROBLEMS, OFFERS, WORK, STEPS, QUOTES } from '../data/home'

const link = <Button to="/solutions" variant="light">View all school web work</Button>

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto grid max-w-6xl gap-4 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF.map(([icon, t, d, tint]) => <div key={t} className="card flex items-center gap-4 !p-5"><Badge icon={icon} className={tint} /><div><p className="text-sm font-bold">{t}</p><p className="text-xs text-muted">{d}</p></div></div>)}
      </div>

      <Section tone="mist" center eyebrow="The Operational Reality" title={<>School runs on <Mark>too many</Mark> moving parts.</>} intro="Fragmented technology stacks cost teachers hours each week and leave administrators guessing.">
        <div className="grid gap-8 md:grid-cols-3">{PROBLEMS.map(([icon, t, d, fi, foot, tint]) => <article key={t} className="card"><Badge icon={icon} className={tint} /><h3 className="mt-6 text-xl">{t}</h3><p className="mt-2 text-muted">{d}</p><p className="mt-6 text-xs font-semibold text-teal"><Icon name={fi} /> {foot}</p></article>)}</div>
        <p className="mt-14 text-center text-2xl text-muted">EAK Pustak brings them into <b className="text-ink underline decoration-lime decoration-4 underline-offset-8">one system</b>.</p>
      </Section>

      <Section id="solutions" eyebrow="Unified Architecture" title={<>One platform. <Mark>Four</Mark> ways in.</>} aside={<p className="max-w-md text-muted">Adopt individually or activate together. Every tool shares the same underlying student roster and real-time records.</p>}>
        <div className="grid gap-8 lg:grid-cols-[7fr_5fr]">
          <article className="card bg-gradient-to-br from-mint to-white">
            <div className="flex justify-between"><Badge icon="domain" className="bg-lime" /><span className="eyebrow h-fit">USMS Powered</span></div>
            <h3 className="mt-6 text-3xl">School ERP (USMS)</h3>
            <p className="mt-3 text-lg">Admin, teacher and student portals in one unified login. Automate billing, fee collection, attendance records, and staff leaves with bank-grade audit reliability.</p>
            <div className="card mt-8 !p-5">
              <p className="flex justify-between text-xs font-semibold text-muted"><span>CAMPUS OVERVIEW • SPRING 2025</span><span className="text-leaf">● System Normal</span></p>
              <div className="mt-4 grid grid-cols-3 gap-3">{[['Active Students','1,842'],['Fee Realized','92.8%'],['Faculty Today','98 / 102']].map(([k, v]) => <div key={k} className="rounded-xl bg-mist p-3"><p className="text-xs text-muted">{k}</p><p className="text-lg font-bold">{v}</p></div>)}</div>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3"><Button to="/solutions#erp" variant="light">Learn more about School ERP</Button><span className="text-xs text-muted">Deployable in 48 hours</span></div>
          </article>
          <div className="flex flex-col gap-6">{OFFERS.map(([icon, t, d, tint]) => <article key={t} className={`card flex-1 bg-gradient-to-br to-white !p-6 ${tint}`}><Badge icon={icon} className="bg-white" /><h3 className="mt-4 text-lg">{t}</h3><p className="mt-1 text-sm">{d}</p></article>)}</div>
        </div>
      </Section>

      <Section tone="dark" eyebrow="Tailored Experiences" title={<>Built for <Mark>everyone</Mark> in school.</>}><RoleTabs /></Section>

      <Section eyebrow="Portfolio Showcase" title={<>Websites we've <Mark>built</Mark> for schools.</>} aside={link}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{WORK.map(([url, tag, t, d], i) => <article key={url} className="card bg-mist !p-3"><p className="truncate px-2 py-2 text-xs text-muted">● ● ● {url}</p><img src={IMG[i + 1]} alt={`${t} website`} className="h-44 w-full rounded-xl object-cover" /><p className="eyebrow mt-3">{tag}</p><h3 className="mt-2 px-2 text-base">{t}</h3><p className="px-2 pb-2 text-xs text-muted">{d}</p></article>)}</div>
      </Section>

      <Section tone="mist" center eyebrow="Implementation Pathway" title={<>Live in <Mark>three</Mark> steps.</>} intro="Zero hardware lock-ins. We handle migration, roster syncing, and faculty training from day one.">
        <ol className="grid gap-12 md:grid-cols-3">{STEPS.map(([t, d, note], i) => <li key={t}><span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-2xl font-extrabold shadow-md">0{i + 1}</span><h3 className="mt-6 text-xl">{t}</h3><p className="mt-2 text-muted">{d}</p><p className="mt-4 text-xs font-semibold text-leaf">{note}</p></li>)}</ol>
      </Section>

      <Section center eyebrow="Trusted by Educators" title={<>Voices from <Mark>leading</Mark> campuses.</>}>
        <div className="grid gap-6 lg:grid-cols-2">{QUOTES.map(([q, name, role], i) => <figure key={name} className={`card ${i === 0 ? 'flex flex-col justify-between bg-mint lg:row-span-3' : '!p-6'}`}>{i === 0 && <p className="text-2xl text-leaf" aria-label="5 stars">★★★★★</p>}<blockquote className={i === 0 ? 'text-2xl font-bold' : ''}>“{q}”</blockquote><figcaption className="mt-4 text-xs text-muted"><b className="block text-sm text-ink">{name}</b>{role}</figcaption></figure>)}</div>
      </Section>

      <DemoCTA />
    </>
  )
}
