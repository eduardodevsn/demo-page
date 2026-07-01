import Head from 'next/head'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import MenuItem from '../components/MenuItem'
import { getContent } from '../lib/contentStore'

export default function MenuPage({ content }) {
  const { site, menu, categories } = content
  const heroImage = categories?.[0]?.image

  return (
    <>
      <Head>
        <title>Menu — {site.name}</title>
      </Head>
      <Header site={site} />

      <section className="relative h-[45vh] min-h-[340px] overflow-hidden bg-espresso">
        {heroImage && <Image src={heroImage} alt="" fill sizes="100vw" className="object-cover opacity-70" priority />}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-espresso/20" />
        <div className="relative h-full max-w-6xl mx-auto px-6 flex flex-col justify-end pb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold mb-3">Crafted daily</p>
          <h1 className="font-display italic text-6xl md:text-7xl text-paper">Our Menu</h1>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-6 pt-16 md:pt-20 text-center">
        <p className="font-serif text-espresso/65 text-lg leading-relaxed">
          Every recipe and every product is crafted with care, precision, and the unmistakable
          flavors of Italy. This is not fast casual — this is curated Italian hospitality.
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 space-y-24 md:space-y-32">
        {menu.categories.map((cat, i) => {
          const catImage = categories?.[i]?.image
          const reversed = i % 2 === 1
          return (
            <section key={cat.id} className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
              {catImage && (
                <div className={`relative aspect-[4/5] overflow-hidden ${reversed ? 'md:order-2' : ''}`}>
                  <Image
                    src={catImage}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className={catImage ? '' : 'md:col-span-2 max-w-2xl mx-auto w-full'}>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-flame mb-3">
                  {String(i + 1).padStart(2, '0')} / {menu.categories.length}
                </p>
                <h2 className="font-display italic text-5xl text-espresso mb-2">{cat.name}</h2>
                {categories?.[i]?.description && (
                  <p className="font-serif text-espresso/55 italic mb-6">{categories[i].description}</p>
                )}
                <div className="mt-6">
                  {cat.items.map((item) => (
                    <MenuItem key={item.number} item={item} />
                  ))}
                </div>
              </div>
            </section>
          )
        })}
      </div>

      <Footer site={site} />
    </>
  )
}

export async function getServerSideProps() {
  const content = getContent()
  return { props: { content } }
}
