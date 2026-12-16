const ROWS = [['01','Aarav Sharma',76,19,95,'A1'],['02','Priya Sen',72,18,90,'A1'],['03','Rahul Verma',68,16,84,'A2']]
const note = 'absolute z-10 hidden rounded-2xl p-4 shadow-2xl sm:block'
export default function LaptopMockup() {
  return (
    <div className="relative min-w-0">
      <div className={`${note} -left-4 -top-10 bg-white text-ink`}><p className="text-xs font-semibold uppercase text-leaf">Attendance Synced</p><p className="text-sm font-semibold">SMS alert sent to 2 parents</p></div>
      <div className={`${note} -bottom-8 -right-4 bg-ink text-white`}><p className="text-xs uppercase text-white/60">CBSE Term-1 Rubrics</p><p className="text-sm font-semibold text-lime">Grades Auto-Calculated</p></div>
      <div className="rounded-card bg-ink p-3 shadow-2xl">
        <p className="py-2 text-center text-xs text-white/60">portal.eakpustak.com/teacher/class-9b/grading</p>
        <div className="space-y-3 overflow-x-auto rounded-2xl bg-mist p-4 text-xs text-ink">
          <div className="flex justify-between gap-2"><div><h4 className="text-base font-bold">Grade 9-B • Class Teacher Desk</h4><p className="text-muted">Subject: Mathematics & Science • Term 1 Assessment</p></div><span className="eyebrow h-fit">Class Active · Auto-saved</span></div>
          <div className="card flex flex-wrap items-center justify-between gap-2 !p-3"><p><b>38 Present</b> · <b className="text-red-700">2 Absent</b> | Roll call finished at 08:15 AM</p><div className="flex gap-2"><button className="rounded-lg bg-mint px-3 py-1">Mark All Present</button><button className="rounded-lg bg-forest px-3 py-1 text-white">Notify Parents</button></div></div>
          <div className="card !p-3">
            <p className="mb-2 flex justify-between"><b>Marks Entry Sheet (Mid-Term Exam)</b><span className="text-muted">CBSE Grading Matrix (A1 to D)</span></p>
            <table className="w-full text-center">
              <thead className="text-muted"><tr>{['Roll','Student Name','Mid-Term (80)','Assign (20)','Total (100)','Grade'].map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{ROWS.map(([roll, name, mid, assign, total, grade]) => <tr key={roll} className="border-t border-mist"><td className="py-2">{roll}</td><td className="font-semibold">{name}</td><td>{mid}</td><td>{assign}</td><td className="font-bold text-leaf">{total} / 100</td><td><span className="rounded-full bg-lime px-2 font-bold">{grade}</span></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
