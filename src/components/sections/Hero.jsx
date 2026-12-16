import { useRef } from 'react'
import Button from '../ui/Button'
import Icon, { Mark } from '../ui/Icon'
import TabletMockup from './TabletMockup'
import IMG from '../../data/images'

const float = 'absolute z-10 hidden rounded-2xl bg-white/90 p-4 text-left text-ink shadow-xl backdrop-blur lg:block'
export default function Hero() {
  const video = useRef(null)
  return (
    <section style={{ background: "linear-gradient(180deg,#0F2E23 0%,#13382B 15%,#194636 30%,#205743 45%,#35745B 60%,#76A893 75%,#D6E8E0 90%,#FFF 100%)" }} className="px-5 pb-20 pt-32 text-center text-white">
      <p className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs">An IIT (ISM) Dhanbad Student Initiative | Next-Gen Education Ecosystem</p>
      <h1 className="mx-auto mt-6 max-w-5xl text-5xl md:text-7xl">A <Mark>calmer</Mark>, more connected way to run school.</h1>
      <p className="mx-auto mt-6 max-w-2xl text-xl text-white/85">Learning tablets, school ERP, and modern campus websites—purpose-built together so students focus and academic leaders see everything.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Button to="/#demo">Request a demo</Button>
        <Button to="/#solutions" variant="light">Explore solutions</Button>
      </div>
      <button className="mt-4 text-sm underline underline-offset-4" onClick={() => video.current.showModal()}>Watch the 90-second platform tour</button>
      <div className="relative mx-auto mt-16 max-w-5xl">
        <div className={`${float} -left-12 top-16`}><p className="text-xs uppercase text-muted">Attendance Live</p><p className="font-display text-2xl font-extrabold">94.2%</p><p className="text-xs text-leaf">▲ +3.1% vs prev</p></div>
        <div className={`${float} -right-12 top-8`}>
          <p className="text-xs uppercase text-muted">Term 1 Fees · Automated</p><p className="font-display text-2xl font-extrabold">₹48,20,500</p>
          <div className="flex h-8 items-end gap-1">{['h-3','h-5','h-7','h-6','h-8'].map(h => <i key={h} className={`w-3 rounded-t bg-leaf ${h}`} />)}</div>
        </div>
        <div className={`${float} -right-6 bottom-8`}><p className="text-sm font-semibold"><Icon name="verified" /> Exam Results Prepared</p><p className="text-xs text-muted">1,420 Grade reports generated</p></div>
        <TabletMockup />
      </div>
      <dialog ref={video} className="w-full max-w-3xl rounded-card bg-forest p-6 text-white backdrop:bg-black/80">
        <div className="mb-4 flex justify-between gap-4"><h3>EAK Pustak 90-Second Platform Tour</h3><button onClick={() => video.current.close()}>Close</button></div>
        <div className="relative"><img src={IMG[5]} alt="Teacher presenting with the EAK Pustak tablet" className="aspect-video w-full rounded-2xl object-cover opacity-60" /><span className="absolute inset-0 m-auto h-fit w-fit rounded-full bg-black/60 px-4 py-1 text-sm">Stream video preview</span></div>
        <p className="mt-4 text-xs text-white/60">Filmed live at Dhanbad educational partner campuses. Demonstrates USMS ERP sync & e-reader app lock.</p>
      </dialog>
    </section>
  )
}
