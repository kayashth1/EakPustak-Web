import { useState } from 'react'
import { CONTACT } from '../data/content'
import Section from '../components/ui/Section'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'

const INTERESTS = [
  ['ERP', 'School ERP (USMS)'],
  ['Tablets', 'Smart Learning Tablet'],
  ['Exams', 'Exam Portals'],
  ['Website', 'School Website'],
]

const NEXT_STEPS = [
  {
    title: 'We call you',
    text: "A campus representative reaches out within 24 hours to understand your school's current administrative setup.",
  },
  {
    title: 'We show a demo built around your school',
    text: 'A tailored 20-minute walkthrough focused purely on resolving your administrative, ERP, and tablet deployment friction.',
  },
  {
    title: 'We suggest the right plan',
    text: 'Transparent enrollment-based quotes with complete hardware procurement, locked MDM firmware, and on-site training.',
  },
]

const DIRECT_CONTACTS = [
  {
    icon: 'mail',
    label: 'Direct Correspondence',
    title: 'Email Us',
    detail: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    note: 'We respond within 24 hours on all institutional inquiries and government procurement queries.',
  },
  {
    icon: 'perm_phone_msg',
    label: 'Telephony Support',
    title: 'Phone & WhatsApp',
    detail: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/\s/g, '')}`,
    note: 'Contact our team by phone or WhatsApp.',
  },
]

function ContactInput({ id, label, icon, ...props }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <Icon
          name={icon}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-muted"
        />
        <input id={id} name={id} className="field w-full pl-12" {...props} />
      </div>
    </div>
  )
}

export default function Contact() {
  const [selected, setSelected] = useState(['ERP', 'Tablets'])

  function toggleInterest(value) {
    setSelected((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    )
  }

  function handleSubmit(event) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)
    const school = form.get('school-name')
    const body = [
      `School: ${school}`,
      `Contact: ${form.get('contact-name')}`,
      `Phone / WhatsApp: ${form.get('phone-number')}`,
      `Official email: ${form.get('email-address')}`,
      `Number of students: ${form.get('student-count')}`,
      `Interested in: ${selected.join(', ') || 'Not specified'}`,
      '',
      `Message: ${form.get('form-message') || 'None'}`,
    ].join('\n')

    window.location.href =
      `mailto:${CONTACT.email}?subject=${encodeURIComponent(
        `Institutional demo request — ${school}`,
      )}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <section className="relative -mt-20 overflow-hidden bg-gradient-to-b from-forest via-teal to-mist px-5 pb-20 pt-36 md:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(159,227,58,0.18),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(191,227,255,0.18),transparent_42%)]" />

        <div className="relative mx-auto grid max-w-6xl items-start gap-10 pt-6 lg:grid-cols-12 lg:gap-14">
          <div className="text-white lg:col-span-5">
            <span className="eyebrow border border-white/15 bg-white/10 text-lime">
              Request a demo
            </span>

            <h1 className="mt-7 max-w-xl text-4xl md:text-6xl">
              Let&apos;s see it in <span className="text-lime">your school.</span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-white/85">
              Tell us about your school and we&apos;ll arrange an interactive,
              tailored walkthrough for your administrators and faculty.
            </p>

            <div className="mt-10 rounded-card bg-forest/75 p-6 shadow-xl backdrop-blur-md md:p-8">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-sm font-semibold uppercase tracking-wider">
                  What happens next
                </h2>
                <span className="rounded-full bg-lime/15 px-3 py-1 text-xs font-medium text-lime">
                  IIT (ISM) Response
                </span>
              </div>

              <ol className="space-y-7">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime font-bold text-ink ring-4 ring-forest">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-display font-bold">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-white/70">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div
            id="demo-form"
            className="scroll-mt-28 rounded-card bg-white p-6 text-ink shadow-xl md:p-10 lg:col-span-7"
          >
            <div className="mb-7">
              <h2 className="font-display text-2xl font-bold">
                Schedule an Institutional Demo
              </h2>
              <p className="mt-2 text-sm text-muted">
                No commitment. Customized for principals, directors, and
                trustees.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <ContactInput
                id="school-name"
                label={
                  <>
                    School name <span className="text-red-600">*</span>
                  </>
                }
                icon="apartment"
                placeholder="e.g., Delhi Public School, Ranchi"
                required
              />
              <p className="-mt-3 text-xs text-muted">
                Affiliation (CBSE / ICSE / State)
              </p>

              <ContactInput
                id="contact-name"
                label={
                  <>
                    Your name &amp; designation{' '}
                    <span className="text-red-600">*</span>
                  </>
                }
                icon="badge"
                placeholder="e.g., Dr. Priya Sharma (Principal)"
                required
              />

              <div className="grid gap-5 md:grid-cols-2">
                <ContactInput
                  id="phone-number"
                  label={
                    <>
                      Phone / WhatsApp <span className="text-red-600">*</span>
                    </>
                  }
                  icon="call"
                  type="tel"
                  placeholder="+91 98765 43210"
                  required
                />
                <ContactInput
                  id="email-address"
                  label={
                    <>
                      Official email <span className="text-red-600">*</span>
                    </>
                  }
                  icon="mail"
                  type="email"
                  placeholder="priya.sharma@school.edu.in"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="student-count"
                  className="mb-2 block text-sm font-semibold"
                >
                  Number of students enrolled
                </label>
                <select
                  id="student-count"
                  name="student-count"
                  defaultValue="500-1000"
                  className="field w-full"
                >
                  <option value="under-500">Under 500 students</option>
                  <option value="500-1000">500 – 1,000 students</option>
                  <option value="1000-2500">1,000 – 2,500 students</option>
                  <option value="2500-plus">2,500+ students</option>
                </select>
              </div>

              <fieldset>
                <legend className="mb-3 text-sm font-semibold">
                  Interested in exploring:
                </legend>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map(([value, label]) => {
                    const active = selected.includes(value)

                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleInterest(value)}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${
                          active
                            ? 'bg-lime text-ink'
                            : 'bg-mist text-ink hover:bg-mint'
                        }`}
                      >
                        <Icon name={active ? 'check_circle' : 'add_circle'} />
                        {label}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="form-message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Message <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea
                  id="form-message"
                  name="form-message"
                  rows="3"
                  className="field w-full resize-y"
                  placeholder="Tell us about your current friction points, exam needs, or hardware timeline..."
                />
              </div>

              <Button type="submit" className="w-full">
                Request a demo
                <Icon name="arrow_forward" className="ml-2" />
              </Button>

              <p className="text-center text-xs leading-5 text-muted">
                We never share your details. Read our privacy policy and terms
                of service.
              </p>
            </form>
          </div>
        </div>
      </section>

      <Section
        tone="mist"
        eyebrow="Direct Campus Channels"
        title={
          <>
            Prefer to reach out <span className="rounded-md bg-lime px-2">directly?</span>
          </>
        }
        intro="Whether you represent a single campus, multi-city chain, or public education council, our Dhanbad leadership team is at your disposal."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {DIRECT_CONTACTS.map((contact) => (
            <article key={contact.title} className="card flex h-full flex-col">
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-teal text-white">
                <Icon name={contact.icon} className="text-2xl" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal">
                {contact.label}
              </span>
              <h3 className="mt-2 text-xl">{contact.title}</h3>
              <a
                className="mt-2 break-words font-semibold text-teal hover:underline"
                href={contact.href}
              >
                {contact.detail}
              </a>
              <p className="mt-6 text-sm leading-6 text-muted">{contact.note}</p>
            </article>
          ))}

          <article className="card flex h-full flex-col">
            <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-teal text-white">
              <Icon name="location_on" className="text-2xl" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-teal">
              Innovation Center
            </span>
            <h3 className="mt-2 text-xl">Campus Office</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{CONTACT.address}</p>
            <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-mint px-3 py-2 text-xs font-semibold text-teal">
              <Icon name="school" />
              NVCTI Hub, Dhanbad
            </span>
          </article>
        </div>
      </Section>

      <section className="bg-mint px-5 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl">Institutional Commitment</h2>
            <p className="mt-1 text-sm text-muted">
              Guaranteed reliability for leading educational institutions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-semibold text-ink">
            {[
              'Setup and training included',
              '6 months of support',
              'NEP 2020 aligned',
            ].map((item) => (
              <span key={item} className="rounded-full bg-white px-4 py-3">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}