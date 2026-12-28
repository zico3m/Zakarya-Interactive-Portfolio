interface EducationProps {
  onBack: () => void
  setCurrentPage: (page: string) => void
  t: any
  isRTL: boolean
}

export default function Education({ setCurrentPage, t }: EducationProps)  {
  const ep = t.educationPage

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-500">
      {/* Background Effects (fixed so they stay visible while scrolling) */}
      <div className="animate-orb pointer-events-none fixed -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="animate-orb-reverse pointer-events-none fixed -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />


      <main className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">

        {/* ============ Page Header ============ */}
        <div className="animate-fade-up mb-16 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            {ep.title.split(' ')[0]}{' '}
            <span className="animate-gradient bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {ep.title.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-base text-[var(--text-400)] md:text-lg">{ep.subtitle}</p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
        </div>

        {/* ============ Academic Background ============ */}
        <section className="animate-fade-up-d1 mb-20">
          <div className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-6 backdrop-blur-xl transition hover:border-cyan-500/30 md:p-8">
            <div className="flex flex-col items-start gap-4 sm:flex-row">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20 transition group-hover:scale-110">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-[var(--text)] md:text-2xl">{ep.degree}</h2>
                <p className="mt-1 text-cyan-400">
                  {ep.university}{' '}
                  <span className="text-[var(--text-400)]">| {ep.year}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-300)] md:text-base">{ep.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ Academic Highlights ============ */}
        <section className="mb-20">
          <div className="animate-fade-up mb-8 flex items-center gap-3">
            <div className="h-8 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-blue-500" />
            <h2 className="text-2xl font-bold text-[var(--text)]">Academic Highlights</h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {/* ---- Grade Card (Featured) ---- */}
            <div className="animate-fade-up-d2 group relative overflow-hidden rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/[0.08] to-blue-500/[0.05] p-6 text-center backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-cyan-500/60 hover:shadow-[0_20px_60px_-20px_rgba(6,182,212,0.5)] sm:col-span-2 md:col-span-1">
              {/* Accent top bar */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500" />

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-500/30 transition group-hover:scale-110">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>

              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-400)]">
                {ep.highlights.gradeTitle}
              </h3>

              {/* ====== 87.92% + 3.5 GPA ====== */}
              <div className="mt-4 flex flex-col items-center gap-2">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-5xl font-extrabold leading-none text-transparent md:text-6xl">
                    87.92
                  </span>
                  <span className="text-2xl font-bold text-cyan-400">%</span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1">
                  <svg
                    className="h-3.5 w-3.5 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-xs font-bold text-cyan-300">3.5 / 4.0 GPA</span>
                </div>
              </div>

              <p className="mt-3 text-xs text-[var(--text-400)] md:text-sm">
                {ep.highlights.gradeSub}
              </p>
            </div>

            {/* ---- Rank Card ---- */}
            <div className="animate-fade-up-d3 group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-6 text-center backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-yellow-500/40 hover:shadow-[0_20px_60px_-20px_rgba(234,179,8,0.4)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-400 ring-1 ring-yellow-500/20 transition group-hover:scale-110">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-400)]">
                {ep.highlights.rankTitle}
              </h3>
              <p className="mt-2 text-4xl font-extrabold text-[var(--text)]">{ep.highlights.rankValue}</p>
              <p className="mt-2 text-sm text-[var(--text-300)]">{ep.highlights.rankSub}</p>
            </div>

            {/* ---- Projects Card ---- */}
            <div className="animate-fade-up-d4 group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-6 text-center backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-purple-500/40 hover:shadow-[0_20px_60px_-20px_rgba(168,85,247,0.4)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20 transition group-hover:scale-110">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-400)]">
                {ep.highlights.projectTitle}
              </h3>
              <p className="mt-2 text-4xl font-extrabold text-[var(--text)]">{ep.highlights.projectValue}</p>
              <p className="mt-2 text-sm text-[var(--text-300)]">{ep.highlights.projectSub}</p>
            </div>
          </div>
        </section>

        {/* ============ Certificates CTA ============ */}
        <section className="animate-fade-up-d5 mb-20 text-center">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-8 backdrop-blur-xl md:p-10">
            <h2 className="mb-3 text-2xl font-bold text-[var(--text)] md:text-3xl">
              {ep.certsSection.title}
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-sm text-[var(--text-300)] md:text-base">
              {ep.certsSection.subtitle}
            </p>

            <div className="mb-8 grid gap-4 text-start sm:grid-cols-2 md:grid-cols-3">
              <div className="group rounded-lg border border-[var(--border-subtle)] bg-white/[0.02] p-4 transition hover:-translate-y-0.5 hover:border-cyan-500/30 hover:bg-white/[0.05]">
                <h4 className="font-semibold text-cyan-400">{ep.categories.academic}</h4>
                <p className="mt-1 text-sm text-[var(--text-400)]">{ep.categories.academicDesc}</p>
              </div>
              <div className="group rounded-lg border border-[var(--border-subtle)] bg-white/[0.02] p-4 transition hover:-translate-y-0.5 hover:border-cyan-500/30 hover:bg-white/[0.05]">
                <h4 className="font-semibold text-cyan-400">{ep.categories.professional}</h4>
                <p className="mt-1 text-sm text-[var(--text-400)]">{ep.categories.professionalDesc}</p>
              </div>
              <div className="group rounded-lg border border-[var(--border-subtle)] bg-white/[0.02] p-4 transition hover:-translate-y-0.5 hover:border-cyan-500/30 hover:bg-white/[0.05]">
                <h4 className="font-semibold text-cyan-400">{ep.categories.additional}</h4>
                <p className="mt-1 text-sm text-[var(--text-400)]">{ep.categories.additionalDesc}</p>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => setCurrentPage('certificates')}
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1 hover:shadow-[0_15px_50px_-10px_rgba(6,182,212,0.6)] md:px-8 md:py-4 md:text-lg"
            >
              <svg
                className="h-5 w-5 transition group-hover:rotate-12 md:h-6 md:w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              {ep.certsSection.viewAllBtn}
            </button>
          </div>
        </section>

        {/* ============ Closing ============ */}
        <section className="animate-fade-up-d6 text-center">
          <div className="inline-block rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/[0.08] to-blue-500/[0.05] px-6 py-6 md:px-8">
            <h3 className="mb-2 text-lg font-bold text-cyan-400 md:text-xl">{ep.closing.title}</h3>
            <p className="max-w-xl text-sm text-[var(--text-300)] md:text-base">{ep.closing.text}</p>
          </div>
        </section>

      </main>
    </div>
  )
}