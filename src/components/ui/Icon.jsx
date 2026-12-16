export default function Icon({ name, className = '' }) {
  return <span aria-hidden="true" className={`icon ${className}`}>{name}</span>
}
export const Badge = ({ icon, className = 'bg-mint' }) => (
  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${className}`}><Icon name={icon} /></span>
)
export const Mark = ({ children }) => <span className="rounded-lg bg-lime px-2 text-ink">{children}</span>
