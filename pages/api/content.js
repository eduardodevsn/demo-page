import { getContent, saveContent } from '../../lib/contentStore'
import { isAuthenticated } from '../../lib/auth'

export default function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json(getContent())
  }

  if (req.method === 'PUT') {
    if (!isAuthenticated(req)) {
      return res.status(401).json({ error: 'No autenticado' })
    }
    try {
      const updated = saveContent(req.body)
      return res.status(200).json(updated)
    } catch (err) {
      return res.status(400).json({ error: 'No se pudo guardar el contenido', detail: String(err) })
    }
  }

  res.setHeader('Allow', ['GET', 'PUT'])
  return res.status(405).end(`Method ${req.method} not allowed`)
}
