import { useState } from 'react'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import LaptopMockup from './LaptopMockup'
import { ROLES } from '../../data/home'

export default function RoleTabs() {
  const [role, setRole] = useState('teachers')
  const r = ROLES[role]
  return (
    <>
      <div className="flex flex-wrap gap-2">{Object.entries(ROLES).map(([k, v]) => (
        <button key={k} aria-pressed={k === role} onClick={() => setRole(k)} className={`rounded-full px-5 py-2 text-sm font-semibold ${k === role ? 'bg-lime text-ink' : 'bg-white/10'}`}>{v.label}</button>
      ))}</div>
      <div className="mt-12 grid items-center gap-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <h3 className="text-3xl">{r.title}</h3><p className="mt-4 text-white/80">{r.text}</p>
          <ul className="my-8 space-y-4 text-sm">{r.points.map(p => <li key={p} className="flex gap-3"><Icon name="check_circle" className="text-lime" />{p}</li>)}</ul>
          <Button to="/contact">{r.cta}</Button>
        </div>
        <LaptopMockup />
      </div>
    </>
  )
}
