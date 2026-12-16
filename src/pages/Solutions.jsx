import { useEffect, useState } from 'react'
import PageHero from '../components/sections/PageHero'
import LaptopMockup from '../components/sections/LaptopMockup'
import TabletMockup from '../components/sections/TabletMockup'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

function Mark({ children }) {
  return <span className="rounded-lg bg-lime px-2 text-ink">{children}</span>
}

const PRODUCTS = [
  {
    id: 'erp',
    label: 'School ERP (USMS)',
    title: <>One system for the <Mark>whole</Mark> school.</>,
    description:
      'Admissions to results, in one login, built in-house. Replace disconnected spreadsheets, fragmented attendance registers, and manual fee ledgers with unified institutional intelligence.',
    badge: 'Live setup in 5 days',
    icon: 'dashboard',
    features: [
      'Student information and admissions',
      'Attendance, staff leave and parent communication',
      'Fee ledgers and digital receipts',
      'Examination results and reports',
    ],
  },
  {
    id: 'devices',
    label: 'Smart Learning Tablets',
    title: 'Learning that travels with every student.',
    description:
      'Locked-down learning devices give students access to offline NCERT textbooks and digital learning resources, even when internet access is limited.',
    badge: 'Offline-ready learning',
    icon: 'tablet_android',
    features: [
      'Offline access to NCERT textbooks',
      'Focused, locked-down learning environment',
      'Resources for classroom and home use',
      'Device deployment tailored to your school',
    ],
  },
  {
    id: 'exams',
    label: 'Exam Portals',
    title: 'A clearer path from exams to results.',
    description:
      'Run online and offline examinations, bring marks together, and prepare report cards through one streamlined examination workflow.',
    badge: 'Online and offline exams',
    icon: 'fact_check',
    features: [
      'Online and offline examination workflows',
      'Marks aggregation across subjects',
      'Report card generation',
      'Results organized for students and staff',
    ],
  },
  {
    id: 'websites',
    label: 'School Websites',
    title: 'A school presence that stays up to date.',
    description:
      'Give your school a clear, accessible online home for essential information, announcements, and updates for families and the wider community.',
    badge: 'Built for your campus',
    icon: 'language',
    features: [
      'Responsive pages for mobile and desktop',
      'School information and announcements',
      'Updates managed by your institution',
      'A consistent home for your school online',
    ],
  },
]

const PLANS = [
  {
    name: 'Starter Plan',
    students: 'Up to 500 Students',
    description: 'Tailored for standalone schools up to 500 students',
    features: [
      'Full USMS ERP Core deployment',
      'Attendance & Biometric device bridge',
      'Fee ledgers & digital receipts',
      'Parent broadcast WhatsApp / SMS',
      'Dedicated hardware tablets optional',
    ],
  },
  {
    name: 'Growth Plan',
    students: 'Up to 2,000 Students',
    description: 'Engineered for expanding schools up to 2,000 students',
    featured: true,
    features: [
      'Complete USMS ERP + Examination suite',
      'Smart Learning Tablet pilot deployment',
      'CBSE-compliant responsive school website',
      'Automated report card & marksheet engine',
      'Staff training & priority IIT phone support',
    ],
  },
  {
    name: 'Enterprise Plan',
    students: '2,000+ Students',
    description: 'Built for large educational societies & colleges',
    features: [
      'Multi-branch federated ERP controller',
      '1-to-1 Kiosk student tablet infrastructure',
      'High-capacity proctored online exam portal',
      'Custom API integrations & local server caching',
      'Dedicated IIT Dhanbad technical account manager',
    ],
  },
]

const FAQS = [
  {
    question: 'Which solution should we start with?',
    answer:
      'Most schools begin with the core USMS School ERP to streamline student records, parent communication, and fee collections. From there, tablets or examination portals can be piloted in specific grades (e.g., Classes 9-12) and expanded across the school.',
  },
  {
    question: 'Does it work with our current systems?',
    answer:
      'Yes. Our engineers import your existing student rosters, fee histories, and gradebooks from Excel sheets, legacy access databases, or older third-party software with complete verification and no data loss.',
  },
  {
    question: 'How long does setup take?',
    answer:
      'A standard USMS ERP deployment is completed in just 5 working days. This includes portal setup, student and faculty data provisioning, SMS gateway configuration, and on-site staff training.',
  },
  {
    question: 'What does the six-month support cover?',
    answer:
      'Our support includes daily monitoring, periodic backups, on-call educator assistance during quarterly examination runs, report card generation assistance, and any troubleshooting required by administration.',
  },
  {
    question: 'How is our data protected?',
    answer:
      'Institutional data is isolated with end-to-end encryption. Backups are redundantly preserved on dedicated sovereign Indian servers overseen directly by the technical staff at IIT (ISM) Dhanbad.',
  },
  {
    question: 'How do we get pricing?',
    answer: (
      <>
        Because every school has unique student numbers and device requirements,
        please{' '}
        <a
          className="font-semibold text-teal underline hover:text-forest"
          href="/contact#demo-form"
        >
          contact us
        </a>{' '}
        to receive a personalized proposal and timeline within 24 hours.
      </>
    ),
  },
]

function SolutionPrototype({ id }) {
  if (id === 'devices') {
    return <TabletMockup />
  }

  return <LaptopMockup />
}

