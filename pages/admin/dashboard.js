import { useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { isAuthenticated } from '../../lib/auth'
import { getContent } from '../../lib/contentStore'
import { AdminSection, Field, TextInput, TextArea, AddButton, DangerButton } from '../../components/admin/UI'
import ImagePicker from '../../components/admin/ImagePicker'

export default function Dashboard({ content: initialContent }) {
  const [content, setContent] = useState(initialContent)
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState(false)
  const router = useRouter()

  function update(path, value) {
    setContent((prev) => {
      const next = structuredClone(prev)
      let target = next
      for (let i = 0; i < path.length - 1; i++) target = target[path[i]]
      target[path[path.length - 1]] = value
      return next
    })
  }

  async function handleSave() {
    setSaving(true)
    setStatus('')
    const res = await fetch('/api/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(content),
    })
    setSaving(false)
    if (res.ok) {
      setStatus('Cambios guardados ✓')
      setTimeout(() => setStatus(''), 3000)
    } else {
      setStatus('Error al guardar. Intentá de nuevo.')
    }
  }

  async function handleLogout() {
    await fetch('/api/logout', { method: 'POST' })
    router.push('/admin')
  }

  return (
    <>
      <Head>
        <title>Editar sitio — Tutto Calcio</title>
      </Head>

      <div className="min-h-screen bg-paper">
        <div className="sticky top-0 z-40 bg-espresso text-paper-light">
          <div className="max-w-4xl mx-auto px-5 h-16 flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">Tutto Calcio</p>
              <p className="font-display text-2xl tracking-wide -mt-1">Panel de administración</p>
            </div>
            <div className="flex items-center gap-4">
              {status && <span className="font-mono text-xs text-gold">{status}</span>}
              <a href="/" target="_blank" rel="noreferrer" className="font-mono text-xs uppercase tracking-widest text-paper/60 hover:text-paper hidden sm:inline">
                Ver sitio ↗
              </a>
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-gold hover:bg-gold-light text-espresso font-mono text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm disabled:opacity-50"
              >
                {saving ? 'Guardando…' : 'Guardar cambios'}
              </button>
              <button onClick={handleLogout} className="font-mono text-xs uppercase tracking-widest text-paper/50 hover:text-paper">
                Salir
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-5 py-10 space-y-8">
          {/* SITIO */}
          <AdminSection title="Información del negocio" subtitle="Aparece en el header, footer y contacto">
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Nombre">
                <TextInput value={content.site.name} onChange={(e) => update(['site', 'name'], e.target.value)} />
              </Field>
              <Field label="Subtítulo">
                <TextInput value={content.site.subName} onChange={(e) => update(['site', 'subName'], e.target.value)} />
              </Field>
              <Field label="Teléfono">
                <TextInput value={content.site.phone} onChange={(e) => update(['site', 'phone'], e.target.value)} />
              </Field>
              <Field label="Instagram">
                <TextInput value={content.site.instagram} onChange={(e) => update(['site', 'instagram'], e.target.value)} />
              </Field>
            </div>
            <Field label="Dirección">
              <TextInput value={content.site.address} onChange={(e) => update(['site', 'address'], e.target.value)} />
            </Field>

            <Field label="Horarios">
              <div className="space-y-2">
                {content.site.hours.map((h, i) => (
                  <div key={i} className="flex gap-2">
                    <TextInput
                      value={h.day}
                      onChange={(e) => {
                        const hours = [...content.site.hours]
                        hours[i] = { ...hours[i], day: e.target.value }
                        update(['site', 'hours'], hours)
                      }}
                      placeholder="Días"
                    />
                    <TextInput
                      value={h.time}
                      onChange={(e) => {
                        const hours = [...content.site.hours]
                        hours[i] = { ...hours[i], time: e.target.value }
                        update(['site', 'hours'], hours)
                      }}
                      placeholder="Horario"
                    />
                    <DangerButton onClick={() => update(['site', 'hours'], content.site.hours.filter((_, idx) => idx !== i))}>
                      Quitar
                    </DangerButton>
                  </div>
                ))}
                <AddButton onClick={() => update(['site', 'hours'], [...content.site.hours, { day: '', time: '' }])}>
                  + Agregar horario
                </AddButton>
              </div>
            </Field>

            <Field label="Enlaces para ordenar">
              <div className="space-y-2">
                {content.site.orderLinks.map((l, i) => (
                  <div key={i} className="flex gap-2">
                    <TextInput
                      value={l.label}
                      onChange={(e) => {
                        const links = [...content.site.orderLinks]
                        links[i] = { ...links[i], label: e.target.value }
                        update(['site', 'orderLinks'], links)
                      }}
                      placeholder="Nombre (ej. Toast)"
                    />
                    <TextInput
                      value={l.url}
                      onChange={(e) => {
                        const links = [...content.site.orderLinks]
                        links[i] = { ...links[i], url: e.target.value }
                        update(['site', 'orderLinks'], links)
                      }}
                      placeholder="URL"
                    />
                    <DangerButton onClick={() => update(['site', 'orderLinks'], content.site.orderLinks.filter((_, idx) => idx !== i))}>
                      Quitar
                    </DangerButton>
                  </div>
                ))}
                <AddButton onClick={() => update(['site', 'orderLinks'], [...content.site.orderLinks, { label: '', url: '' }])}>
                  + Agregar enlace
                </AddButton>
              </div>
            </Field>
          </AdminSection>

          {/* HERO */}
          <AdminSection title="Portada (Hero)" subtitle="Lo primero que ve alguien al entrar al sitio">
            <Field label="Texto pequeño superior">
              <TextInput value={content.hero.eyebrow} onChange={(e) => update(['hero', 'eyebrow'], e.target.value)} />
            </Field>
            <Field label="Título principal">
              <TextInput value={content.hero.headline} onChange={(e) => update(['hero', 'headline'], e.target.value)} />
            </Field>
            <Field label="Bajada">
              <TextArea value={content.hero.subhead} onChange={(e) => update(['hero', 'subhead'], e.target.value)} />
            </Field>
            <ImagePicker label="Imagen de fondo" value={content.hero.heroImage} onChange={(url) => update(['hero', 'heroImage'], url)} />
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Texto del botón">
                <TextInput value={content.hero.ctaLabel} onChange={(e) => update(['hero', 'ctaLabel'], e.target.value)} />
              </Field>
              <Field label="Link del botón">
                <TextInput value={content.hero.ctaUrl} onChange={(e) => update(['hero', 'ctaUrl'], e.target.value)} />
              </Field>
            </div>
          </AdminSection>

          {/* CATEGORIES */}
          <AdminSection title="Categorías (grilla de fotos grandes)" subtitle="Las 3 tarjetas grandes debajo de la portada">
            <div className="space-y-6">
              {content.categories.map((cat, i) => (
                <div key={i} className="border border-espresso/10 rounded-sm p-4 space-y-3">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Field label="Nombre">
                      <TextInput
                        value={cat.name}
                        onChange={(e) => {
                          const cats = [...content.categories]
                          cats[i] = { ...cats[i], name: e.target.value }
                          update(['categories'], cats)
                        }}
                      />
                    </Field>
                    <Field label="Descripción">
                      <TextInput
                        value={cat.description}
                        onChange={(e) => {
                          const cats = [...content.categories]
                          cats[i] = { ...cats[i], description: e.target.value }
                          update(['categories'], cats)
                        }}
                      />
                    </Field>
                  </div>
                  <ImagePicker
                    label="Foto"
                    value={cat.image}
                    onChange={(url) => {
                      const cats = [...content.categories]
                      cats[i] = { ...cats[i], image: url }
                      update(['categories'], cats)
                    }}
                  />
                </div>
              ))}
            </div>
          </AdminSection>

          {/* ABOUT */}
          <AdminSection title="Nuestra Historia">
            <Field label="Título">
              <TextInput value={content.about.heading} onChange={(e) => update(['about', 'heading'], e.target.value)} />
            </Field>
            <Field label="Texto">
              <TextArea rows={5} value={content.about.body} onChange={(e) => update(['about', 'body'], e.target.value)} />
            </Field>
            <Field label="Cita destacada">
              <TextInput value={content.about.quote} onChange={(e) => update(['about', 'quote'], e.target.value)} />
            </Field>
            <ImagePicker label="Imagen" value={content.about.image} onChange={(url) => update(['about', 'image'], url)} />
            <Field label="Números destacados (ej. años abiertos)">
              <div className="space-y-2">
                {content.about.stats.map((s, i) => (
                  <div key={i} className="flex gap-2">
                    <TextInput
                      value={s.value}
                      onChange={(e) => {
                        const stats = [...content.about.stats]
                        stats[i] = { ...stats[i], value: e.target.value }
                        update(['about', 'stats'], stats)
                      }}
                      placeholder="Número (ej. 6+)"
                    />
                    <TextInput
                      value={s.label}
                      onChange={(e) => {
                        const stats = [...content.about.stats]
                        stats[i] = { ...stats[i], label: e.target.value }
                        update(['about', 'stats'], stats)
                      }}
                      placeholder="Descripción"
                    />
                    <DangerButton onClick={() => update(['about', 'stats'], content.about.stats.filter((_, idx) => idx !== i))}>
                      Quitar
                    </DangerButton>
                  </div>
                ))}
                <AddButton onClick={() => update(['about', 'stats'], [...content.about.stats, { value: '', label: '' }])}>
                  + Agregar número
                </AddButton>
              </div>
            </Field>
          </AdminSection>

          {/* MATCHDAY */}
          <AdminSection title="Día de partido">
            <Field label="Título">
              <TextInput value={content.matchday.heading} onChange={(e) => update(['matchday', 'heading'], e.target.value)} />
            </Field>
            <Field label="Texto">
              <TextArea rows={5} value={content.matchday.body} onChange={(e) => update(['matchday', 'body'], e.target.value)} />
            </Field>
            <ImagePicker label="Imagen" value={content.matchday.image} onChange={(url) => update(['matchday', 'image'], url)} />
          </AdminSection>

          {/* TESTIMONIALS */}
          <AdminSection title="Testimonios de clientes">
            <div className="space-y-4">
              {content.testimonials.map((t, i) => (
                <div key={i} className="border border-espresso/10 rounded-sm p-4 space-y-2">
                  <TextArea
                    rows={2}
                    value={t.quote}
                    onChange={(e) => {
                      const items = [...content.testimonials]
                      items[i] = { ...items[i], quote: e.target.value }
                      update(['testimonials'], items)
                    }}
                    placeholder="Cita del cliente"
                  />
                  <div className="flex gap-2">
                    <TextInput
                      value={t.author}
                      onChange={(e) => {
                        const items = [...content.testimonials]
                        items[i] = { ...items[i], author: e.target.value }
                        update(['testimonials'], items)
                      }}
                      placeholder="Nombre, barrio"
                    />
                    <DangerButton onClick={() => update(['testimonials'], content.testimonials.filter((_, idx) => idx !== i))}>
                      Quitar
                    </DangerButton>
                  </div>
                </div>
              ))}
              <AddButton onClick={() => update(['testimonials'], [...content.testimonials, { quote: '', author: '' }])}>
                + Agregar testimonio
              </AddButton>
            </div>
          </AdminSection>

          {/* MENU */}
          <AdminSection title="Menú" subtitle="Categorías y platos, con número de camiseta">
            <div className="space-y-8">
              {content.menu.categories.map((cat, ci) => (
                <div key={cat.id} className="border border-espresso/10 rounded-sm p-4">
                  <div className="flex gap-2 items-end mb-4">
                    <Field label="Nombre de la categoría">
                      <TextInput
                        value={cat.name}
                        onChange={(e) => {
                          const cats = [...content.menu.categories]
                          cats[ci] = { ...cats[ci], name: e.target.value }
                          update(['menu', 'categories'], cats)
                        }}
                      />
                    </Field>
                    <DangerButton
                      onClick={() => update(['menu', 'categories'], content.menu.categories.filter((_, i) => i !== ci))}
                    >
                      Eliminar categoría
                    </DangerButton>
                  </div>

                  <div className="space-y-3">
                    {cat.items.map((item, ii) => (
                      <div key={ii} className="grid grid-cols-[3rem_1fr_1fr_5rem_auto] gap-2 items-start">
                        <TextInput
                          value={item.number}
                          onChange={(e) => {
                            const cats = [...content.menu.categories]
                            const items = [...cats[ci].items]
                            items[ii] = { ...items[ii], number: e.target.value }
                            cats[ci] = { ...cats[ci], items }
                            update(['menu', 'categories'], cats)
                          }}
                          placeholder="#"
                        />
                        <TextInput
                          value={item.name}
                          onChange={(e) => {
                            const cats = [...content.menu.categories]
                            const items = [...cats[ci].items]
                            items[ii] = { ...items[ii], name: e.target.value }
                            cats[ci] = { ...cats[ci], items }
                            update(['menu', 'categories'], cats)
                          }}
                          placeholder="Nombre del plato"
                        />
                        <TextInput
                          value={item.description}
                          onChange={(e) => {
                            const cats = [...content.menu.categories]
                            const items = [...cats[ci].items]
                            items[ii] = { ...items[ii], description: e.target.value }
                            cats[ci] = { ...cats[ci], items }
                            update(['menu', 'categories'], cats)
                          }}
                          placeholder="Descripción"
                        />
                        <TextInput
                          value={item.price}
                          onChange={(e) => {
                            const cats = [...content.menu.categories]
                            const items = [...cats[ci].items]
                            items[ii] = { ...items[ii], price: e.target.value }
                            cats[ci] = { ...cats[ci], items }
                            update(['menu', 'categories'], cats)
                          }}
                          placeholder="Precio"
                        />
                        <DangerButton
                          onClick={() => {
                            const cats = [...content.menu.categories]
                            cats[ci] = { ...cats[ci], items: cats[ci].items.filter((_, i) => i !== ii) }
                            update(['menu', 'categories'], cats)
                          }}
                        >
                          Quitar
                        </DangerButton>
                      </div>
                    ))}
                    <AddButton
                      onClick={() => {
                        const cats = [...content.menu.categories]
                        cats[ci] = { ...cats[ci], items: [...cats[ci].items, { number: '', name: '', description: '', price: '' }] }
                        update(['menu', 'categories'], cats)
                      }}
                    >
                      + Agregar plato
                    </AddButton>
                  </div>
                </div>
              ))}

              <AddButton
                onClick={() =>
                  update(['menu', 'categories'], [
                    ...content.menu.categories,
                    { id: `cat-${Date.now()}`, name: 'Nueva categoría', items: [] },
                  ])
                }
              >
                + Agregar categoría
              </AddButton>
            </div>
          </AdminSection>

          {/* GALLERY */}
          <AdminSection title="Galería">
            <div className="grid sm:grid-cols-2 gap-4">
              {content.gallery.map((src, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <ImagePicker
                    label={`Foto ${i + 1}`}
                    value={src}
                    onChange={(url) => {
                      const gallery = [...content.gallery]
                      gallery[i] = url
                      update(['gallery'], gallery)
                    }}
                  />
                  <DangerButton onClick={() => update(['gallery'], content.gallery.filter((_, idx) => idx !== i))}>
                    Quitar
                  </DangerButton>
                </div>
              ))}
            </div>
            <AddButton onClick={() => update(['gallery'], [...content.gallery, ''])}>+ Agregar foto</AddButton>
          </AdminSection>

          <div className="flex justify-end pb-16">
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-gold hover:bg-gold-light text-espresso font-mono text-sm uppercase tracking-widest px-8 py-3.5 rounded-sm disabled:opacity-50"
            >
              {saving ? 'Guardando…' : 'Guardar todos los cambios'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export async function getServerSideProps({ req }) {
  if (!isAuthenticated(req)) {
    return { redirect: { destination: '/admin', permanent: false } }
  }
  const content = getContent()
  return { props: { content } }
}
