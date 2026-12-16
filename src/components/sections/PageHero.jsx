export default function PageHero({ title, text, children, visual }) {
  return (
    <section className="bg-gradient-to-b from-forest to-teal px-5 pb-24 pt-40 text-center text-white">
      <h1 className="mx-auto max-w-4xl text-4xl md:text-7xl">{title}</h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">{text}</p>
      {children && <div className="mt-10 flex flex-wrap justify-center gap-4">{children}</div>}
      {visual}
    </section>
  )
}
