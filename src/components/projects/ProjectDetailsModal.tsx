import { useEffect, useRef, useState, useCallback } from 'react'
import { translations } from '../../data/translations/translations'
import { projectDetails } from '../../data/projectDetails'

interface Project {
  id: number
  titleEn: string
  titleAr: string
  descriptionEn: string
  descriptionAr: string
  categoryEn: string
  categoryAr: string
  image: string
  technologies: string[]
  github?: string
  demo?: string
  featured?: boolean
  slug: string
}

interface ProjectDetailsModalProps {
  project: Project
  isRTL: boolean
  onClose: () => void
}

/* ====================================== */
/* Small Reusable Sub-components          */
/* ====================================== */

function SectionHeader({
  icon = 'spark',
  children,
}: {
  icon?: 'spark' | 'doc' | 'bulb' | 'chart' | 'cube' | 'star'
  children: React.ReactNode
}) {
  const icons: Record<string, React.ReactNode> = {
    spark: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 2l1.8 4.7L18.5 8.5l-4.7 1.8L12 15l-1.8-4.7L5.5 8.5l4.7-1.8L12 2z"
      />
    ),
    doc: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </>
    ),
    bulb: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
      />
    ),
    chart: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      />
    ),
    cube: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
      />
    ),
    star: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    ),
  }

  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-cyan-400 ring-1 ring-cyan-500/20">
        <svg
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          {icons[icon]}
        </svg>
      </span>
      <h3 className="text-xl font-bold md:text-2xl">{children}</h3>
    </div>
  )
}

function FeatureCard({
  title,
  children,
  accent = 'cyan',
}: {
  title: string
  children: React.ReactNode
  accent?: 'cyan' | 'emerald' | 'amber' | 'red'
}) {
  const accentMap = {
    cyan: {
      bar: 'from-cyan-400 to-blue-500',
      iconBg: 'bg-cyan-500/10 text-cyan-400 ring-cyan-500/20',
      hoverBorder: 'hover:border-cyan-500/40',
      shadow: 'hover:shadow-[0_15px_50px_-15px_rgba(6,182,212,0.4)]',
    },
    emerald: {
      bar: 'from-emerald-400 to-teal-500',
      iconBg: 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20',
      hoverBorder: 'hover:border-emerald-500/40',
      shadow: 'hover:shadow-[0_15px_50px_-15px_rgba(16,185,129,0.4)]',
    },
    amber: {
      bar: 'from-amber-400 to-orange-500',
      iconBg: 'bg-amber-500/10 text-amber-400 ring-amber-500/20',
      hoverBorder: 'hover:border-amber-500/40',
      shadow: 'hover:shadow-[0_15px_50px_-15px_rgba(245,158,11,0.4)]',
    },
    red: {
      bar: 'from-red-400 to-rose-500',
      iconBg: 'bg-red-500/10 text-red-400 ring-red-500/20',
      hoverBorder: 'hover:border-red-500/40',
      shadow: 'hover:shadow-[0_15px_50px_-15px_rgba(239,68,68,0.4)]',
    },
  }

  const a = accentMap[accent]

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-5 transition-all duration-300 hover:-translate-y-1 ${a.hoverBorder} ${a.shadow}`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${a.bar} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />
      <div className="mb-3 flex items-center gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 transition-transform duration-300 group-hover:scale-110 ${a.iconBg}`}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </span>
        <h4 className="font-bold text-[var(--text)]">{title}</h4>
      </div>
      <p className="text-sm leading-7 text-[var(--text-400)]">{children}</p>
    </div>
  )
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((step, index) => (
        <div key={index} className="flex items-start gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-xs font-bold text-cyan-400 ring-1 ring-cyan-500/20">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className="text-sm leading-7 text-[var(--text-400)]">{step}</p>
        </div>
      ))}
    </div>
  )
}

function StatPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-sm font-semibold text-cyan-400 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-500/20">
      {children}
    </span>
  )
}

/* ====================================== */
/* Main Component                         */
/* ====================================== */

