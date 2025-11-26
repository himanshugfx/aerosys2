import Hero from './_components/hero'

import ContactInfo from './_components/contact-info'

import ContactForm from './_components/contact-form'

import Map from './_components/map'

export const revalidate = 60 // revalidate this page every 60 seconds

export default function Page() {
  return (
    <main>
      <Hero />

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row">
          <ContactInfo />
          <ContactForm />
        </div>

        <Map />
      </section>
    </main>
  )
}
