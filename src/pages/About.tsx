/* ============ Types ============ */
interface AboutPageData {
  title: string
  whoIAmTitle: string
  whoIAmSubtitle: string
  whoIAmText1: string
  whoIAmText2: string
  whoIAmText3: string
  whoIAmQuote: string
  careerTitle: string
  career1Title: string
  career1Text: string
  career2Title: string
  career2Text: string
  career3Title: string
  career3Text: string
  career4Title: string
  career4Text: string
}

interface AboutProps {
  onBack: () => void
  t: {
    aboutPage: AboutPageData
    backToHome: string
  }
  isRTL: boolean
  theme: string
}

/* ============ Component ============ */
function About({ t }: AboutProps) {
  const a = t.aboutPage

  const careerCards = [
    { icon: '📈', title: a.career1Title, text: a.career1Text },
    { icon: '🎓', title: a.career2Title, text: a.career2Text },
    { icon: '🏢', title: a.career3Title, text: a.career3Text },
    { icon: '💻', title: a.career4Title, text: a.career4Text },
  ]

  return (
    <main className="relative mx-auto max-w-6xl px-6 py-16">
      {/* Background orbs */}
      <div className="animate-orb pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="animate-orb-reverse pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      {/* Back button */}
      {/* <button
        onClick={onBack}
        className="animate-fade-up mb-10 inline-flex items-center gap-2 text-sm text-[var(--text-300)] transition hover:text-cyan-400"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={isRTL ? 'M9 5l7 7-7 7' : 'M15 19l-7-7 7-7'}
          />
        </svg>
        {t.backToHome}
      </button> */}

      {/* Page title */}
      <div className="animate-fade-up mb-16">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          <span className="animate-gradient bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {a.title}
          </span>
        </h1>
      </div>

      {/* ===== Who I Am ===== */}
      <section className="relative z-10 mb-24">
        <div className="animate-fade-up mb-10">
          <h2 className="mb-2 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            {a.whoIAmTitle}
          </h2>
          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-400">
            {a.whoIAmSubtitle}
          </p>
          <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
        </div>

        <div className="animate-fade-up-d1 max-w-4xl space-y-5">
          <p className="text-lg leading-8 text-[var(--text-200)] md:text-xl">
            {a.whoIAmText1}
          </p>
          <p className="text-base leading-8 text-[var(--text-300)]">
            {a.whoIAmText2}
          </p>
          <p className="text-base leading-8 text-[var(--text-300)]">
            {a.whoIAmText3}
          </p>
        </div>

        {/* Highlighted quote */}
        <blockquote className="animate-fade-up-d2 relative mt-10 max-w-4xl overflow-hidden rounded-2xl border border-cyan-500/20 bg-[var(--bg-card)] p-6 md:p-8">
          <div className="absolute inset-y-0 start-0 w-1 bg-gradient-to-b from-cyan-400 to-blue-500" />
          <p className="text-base italic leading-8 text-[var(--text-200)] md:text-lg">
            {a.whoIAmQuote}
          </p>
        </blockquote>
      </section>

      {/* ===== Career Direction ===== */}
      <section className="relative z-10">
        <div className="animate-fade-up mb-12">
          <h2 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            {a.careerTitle}
          </h2>
          <div className="h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {careerCards.map((c, i) => (
            <div
              key={c.title}
              className={`animate-fade-up-d${Math.min(i + 3, 6)} group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_25px_70px_-25px_rgba(6,182,212,0.55)]`}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-2xl ring-1 ring-white/10">
                {c.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[var(--text)]">
                {c.title}
              </h3>
              <p className="text-sm leading-7 text-[var(--text-400)]">{c.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default About