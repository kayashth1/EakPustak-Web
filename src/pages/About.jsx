import Section from '../components/ui/Section'
import Button from '../components/ui/Button'
import Icon, { Badge, Mark } from '../components/ui/Icon'

const STATS = [['school','IIT (ISM) Dhanbad','Student-led engineering foundation','bg-mint'],['menu_book','NEP 2020 aligned','Curriculum & pedagogical standards','bg-sky'],['security','Built in-house','Zero commercial spyware or third-party bloat','bg-lilac']]
const BELIEFS = [['auto_stories','Learning should be focused.','Classroom devices should inspire study without the noise of addictive consumer algorithms.','Distraction-free kiosk','from-mint','bg-lime'],['assignment_turned_in','Paperwork should be minimal.','Teachers belong with students, not buried under manual fee ledgers and paper roll registers.','Automated attendance & fee logs','from-sky','bg-sky'],['lock','Schools should own their data.','Attendance, marks, and student records remain safe, private, and institutionally governed.','Private on-premise & cloud hosting','from-lilac','bg-lilac']]
const STEPS = [['Understand your school','We evaluate your hardware, enrollment, and specific friction points.'],['Set up and train your staff','Pre-loaded tablets, fee parameters, and hands-on faculty onboarding.'],['Support you for six months','Direct engineering desk assistance and continuous platform maintenance.']]
const TEAM = [['terminal','[Lead Systems Engineer · IIT (ISM) Dhanbad]','bg-mint'],['tablet_android','[Product & Kiosk OS · IIT (ISM) Dhanbad]','bg-sky'],['database','[USMS ERP Architect · IIT (ISM) Dhanbad]','bg-lilac'],['support_agent','[School Deployment & Support Lead]','bg-peach']]

