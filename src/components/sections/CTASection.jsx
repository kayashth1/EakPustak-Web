import Button from '../ui/Button'
export default function CTASection() {
  return (
    <section className="bg-lime px-5 py-20 text-center">
      <h2 className="text-3xl md:text-5xl">See EAK Pustak in your school</h2>
      <Button to="/contact" variant="dark" className="mt-8">Request a demo</Button>
    </section>
  )
}
