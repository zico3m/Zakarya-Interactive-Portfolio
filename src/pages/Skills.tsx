interface SkillsProps {
  onBack: () => void
  t: any
  isRTL: boolean
}

const CATEGORIES = [
  {
    key: 'software' as const,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
      />
    ),
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    ringColor: 'ring-cyan-500/30',
    accentBar: 'from-cyan-400 to-sky-500',
    glowShadow: 'hover:shadow-[0_20px_60px_-20px_rgba(6,182,212,0.55)]',
    hoverBorder: 'hover:border-cyan-500/50',
  },
  {
    key: 'mobile' as const,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
      />
    ),
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    ringColor: 'ring-emerald-500/30',
    accentBar: 'from-emerald-400 to-teal-500',
    glowShadow: 'hover:shadow-[0_20px_60px_-20px_rgba(16,185,129,0.55)]',
    hoverBorder: 'hover:border-emerald-500/50',
  },
  {
    key: 'ai' as const,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    ),
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    ringColor: 'ring-purple-500/30',
    accentBar: 'from-purple-400 to-fuchsia-500',
    glowShadow: 'hover:shadow-[0_20px_60px_-20px_rgba(168,85,247,0.55)]',
    hoverBorder: 'hover:border-purple-500/50',
  },
  {
    key: 'data' as const,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      />
    ),
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    ringColor: 'ring-blue-500/30',
    accentBar: 'from-blue-400 to-indigo-500',
    glowShadow: 'hover:shadow-[0_20px_60px_-20px_rgba(59,130,246,0.55)]',
    hoverBorder: 'hover:border-blue-500/50',
  },
  {
    key: 'databases' as const,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
      />
    ),
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    ringColor: 'ring-amber-500/30',
    accentBar: 'from-amber-400 to-orange-500',
    glowShadow: 'hover:shadow-[0_20px_60px_-20px_rgba(245,158,11,0.55)]',
    hoverBorder: 'hover:border-amber-500/50',
  },
  {
    key: 'tools' as const,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
      />
    ),
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    ringColor: 'ring-orange-500/30',
    accentBar: 'from-orange-400 to-red-500',
    glowShadow: 'hover:shadow-[0_20px_60px_-20px_rgba(249,115,22,0.55)]',
    hoverBorder: 'hover:border-orange-500/50',
  },
]

export default function Skills({ t, isRTL }: SkillsProps) {
  const sp = t.skillsPage
  const countLabel = sp.skillCount || (isRTL ? 'مهارة' : 'skills')

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-500">
      {/* Background Orbs (fixed so they stay visible while scrolling) */}
      <div className="animate-orb pointer-events-none fixed -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="animate-orb-reverse pointer-events-none fixed -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <main className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
        {/* ============ Page Header ============ */}
        <div className="animate-fade-up mb-16 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            {sp.title.split(' ')[0]}{' '}
            <span className="animate-gradient bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {sp.title.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-base text-[var(--text-400)] md:text-lg">
            {sp.subtitle}
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
        </div>

        {/* ============ Skills Grid ============ */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => {
            const skills: string[] = sp.skills[cat.key] || []
            return (
              <div
                key={cat.key}
                className={`animate-fade-up-d${Math.min(i + 1, 6)} group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 ${cat.hoverBorder} ${cat.glowShadow}`}
              >
                {/* Colored accent bar (fades in on hover) */}
                <div
                  className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${cat.accentBar} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                {/* Category Header */}
                <div className="mb-5 flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${cat.bgColor} ${cat.color} ring-1 ${cat.ringColor} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      {cat.icon}
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold text-[var(--text)] transition-colors duration-300 group-hover:text-cyan-400">
                      {sp.categories[cat.key]}
                    </h3>
                    <p className="text-xs text-[var(--text-400)]">
                      {skills.length} {countLabel}
                    </p>
                  </div>
                </div>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={index}
                      className="cursor-default rounded-md border border-[var(--border-subtle)] bg-white/[0.03] px-2.5 py-1 text-xs text-[var(--text-300)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}