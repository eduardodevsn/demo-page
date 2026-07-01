import { useRef, useState } from 'react'
import { Field, TextInput } from './UI'

export default function ImagePicker({ label, value, onChange }) {
  const fileRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = reject
        reader.readAsDataURL(file)
      })
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name.replace(/\.[^/.]+$/, ''), dataUrl }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Error al subir')
      onChange(data.url)
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <Field label={label}>
      <div className="flex items-start gap-4">
        {value && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="w-24 h-24 object-cover rounded-sm border border-espresso/10 shrink-0" />
        )}
        <div className="flex-1 space-y-2">
          <TextInput
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="URL de la imagen"
          />
          <div className="flex items-center gap-3">
            <label className="font-mono text-[11px] uppercase tracking-widest text-pitch cursor-pointer hover:text-pitch-light">
              {uploading ? 'Subiendo…' : 'Subir imagen desde tu equipo'}
              <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
            </label>
          </div>
          {error && <p className="text-flame text-xs font-mono">{error}</p>}
        </div>
      </div>
    </Field>
  )
}
