import { useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { isAuthenticated } from '../../lib/auth'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    setLoading(false)
    if (res.ok) {
      router.push('/admin/dashboard')
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.error || 'No se pudo iniciar sesión')
    }
  }

  return (
    <>
      <Head>
        <title>Panel de administración — Tutto Calcio</title>
      </Head>
      <div className="min-h-screen bg-espresso flex items-center justify-center px-5">
        <form onSubmit={handleSubmit} className="w-full max-w-sm bg-paper-light rounded-sm p-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-flame mb-2">Tutto Calcio</p>
          <h1 className="font-display text-4xl tracking-wide text-espresso mb-6">Panel de administración</h1>

          <label className="block font-mono text-xs uppercase tracking-widest text-espresso/60 mb-2">
            Contraseña
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-espresso/20 rounded-sm px-3 py-2.5 font-serif text-espresso mb-4 focus-visible:outline-gold"
            autoFocus
          />

          {error && <p className="text-flame text-sm font-mono mb-4">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-espresso hover:bg-espresso-light text-paper-light font-mono text-xs uppercase tracking-widest py-3 rounded-sm transition-colors disabled:opacity-50"
          >
            {loading ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
      </div>
    </>
  )
}

export async function getServerSideProps({ req }) {
  if (isAuthenticated(req)) {
    return { redirect: { destination: '/admin/dashboard', permanent: false } }
  }
  return { props: {} }
}
