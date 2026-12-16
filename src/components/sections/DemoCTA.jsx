import DemoForm from './DemoForm'
import { CONTACT } from '../../data/content'
export default function DemoCTA() {
  return (
    <section id="demo" className="scroll-mt-24 bg-mist px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 rounded-card bg-lime p-8 md:p-14 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Reserve a Campus Consultation</span>
          <h2 className="mt-4 text-3xl md:text-5xl">See EAK Pustak in your school.</h2>
          <p className="mt-4 text-lg">We reply within 24 business hours to organize an on-premise tablet trial and software walkthrough for your governing board.</p>
          <p className="mt-6 text-xs font-semibold">No commitment required · Sample tablet dispatched</p>
        </div>
        <div><h3 className="mb-3 text-lg">Request a Campus Demo</h3><DemoForm /><a className="mt-4 block text-center text-sm underline" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>Prefer to talk? Call {CONTACT.phone} →</a></div>
      </div>
    </section>
  )
}
