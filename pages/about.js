import Head from 'next/head'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getContent } from '../lib/contentStore'

export default function About({ content }) {
  const { site, about, matchday } = content

  return (
    <>
      <Head>
        <title>About — {site.name}</title>
      </Head>
      <Header site={site} />

      <section className="relative h-[55vh] min-h-[380px] overflow-hidden bg-espresso">
        <Image src={about.image} alt="" fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-espresso/10" />
        <div className="relative h-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-3">{site.name}</p>
          <h1 className="font-display italic text-6xl md:text-7xl text-paper">About Us</h1>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20 md:py-24">
        <h2 className="font-display italic text-5xl text-espresso mb-6">{about.heading}</h2>
        <p className="font-serif text-espresso/75 text-lg leading-relaxed">{about.body}</p>
        <blockquote className="font-display italic text-3xl text-espresso border-l-2 border-flame/50 pl-6 mt-10">
          “{about.quote}”
        </blockquote>
        <div className="flex gap-14 mt-12">
          {about.stats.map((s, i) => (
            <div key={i}>
              <div className="font-display italic text-4xl text-flame">{s.value}</div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-espresso/50 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative h-[50vh] min-h-[360px] overflow-hidden bg-pitch">
        <Image src={matchday.image} alt="" fill sizes="100vw" className="object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/40 to-transparent" />
        <div className="relative h-full max-w-6xl mx-auto px-6 flex flex-col justify-center max-w-lg">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-4">Match Day</p>
          <h2 className="font-display italic text-4xl text-paper mb-4 max-w-md">{matchday.heading}</h2>
          <p className="font-serif text-paper/85 leading-relaxed max-w-md">{matchday.body}</p>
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
