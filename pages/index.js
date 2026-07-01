import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { getContent } from '../lib/contentStore'

export default function Home({ content }) {
  const { site, hero, categories, about, matchday, testimonials, gallery } = content

  return (
    <>
      <Head>
        <title>{site.name} — {site.subName}</title>
        <meta name="description" content={hero.subhead} />
      </Head>

      <Header site={site} />

      {/* HERO — full bleed, image at full strength */}
      <section className="relative h-[92vh] min-h-[560px] w-full overflow-hidden bg-espresso">
        <Image
          src={hero.heroImage}
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/25 to-espresso/10" />

        <div className="relative h-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold mb-5">{hero.eyebrow}</p>
          <h1 className="font-display italic text-6xl sm:text-8xl leading-[1] text-paper max-w-3xl">
            {hero.headline}
          </h1>
          <p className="font-serif text-lg text-paper/85 max-w-lg mt-6">{hero.subhead}</p>
          <div className="flex flex-wrap gap-4 mt-9">
            <Link
              href={hero.ctaUrl}
              className="bg-gold hover:bg-gold-light text-espresso font-mono text-[11px] uppercase tracking-[0.2em] px-7 py-4 transition-colors"
            >
              {hero.ctaLabel}
            </Link>
            {site.orderLinks?.[0] && (
              <a
                href={site.orderLinks[0].url}
                target="_blank"
                rel="noreferrer"
                className="border border-paper/50 hover:border-gold hover:text-gold text-paper font-mono text-[11px] uppercase tracking-[0.2em] px-7 py-4 transition-colors"
              >
                Order Online
              </a>
            )}
          </div>
        </div>

        <div className="absolute bottom-6 right-6 hidden sm:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/60">
          Scroll
          <span className="block w-px h-8 bg-paper/40" />
        </div>
      </section>

      {/* CATEGORIES — big photography grid */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-flame mb-4">Explore</p>
          <h2 className="font-display italic text-5xl text-espresso">What We Make</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-3">
          {categories.map((cat, i) => (
            <Link key={i} href={cat.link} className="group relative aspect-[3/4] overflow-hidden block">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="font-display italic text-3xl text-paper">{cat.name}</h3>
                <p className="font-serif text-sm text-paper/75 mt-1">{cat.description}</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  View Menu →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STORY — big image + stats + quote */}
      <section className="bg-paper">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={about.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-flame mb-4">Our Story</p>
            <h2 className="font-display italic text-5xl text-espresso mb-6 leading-tight">{about.heading}</h2>
            <p className="font-serif text-espresso/70 leading-relaxed text-lg">{about.body}</p>
            <blockquote className="font-display italic text-2xl text-espresso border-l-2 border-flame/50 pl-5 mt-8">
              “{about.quote}”
            </blockquote>
            <div className="flex gap-12 mt-10">
              {about.stats.map((s, i) => (
                <div key={i}>
                  <div className="font-display italic text-4xl text-flame">{s.value}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-espresso/50 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            <Link
              href="/about"
              className="inline-block mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-espresso border-b border-espresso/40 hover:border-flame hover:text-flame pb-1"
            >
              Learn more →
            </Link>
          </div>
        </div>
      </section>

      {/* MATCH DAY — cinematic full bleed banner */}
      <section className="relative h-[70vh] min-h-[460px] overflow-hidden bg-pitch">
        <Image src={matchday.image} alt="" fill sizes="100vw" className="object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/40 to-transparent" />
        <div className="relative h-full max-w-6xl mx-auto px-6 flex flex-col justify-center max-w-lg">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-4">Match Day</p>
          <h2 className="font-display italic text-5xl text-paper mb-5 max-w-md">{matchday.heading}</h2>
          <p className="font-serif text-paper/85 text-lg leading-relaxed max-w-md">{matchday.body}</p>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-espresso text-paper">
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-28">
          <div className="text-center mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-4">★★★★★ 4.9 average</p>
            <h2 className="font-display italic text-5xl">What Regulars Say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((t, i) => (
              <div key={i} className="border-t border-gold/25 pt-6">
                <p className="font-serif text-paper/85 italic leading-relaxed">“{t.quote}”</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold/70 mt-5">{t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="text-center mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-flame mb-4">Follow Along</p>
          <h2 className="font-display italic text-5xl text-espresso">From the Bar</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {gallery.map((src, i) => (
            <div key={i} className={`relative overflow-hidden ${i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-square'}`}>
              <Image src={src} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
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
