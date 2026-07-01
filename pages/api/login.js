import { checkPassword, createSessionCookie } from '../../lib/auth'

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).end()
  }

  const { password } = req.body || {}

  if (!password || !checkPassword(password)) {
    return res.status(401).json({ error: 'Contraseña incorrecta' })
  }

  res.setHeader('Set-Cookie', createSessionCookie())
  return res.status(200).json({ ok: true })
}
