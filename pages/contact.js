import Head from 'next/head'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getContent } from '../lib/contentStore'

export default function Contact({ content }) {
  const { site, categories } = content
  const bgImage = categories?.[2]?.image || categories?.[0]?.image

  return (
    <>
      <Head>
        <title>Contact — {site.name}</title>
      </Head>
      <Header site={site} />

      <section className="relative h-[40vh] min-h-[300px] overflow-hidden bg-espresso">
        {bgImage && <Image src={bgImage} alt="" fill sizes="100vw" className="object-cover opacity-60" priority />}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-espresso/20" />
        <div className="relative h-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Come Say Hello</p>
          <h1 className="font-display italic text-6xl md:text-7xl text-paper">Contact</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-20 md:py-24 grid sm:grid-cols-2 gap-12">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-flame mb-2">Address</p>
          <p className="font-serif text-xl text-espresso">{site.address}</p>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-flame mb-2">Phone</p>
          <a href={`tel:${site.phone}`} className="font-serif text-xl text-espresso hover:text-flame transition-colors">{site.phone}</a>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-flame mb-2">Hours</p>
          <ul className="font-serif text-xl text-espresso space-y-1">
            {site.hours.map((h, i) => (
              <li key={i} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="font-mono text-sm text-espresso/50">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-flame mb-2">Order Online</p>
          <ul className="space-y-1">
            {site.orderLinks.map((l, i) => (
              <li key={i}>
                <a href={l.url} target="_blank" rel="noreferrer" className="font-serif text-xl text-espresso hover:text-flame transition-colors">
                  {l.label} →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer site={site} />
    </>
  )
}

export async function getServerSideProps() {
  const content = getContent()
  return { props: { content } }
}
