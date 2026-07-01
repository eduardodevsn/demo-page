export function AdminSection({ title, subtitle, children }) {
  return (
    <section className="bg-white border border-espresso/10 rounded-sm p-6 md:p-8">
      <h2 className="font-display text-3xl tracking-wide text-espresso mb-1">{title}</h2>
      {subtitle && <p className="font-mono text-xs text-espresso/50 mb-6">{subtitle}</p>}
      <div className="space-y-5 mt-4">{children}</div>
    </section>
  )
}

export function Field({ label, children }) {
  return (
    <div>
      <label className="block font-mono text-[11px] uppercase tracking-widest text-espresso/50 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full border border-espresso/20 rounded-sm px-3 py-2 font-serif text-espresso text-sm focus-visible:outline-gold'

export function TextInput(props) {
  return <input {...props} className={inputClass} />
}

export function TextArea(props) {
  return <textarea {...props} className={inputClass + ' resize-y'} rows={props.rows || 3} />
}

export function DangerButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="text-flame hover:text-flame-dark font-mono text-[11px] uppercase tracking-widest"
    >
      {children}
    </button>
  )
}

export function AddButton({ children, ...props }) {
  return (
    <button
      {...props}
      className="border border-pitch text-pitch hover:bg-pitch hover:text-paper-light transition-colors font-mono text-[11px] uppercase tracking-widest px-3 py-2 rounded-sm"
    >
      {children}
    </button>
  )
}
