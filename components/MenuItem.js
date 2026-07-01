export default function MenuItem({ item }) {
  return (
    <div className="py-4">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[10px] text-flame/70 shrink-0 mt-1">{String(item.number).padStart(2, '0')}</span>
        <h3 className="font-display italic text-2xl text-espresso whitespace-nowrap">{item.name}</h3>
        <span className="flex-1 border-b border-dotted border-espresso/25 translate-y-[-4px]" aria-hidden="true" />
        <span className="font-mono text-sm text-espresso shrink-0">${item.price}</span>
      </div>
      {item.description && (
        <p className="text-sm text-espresso/55 mt-1 font-serif pl-7">{item.description}</p>
      )}
    </div>
  )
}