function ProductSection({ product, index }) {
  const reverse = index % 2 === 1

  return (
    <section
      id={product.id}
      className={`scroll-mt-28 px-5 py-20 md:py-28 ${
        index % 2 === 0 ? 'bg-mint/50' : 'bg-mist'
      }`}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div
          className={`min-w-0 lg:col-span-5 ${
            reverse ? 'lg:order-2' : ''
          }`}
        >
          <span className="eyebrow">{product.label}</span>
          <h2 className="mt-5 text-3xl md:text-5xl">{product.title}</h2>
          <p className="mt-5 leading-7 text-muted">{product.description}</p>

          <ul className="mt-6 space-y-3 text-sm text-muted">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="icon text-lg text-teal" aria-hidden="true">
                  check_circle
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to="/contact#demo-form">Request a demo</Button>
            <span className="inline-flex items-center gap-2 rounded-full border border-forest/10 bg-white/80 px-4 py-2 text-sm font-medium text-teal">
              <span className="icon" aria-hidden="true">
                bolt
              </span>
              {product.badge}
            </span>
          </div>
        </div>

        <div
          className={`min-w-0 lg:col-span-7 ${
            reverse ? 'lg:order-1' : ''
          }`}
        >
          <SolutionPrototype id={product.id} />
        </div>
      </div>
    </section>
  )
}

export default function Solutions() {
  const sectionTabs = [
    ['erp', 'ERP (USMS)'],
    ['devices', 'Tablet'],
    ['exams', 'Exams'],
    ['websites', 'Websites'],
    ['plans', 'Plans'],
  ]

  const [activeSection, setActiveSection] = useState('erp')

  useEffect(() => {
    let frame

    function updateActiveSection() {
      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(() => {
        let current = 'erp'

        for (const [id] of sectionTabs) {
          const section = document.getElementById(id)
          if (section && section.getBoundingClientRect().top <= 160) {
            current = id
          }
        }

        setActiveSection(current)
      })
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <>
      <PageHero
        title={
          <>
            Everything a <Mark>modern</Mark> school needs.
          </>
        }
        text="Choose one turnkey solution or deploy them together as an integrated, unified ecosystem."
      >
        <div className="flex flex-wrap justify-center gap-3">
          {[
            ['verified_user', 'Zero cloud server lock-in'],
            ['policy', 'NEP 2020 & CBSE compliant'],
            ['sync_saved_locally', 'Campus with offline sync'],
          ].map(([icon, label]) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white"
            >
              <span className="icon text-lime" aria-hidden="true">
                {icon}
              </span>
              {label}
            </span>
          ))}
        </div>
      </PageHero>

      <nav
        aria-label="Solutions"
        className="sticky top-20 z-30 mx-auto -mt-8 mb-8 flex w-fit max-w-[calc(100%-2rem)] flex-wrap justify-center gap-1 rounded-full border border-forest/10 bg-white/90 p-2 shadow-sm backdrop-blur"
      >
        {sectionTabs.map(([id, label]) => {
          const active = activeSection === id

          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active ? 'location' : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal ${
                active
                  ? 'bg-forest text-white shadow-sm'
                  : 'text-forest hover:bg-mint'
              }`}
            >
              {label}
            </a>
          )
        })}
      </nav>

      {PRODUCTS.map((product, index) => (
        <ProductSection key={product.id} product={product} index={index} />
      ))}

      <Section
        id="plans"
        tone="mist"
        eyebrow="Institutional Deployment"
        title={
          <>
            Plans that fit your school&apos;s <Mark>size</Mark>.
          </>
        }
        intro="Predictable, all-inclusive deployment packages tailored to institutional student strength and multi-branch infrastructure."
      >
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={`flex h-full flex-col ${
                plan.featured ? 'ring-2 ring-lime shadow-lg' : ''
              }`}
            >
              <span className="eyebrow">{plan.name}</span>
              <h3 className="mt-3 text-2xl">{plan.students}</h3>
              <p className="mt-2 min-h-10 text-sm text-muted">
                {plan.description}
              </p>

              <div className="my-6 border-y border-forest/10 py-5">
                <p className="font-display text-2xl font-extrabold text-ink">
                  Custom Quote
                </p>
                <p className="mt-1 text-sm text-muted">
                  Contact us for pricing tailored to enrollment
                </p>
              </div>

              <ul className="mb-8 flex-1 space-y-3 text-sm text-muted">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="icon text-lg text-teal" aria-hidden="true">
                      check_circle
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                to="/contact#demo-form"
                variant={plan.featured ? 'primary' : 'light'}
                className="w-full"
              >
                Get pricing
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-forest/10 bg-white p-5 text-center text-sm text-muted sm:flex-row sm:justify-center sm:gap-6">
          <span className="font-medium text-ink">
            Every plan includes complete setup &amp; teacher training
          </span>
          <span>6 months of hands-on technical support included</span>
          <span>Automatic updates &amp; regulatory compliance sync</span>
        </div>
      </Section>

      <Section
        tone="mist"
        center
        eyebrow="Got Questions?"
        title={
          <>
            Questions, <Mark>answered</Mark>.
          </>
        }
        intro="Everything administrators and principals need to know about adoption and onboarding."
      >
        <div className="mx-auto max-w-4xl space-y-4 text-left">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-bold text-ink marker:hidden">
                {faq.question}
                <span className="icon shrink-0 transition-transform group-open:rotate-45">
                  add
                </span>
              </summary>
              <div className="border-t border-forest/10 px-5 pb-5 pt-4 leading-7 text-muted">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </Section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl rounded-card bg-lime p-8 shadow-sm md:p-14">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl">
              Not sure where to start? Let&apos;s talk.
            </h2>
            <p className="mt-4 text-lg leading-7 text-ink/85">
              Book a 20-minute discovery call with our Dhanbad campus
              deployment team. We will walk you through a customized
              demonstration tailored to your school.
            </p>
            <Button
              to="/contact#demo-form"
              variant="dark"
              className="mt-8"
            >
              Request a demo
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}