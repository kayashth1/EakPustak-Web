import Button from '../ui/Button'
import { CONTACT } from '../../data/content'

const FIELDS = [['school', 'School or institution', 'text'], ['name', 'Your name', 'text'], ['phone', 'Phone number', 'tel']]

export default function DemoForm() {
  // Opens the visitor's mail app. Swap for your API call when the backend is ready.
  function handleSubmit(e) {
    e.preventDefault()
    const body = [...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`).join('\n')
    window.location.href = `mailto:${CONTACT.email}?subject=Demo request&body=${encodeURIComponent(body)}`
  }
  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4 rounded-3xl bg-white p-8 shadow-sm">
      {FIELDS.map(([name, label, type]) => (
        <label key={name} className="block text-sm font-semibold">{label}<input required name={name} type={type} className="field" /></label>
      ))}
      <label className="block text-sm font-semibold">Students
        <select name="students" className="field">{['Under 500', '500 to 1,500', '1,500 to 3,000', 'Over 3,000'].map(o => <option key={o}>{o}</option>)}</select>
      </label>
      <Button type="submit" variant="dark" className="w-full">Request a demo</Button>
    </form>
  )
}