export default function ProjectDetailsModal({
  project,
  isRTL,
  onClose,
}: ProjectDetailsModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lightboxCloseRef = useRef<HTMLButtonElement>(null)

  const [scrollProgress, setScrollProgress] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [showBackToTop, setShowBackToTop] = useState(false)

  const t = isRTL ? translations.ar.projectsPage : translations.en.projectsPage
  const isNabaa = project.slug === 'nabaa-ai-news'
  const isMarbert = project.slug === 'arabic-news-classification'
  const isComments = project.slug === 'arabic-comments-classification'

  const marbert = t.marbert
  const comments = t.comments

  const details = projectDetails[project.slug]
  const projectImages = details?.gallery ?? []

  const title = isRTL ? project.titleAr : project.titleEn
  const description = isRTL ? project.descriptionAr : project.descriptionEn
  const category = isRTL ? project.categoryAr : project.categoryEn
  const hasActions = Boolean(project.github || project.demo)

  /* ============ Mount / Unmount: body lock + initial focus ============ */
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previousActiveElement = document.activeElement

    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      if (previousActiveElement instanceof HTMLElement) {
        previousActiveElement.focus()
      }
    }
  }, [])

  /* ============ Keyboard: Esc / Tab / Arrows ============ */
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null)
        } else {
          onClose()
        }
        return
      }

      if (lightboxIndex !== null && projectImages.length > 1) {
        if (event.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % projectImages.length
          )
          return
        }
        if (event.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + projectImages.length) % projectImages.length
          )
          return
        }
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (!first || !last) return

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose, lightboxIndex, projectImages.length])

  /* ============ Lightbox focus ============ */
  useEffect(() => {
    if (lightboxIndex !== null) {
      lightboxCloseRef.current?.focus()
    }
  }, [lightboxIndex])

  /* ============ Scroll progress + back-to-top ============ */
  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollHeight - el.clientHeight
    const progress = max > 0 ? (el.scrollTop / max) * 100 : 0
    setScrollProgress(progress)
    setShowBackToTop(el.scrollTop > 300)
  }, [])

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* ============ Reveal sections ============ */
  useEffect(() => {
    const root = scrollRef.current
    if (!root) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { root, threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const timer = setTimeout(() => {
      root.querySelectorAll('[data-reveal-section]').forEach((el) => {
        observer.observe(el)
      })
    }, 100)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  /* ====================================== */
  /* Render                                 */
  /* ====================================== */

  return (
    <>
      {/* ============ ============ MODAL ============ ============ */}
      <div
        className="animate-modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md md:p-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          dir={isRTL ? 'rtl' : 'ltr'}
          className="animate-modal-content relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg)] text-[var(--text)] shadow-2xl md:rounded-3xl"
        >
          {/* ============ Header ============ */}
          <div className="flex-shrink-0 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                <h2
                  id="project-modal-title"
                  className="truncate text-sm font-bold text-[var(--text)] md:text-base"
                >
                  {title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400 sm:inline-flex">
                  {category}
                </span>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t.close}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-300)] transition-all duration-300 hover:scale-110 hover:border-red-500/50 hover:bg-red-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Scroll progress bar */}
            <div className="h-0.5 w-full bg-[var(--border-subtle)]">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 transition-all duration-150 ease-out"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </div>

          {/* ============ Scrollable Content ============ */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="relative flex-1 overflow-y-auto overscroll-contain"
          >
            {/* ---------- Hero ---------- */}
            <div className="relative h-56 overflow-hidden bg-slate-900 sm:h-72 md:h-96">
              <img
                src={project.image}
                alt={title}
                className="animate-hero-image h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-slate-950/30 to-transparent" />

              {/* Category badge (bottom-start) */}
              <div className="absolute bottom-4 start-4 flex flex-wrap items-center gap-2 md:bottom-6 md:start-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/40 bg-slate-950/80 px-3 py-1 text-xs font-semibold text-cyan-300 backdrop-blur">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  </span>
                  {category}
                </span>

                {isNabaa && (
                  <span className="rounded-full border border-white/20 bg-slate-950/60 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
                    {t.graduation}
                  </span>
                )}
              </div>

              {/* Featured badge (top-end) */}
              {project.featured && (
                <div className="absolute end-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 text-xs font-bold text-slate-950 shadow-lg shadow-amber-500/30 md:end-6 md:top-6 md:px-4 md:py-2">
                  <svg
                    className="h-3.5 w-3.5 md:h-4 md:w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  {t.featuredProject}
                </div>
              )}
            </div>

            {/* ---------- Sections ---------- */}
            <div className="space-y-14 p-5 sm:p-8 md:p-12">
              {/* Overview */}
              <section data-reveal-section>
                <SectionHeader icon="spark">{t.overview}</SectionHeader>
                <p className="text-base leading-9 text-[var(--text-400)] md:text-lg">
                  {description}
                </p>
              </section>

              {/* ====================================== */}
              {/* NABAA — Features                       */}
              {/* ====================================== */}
              {isNabaa && (
                <section data-reveal-section>
                  <SectionHeader icon="star">{t.features}</SectionHeader>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {t.featuresList.map((feature) => (
                      <FeatureCard key={feature.title} title={feature.title}>
                        {feature.description}
                      </FeatureCard>
                    ))}
                  </div>
                </section>
              )}

              {/* ====================================== */}
              {/* NABAA — Gallery                        */}
              {/* ====================================== */}
              {projectImages.length > 0 && (
                <section data-reveal-section>
                  <SectionHeader icon="cube">{t.gallery}</SectionHeader>

                  <div className="grid grid-cols-2 gap-3 sm:gap-5">
                    {projectImages.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        aria-label={
                          isRTL
                            ? `عرض صورة ${index + 1}`
                            : `View screenshot ${index + 1}`
                        }
                        className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-2 text-start transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-[0_20px_60px_-20px_rgba(6,182,212,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                      >
                        <img
                          src={image}
                          alt={
                            isRTL
                              ? `صورة ${index + 1} من تطبيق نبأ`
                              : `Nabaa application screenshot ${index + 1}`
                          }
                          loading="lazy"
                          className="h-48 w-full rounded-xl object-contain transition-transform duration-500 group-hover:scale-105 sm:h-72 md:h-80"
                        />

                        <span className="absolute bottom-4 end-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg)]/90 px-3 py-1 text-xs font-bold text-[var(--text)] backdrop-blur">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl opacity-0 transition-all duration-300 group-hover:bg-slate-950/40 group-hover:opacity-100">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md ring-2 ring-white/30">
                            <svg
                              className="h-6 w-6"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                              />
                            </svg>
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* ====================================== */}
              {/* MARBERT — News Classification          */}
              {/* ====================================== */}
              {isMarbert && (
                <>
                  {/* Problem & Solution */}
                  <section data-reveal-section>
                    <SectionHeader icon="bulb">
                      {marbert.problemTitle}
                    </SectionHeader>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-6">
                        <h4 className="mb-3 flex items-center gap-2 font-bold text-cyan-400">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {isRTL ? 'المشكلة' : 'The Problem'}
                        </h4>
                        <p className="text-sm leading-8 text-[var(--text-400)]">
                          {marbert.problem}
                        </p>
                      </div>

                      <div className="rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/[0.08] to-blue-500/[0.04] p-6">
                        <h4 className="mb-3 flex items-center gap-2 font-bold text-cyan-400">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          {isRTL ? 'الحل' : 'The Solution'}
                        </h4>
                        <p className="text-sm leading-8 text-[var(--text-400)]">
                          {marbert.solution}
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Dataset */}
                  <section data-reveal-section>
                    <SectionHeader icon="doc">
                      {marbert.datasetTitle}
                    </SectionHeader>

                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-6">
                      <p className="mb-6 leading-8 text-[var(--text-400)]">
                        {marbert.datasetDescription}
                      </p>
                      <NumberedList items={marbert.preprocessing} />
                    </div>
                  </section>

                  {/* Model + Evaluation */}
                  <section data-reveal-section>
                    <SectionHeader icon="chart">
                      {marbert.modelTitle}
                    </SectionHeader>

                    <p className="mb-6 leading-8 text-[var(--text-400)]">
                      {marbert.modelDescription}
                    </p>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {marbert.modelSettings.map((setting) => (
                        <div
                          key={setting}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-4 text-sm font-medium text-[var(--text-300)]"
                        >
                          {setting}
                        </div>
                      ))}
                    </div>

                    {/* Evaluation */}
                    <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/[0.06] to-blue-500/[0.03] p-6">
                      <p className="mb-6 leading-8 text-[var(--text-400)]">
                        {marbert.evaluationDescription}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {['Accuracy', 'Precision', 'Recall', 'Macro F1-score'].map(
                          (metric) => (
                            <StatPill key={metric}>{metric}</StatPill>
                          )
                        )}
                      </div>
                    </div>
                  </section>

                  {/* Key Features */}
                  <section data-reveal-section>
                    <SectionHeader icon="star">
                      {marbert.featuresTitle}
                    </SectionHeader>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {marbert.features.map((feature) => (
                        <FeatureCard key={feature.title} title={feature.title}>
                          {feature.description}
                        </FeatureCard>
                      ))}
                    </div>
                  </section>
                </>
              )}

              {/* ====================================== */}
              {/* Comments — Sentiment Classification    */}
              {/* ====================================== */}
              {isComments && (
                <>
                  {/* Problem & Solution */}
                  <section data-reveal-section>
                    <SectionHeader icon="bulb">
                      {comments.problemTitle}
                    </SectionHeader>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-6">
                        <h4 className="mb-3 flex items-center gap-2 font-bold text-cyan-400">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {isRTL ? 'المشكلة' : 'The Problem'}
                        </h4>
                        <p className="text-sm leading-8 text-[var(--text-400)]">
                          {comments.problem}
                        </p>
                      </div>

                      <div className="rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/[0.08] to-blue-500/[0.04] p-6">
                        <h4 className="mb-3 flex items-center gap-2 font-bold text-cyan-400">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          {isRTL ? 'الحل' : 'The Solution'}
                        </h4>
                        <p className="text-sm leading-8 text-[var(--text-400)]">
                          {comments.solution}
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Dataset */}
                  <section data-reveal-section>
                    <SectionHeader icon="doc">
                      {comments.datasetTitle}
                    </SectionHeader>

                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-6">
                      <p className="mb-6 leading-8 text-[var(--text-400)]">
                        {comments.datasetDescription}
                      </p>
                      <NumberedList items={comments.preprocessing} />
                    </div>
                  </section>

                  {/* EDA */}
                  <section data-reveal-section>
                    <SectionHeader icon="chart">
                      {comments.analysisTitle}
                    </SectionHeader>

                    <p className="mb-6 leading-8 text-[var(--text-400)]">
                      {comments.analysisDescription}
                    </p>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {comments.analysisFeatures.map((feature, index) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-4"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-xs font-bold text-cyan-400 ring-1 ring-cyan-500/20">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm font-medium text-[var(--text-300)]">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Classification */}
                  <section data-reveal-section>
                    <SectionHeader icon="spark">
                      {comments.classificationTitle}
                    </SectionHeader>

                    <div className="rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/[0.06] to-blue-500/[0.03] p-6">
                      <p className="leading-8 text-[var(--text-400)]">
                        {comments.classificationDescription}
                      </p>
                    </div>
                  </section>

                  {/* Key Features */}
                  <section data-reveal-section>
                    <SectionHeader icon="star">
                      {comments.featuresTitle}
                    </SectionHeader>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {comments.features.map((feature) => (
                        <FeatureCard key={feature.title} title={feature.title}>
                          {feature.description}
                        </FeatureCard>
                      ))}
                    </div>
                  </section>
                </>
              )}

              {/* ====================================== */}
              {/* Technologies                           */}
              {/* ====================================== */}
              <section data-reveal-section>
                <SectionHeader icon="cube">{t.technologies}</SectionHeader>

                <div className="flex flex-wrap gap-2.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-4 py-2.5 text-sm font-medium text-[var(--text-300)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-500/5 hover:text-cyan-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* ====================================== */}
              {/* NABAA — Contribution                   */}
              {/* ====================================== */}
              {isNabaa && (
                <section data-reveal-section>
                  <SectionHeader icon="star">{t.contribution}</SectionHeader>

                  <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/[0.06] to-blue-500/[0.03] p-5 sm:p-7">
                    <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

                    <div className="relative">
                      <div className="mb-5">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-cyan-400">
                          {t.role}
                        </span>
                        <h4 className="text-lg font-bold leading-relaxed text-[var(--text)] md:text-xl">
                          {t.contributionRole}
                        </h4>
                      </div>

                      <p className="mb-8 text-sm leading-8 text-[var(--text-400)] md:text-base">
                        {t.contributionDescription}
                      </p>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {t.responsibilities.map((item, index) => (
                          <div
                            key={item.title}
                            className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/30"
                          >
                            <div className="mb-3 flex items-center gap-3">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-xs font-bold text-cyan-400 ring-1 ring-cyan-500/20">
                                {String(index + 1).padStart(2, '0')}
                              </span>
                              <h5 className="text-sm font-bold text-[var(--text)]">
                                {item.title}
                              </h5>
                            </div>
                            <p className="text-sm leading-7 text-[var(--text-400)]">
                              {item.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* Back to top button */}
            {showBackToTop && (
              <button
                type="button"
                onClick={scrollToTop}
                aria-label={isRTL ? 'العودة للأعلى' : 'Back to top'}
                className="sticky bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-3 text-cyan-400 shadow-lg backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-cyan-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* ============ Footer Actions ============ */}
          {hasActions && (
            <div className="flex-shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-glass)] p-4 backdrop-blur-xl md:p-5">
              <div className="flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/gh relative inline-flex flex-1 items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_15px_50px_-10px_rgba(6,182,212,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:flex-initial"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/gh:translate-x-full" />
                    <svg
                      className="relative h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386C24 5.373 18.627 0 12 0z" />
                    </svg>
                    <span className="relative">{t.github}</span>
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/demo inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-6 py-3 text-sm font-semibold text-cyan-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-cyan-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:flex-initial"
                  >
                    <span>{t.demo}</span>
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover/demo:-translate-y-0.5 group-hover/demo:translate-x-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ============ ============ LIGHTBOX ============ ============ */}
      {lightboxIndex !== null && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-[110] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={isRTL ? 'عارض الصور' : 'Image viewer'}
        >
          <button
            ref={lightboxCloseRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex(null)
            }}
            aria-label={t.close}
            className="absolute end-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {projectImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex(
                  (lightboxIndex - 1 + projectImages.length) %
                    projectImages.length
                )
              }}
              aria-label={isRTL ? 'السابق' : 'Previous'}
              className="absolute start-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isRTL ? 'M9 5l7 7-7 7' : 'M15 19l-7-7 7-7'}
                />
              </svg>
            </button>
          )}

          {projectImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setLightboxIndex((lightboxIndex + 1) % projectImages.length)
              }}
              aria-label={isRTL ? 'التالي' : 'Next'}
              className="absolute end-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isRTL ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
                />
              </svg>
            </button>
          )}

          <img
            src={projectImages[lightboxIndex]}
            alt={
              isRTL
                ? `صورة ${lightboxIndex + 1} من تطبيق نبأ`
                : `Nabaa application screenshot ${lightboxIndex + 1}`
            }
            onClick={(e) => e.stopPropagation()}
            className="animate-hero-image max-h-full max-w-full rounded-lg object-contain shadow-2xl"
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-black/60 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
            {lightboxIndex + 1} / {projectImages.length}
          </div>
        </div>
      )}
    </>
  )
}