function AboutHero() {
  return (
    <section className="px-5 pb-20 pt-32 text-white" style={{ background: 'linear-gradient(180deg,#0F2E23 0%,#13382B 14%,#194636 28%,#205743 42%,#35745B 57%,#76A893 71%,#D6E8E0 86%,#F6F7F4 100%)' }}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="inline-block rounded-full bg-teal/60 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-lime">About EAK Pustak</p>
          <h1 className="my-6 text-5xl md:text-7xl">Built by <Mark>engineers</Mark>, for classrooms.</h1>
          <p className="max-w-lg text-xl text-white/80">EAK Pustak began at IIT (ISM) Dhanbad with one goal: make schools simpler to run and easier to learn in.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/contact#demo-form">Request a demo</Button>
            <Button to="/solutions" variant="light">See our solutions</Button>
          </div>
        </div>
        <div className="rounded-[40px] bg-forest/80 p-6 shadow-2xl">
          <p className="inline-block rounded-full bg-white/10 px-4 py-2 text-xs font-semibold">IIT (ISM) Dhanbad initiative</p>
          <div className="mx-auto my-10 max-w-sm rotate-1 rounded-card bg-ink p-4">
            <p className="flex justify-between text-xs text-white/70"><span><b className="text-lime">EAK OS</b> · Kiosk Locked</span><span><Icon name="wifi" /> 10:42 AM</span></p>
            <div className="my-3 rounded-xl bg-forest p-4">
              <p className="flex justify-between text-xs"><span className="font-semibold text-lime">Active Module · Grade 9</span><span className="text-white/60">Offline Sync</span></p>
              <h3 className="mt-2 text-sm">Interactive Mechanics & STEM</h3>
              <p className="my-2 text-xs text-white/70">Bilingual Hindi/English NCERT verified simulations</p>
              <div className="h-1.5 rounded-full bg-white/10"><div className="h-full w-[68%] rounded-full bg-lime" /></div>
              <p className="mt-2 flex justify-between text-xs text-white/60"><span>Curriculum Completion</span><b className="text-lime">68%</b></p>
            </div>
            <p className="flex justify-between text-xs text-white/60"><span>Zero Browser Access</span><span>NVCTI Certified</span></p>
          </div>
          <p className="text-right text-xs text-white/60">Secured Classroom Hardware Architecture</p>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <AboutHero />

      <Section tone="mist" id="story">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-4">Our story</span>
            <h2 className="mb-6 text-3xl md:text-5xl">One system, built <Mark>in-house</Mark>.</h2>
            <div className="space-y-4 text-muted">
              <p>Indian classrooms were weighed down by fragmented paper registers, chaotic chat groups, and consumer tablets that pull student focus away from learning.</p>
              <p>We engineered both the hardware layer and school management software directly at IIT (ISM) Dhanbad, ensuring every school operates as one unified system.</p>
            </div>
            <p className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider"><Icon name="account_balance" className="text-2xl text-teal" />Incubated under Naresh Vashisht Centre for Tinkering & Innovation</p>
          </div>
          <div className="space-y-4">{STATS.map(([icon, t, d, tint]) => (
            <div key={t} className="card flex items-center justify-between gap-4 !p-7">
              <div><h3 className="text-2xl">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></div>
              <Badge icon={icon} className={tint} />
            </div>
          ))}</div>
        </div>
      </Section>

      <Section center title={<>What we <Mark>believe</Mark>.</>} intro="Principles rooted in institutional focus and student dignity.">
        <div className="grid gap-8 md:grid-cols-3">{BELIEFS.map(([icon, t, d, foot, from, tint]) => (
          <article key={t} className={`card flex flex-col bg-gradient-to-br to-white ${from}`}>
            <Badge icon={icon} className={tint} />
            <h3 className="mb-3 mt-6 text-2xl">{t}</h3>
            <p className="mb-8 text-sm text-muted">{d}</p>
            <p className="mt-auto flex items-center gap-2 border-t border-ink/10 pt-4 text-xs font-semibold text-teal"><Icon name="check_circle" />{foot}</p>
          </article>
        ))}</div>
      </Section>

      <Section tone="dark" id="how-we-work" eyebrow="Implementation" title={<>How we <Mark>work</Mark>.</>}>
        <ol className="grid gap-12 md:grid-cols-3">{STEPS.map(([t, d], i) => (
          <li key={t}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime text-lg font-bold text-ink">{i + 1}</span>
            <h3 className="mb-2 mt-6 text-xl">{t}</h3><p className="text-sm text-white/80">{d}</p>
          </li>
        ))}</ol>
      </Section>

      <Section tone="mist" id="nep">
        <div className="card mx-auto flex max-w-4xl flex-col gap-8 md:flex-row md:items-center lg:!p-10">
          <Badge icon="verified_user" />
          <div>
            <span className="eyebrow">Framework Alignment</span>
            <h2 className="my-2 text-2xl">Aligned with NEP 2020.</h2>
            <p className="mb-4 text-sm text-muted">[VERIFY exact claim regarding bilingual NCERT digital modules and experiential learning]</p>
            <Button to="/solutions#erp" variant="light">See how the ERP supports it</Button>
          </div>
        </div>
      </Section>

      <Section center title={<>The <Mark>people</Mark> behind it.</>}>
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center md:grid-cols-4">{TEAM.map(([icon, role, tint]) => (
          <li key={role}>
            <span className={`mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full ${tint}`}><Icon name={icon} className="text-4xl text-teal" /></span>
            <h3 className="text-base">[Name]</h3><p className="mt-1 text-xs text-muted">{role}</p>
          </li>
        ))}</ul>
        <p className="mt-12 text-center text-xs font-semibold uppercase tracking-widest text-muted">Active student & research deployment engineering team · NVCTI Foundation</p>
      </Section>

      <section className="bg-mist px-5 py-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-card bg-lime p-10 md:flex-row md:items-center md:justify-between lg:p-14">
          <div><h2 className="text-3xl md:text-5xl">Talk to the team.</h2><p className="mt-2 max-w-xl text-lg">Discuss your campus requirements directly with our deployment engineers.</p></div>
          <Button to="/contact#demo-form" variant="dark" className="shrink-0">Request a demo</Button>
        </div>
      </section>
    </>
  )
}