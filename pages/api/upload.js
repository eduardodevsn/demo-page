import fs from 'fs'
import path from 'path'
import { isAuthenticated } from '../../lib/auth'

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
}

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads')

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).end()
  }

  if (!isAuthenticated(req)) {
    return res.status(401).json({ error: 'No autenticado' })
  }

  const { filename, dataUrl } = req.body || {}
  if (!filename || !dataUrl) {
    return res.status(400).json({ error: 'Falta filename o dataUrl' })
  }

  const match = dataUrl.match(/^data:(image\/\w+);base64,(.+)$/)
  if (!match) {
    return res.status(400).json({ error: 'Formato de imagen inválido' })
  }

  const ext = match[1].split('/')[1]
  const base64Data = match[2]
  const safeName = filename.replace(/[^a-zA-Z0-9.-]/g, '_')
  const finalName = `${Date.now()}-${safeName}.${ext}`.replace(`.${ext}.${ext}`, `.${ext}`)

  try {
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true })
    }
    fs.writeFileSync(path.join(UPLOAD_DIR, finalName), Buffer.from(base64Data, 'base64'))
    return res.status(200).json({ url: `/uploads/${finalName}` })
  } catch (err) {
    return res.status(500).json({ error: 'No se pudo guardar la imagen', detail: String(err) })
  }
}
