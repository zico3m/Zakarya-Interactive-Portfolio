interface CertificateFiltersProps {
  activeFilter: string
  setActiveFilter: (filter: string) => void
  filters: Record<string, string>
}

export default function CertificateFilters({
  activeFilter,
  setActiveFilter,
  filters,
}: CertificateFiltersProps) {

  const categories = [
    'all',
    'academic',
    'professional',
    'training',
  ]

  return (
    <div className="mb-10 flex flex-wrap justify-center gap-3">
      {categories.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
            activeFilter === filter
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-300)] hover:border-cyan-400/50 hover:text-cyan-400'
          }`}
        >
          {filters[filter]}
        </button>
      ))}
    </div>
  )
}