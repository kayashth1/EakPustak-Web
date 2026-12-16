import { Link } from 'react-router-dom'
import { NAV, SOLUTIONS, CONTACT } from '../../data/content'

export default function Footer() {
  return (
    <footer className="bg-forest px-5 py-16 text-white/75">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div><p className="font-display text-2xl font-extrabold text-white">EAK Pustak</p><p className="mt-3 text-sm">Smart digital school system. An IIT (ISM) Dhanbad student initiative empowering academia with unified tablet computing, reliable ERP administration, and modern websites.</p><p className="mt-3 text-xs text-lime">Student Incubator Project • IIT Dhanbad</p></div>
        <nav className="flex flex-col gap-2 text-sm">{NAV.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</nav>
        <nav className="flex flex-col gap-2 text-sm">{SOLUTIONS.map(s => <Link key={s.id} to={`/solutions#${s.id}`}>{s.title}</Link>)}</nav>
        <address className="space-y-2 text-sm not-italic">
          <a className="block" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
          <a className="block" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <p>{CONTACT.address}</p>
        </address>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-xs">© 2025 EAK Pustak. All rights reserved. Incubated at IIT (ISM) Dhanbad. · Privacy Policy · Terms of Service · Honor Code · Security Architecture</p>
    </footer>
  )
}
