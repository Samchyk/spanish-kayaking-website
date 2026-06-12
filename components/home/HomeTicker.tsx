const ITEMS = [
  'Kayak de Mar',
  'Aguas Bravas',
  'Canoa Canadiense',
  'Slalom',
  'Travesía',
  'Aguas Tranquilas',
  'Dragon Boat',
  'Polo Acuático en Kayak',
  'Descenso de Ríos',
  'Surf de Remo',
  'Canotaje Extremo',
  'Sprint',
]

export default function HomeTicker() {
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="relative overflow-hidden border-y border-border/30 py-4 bg-surface/50 water-shimmer">
      <div className="flex animate-ticker whitespace-nowrap" aria-hidden="true">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 mr-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-primary/60 flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
