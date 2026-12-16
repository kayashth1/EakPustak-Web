export default function Card({ title, text, className = 'bg-white', children }) {
  return (
    <article className={`rounded-3xl p-8 text-ink shadow-sm ${className}`}>
      <h3 className="text-xl">{title}</h3>
      <p className="mt-3 text-muted">{text}</p>
      {children}
    </article>
  )
}
