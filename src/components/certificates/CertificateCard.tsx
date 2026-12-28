interface Certificate {
  id: number
  category: string
  titleEn: string
  titleAr: string
  issuerEn: string
  issuerAr: string
  date: string
  hasDualLanguage: boolean
  linkEn?: string
  linkAr?: string
  link?: string
  image?: string
}

interface CertificateCardProps {
  cert: Certificate
  isRTL: boolean
  cp: {
    viewBtn: string
    downloadBtn: string
  }
  onView: (cert: Certificate, lang?: 'en' | 'ar') => void
}

export default function CertificateCard({
  cert,
  isRTL,
  cp,
  onView,
}: CertificateCardProps) {

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'academic':
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
          />
        )

      case 'professional':
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        )

      case 'training':
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 01-3.138-3.138z"
          />
        )

      default:
        return (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        )
    }
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10">

      {/* ====================================== */}
      {/* Certificate Image */}
      {/* ====================================== */}

      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-slate-100 p-4 sm:h-60">

        {cert.image ? (
          <img
            src={cert.image}
            alt={isRTL ? cert.titleAr : cert.titleEn}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 text-slate-400">
            <svg
              className="h-16 w-16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {getCategoryIcon(cert.category)}
            </svg>

            <span className="text-xs font-medium">
              {isRTL ? 'معاينة الشهادة' : 'Certificate Preview'}
            </span>
          </div>
        )}

        {/* Decorative Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />

        {/* Category Icon */}
        <div className="absolute bottom-3 end-3 flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/30 bg-slate-950/90 text-cyan-400 shadow-lg backdrop-blur-md">

          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {getCategoryIcon(cert.category)}
          </svg>

        </div>

      </div>

      {/* ====================================== */}
      {/* Certificate Content */}
      {/* ====================================== */}

      <div className="flex flex-1 flex-col p-6">

        {/* Certificate Information */}
        <div className="mb-6 flex-grow">

          {/* Title */}
          <h3 className="mb-3 text-lg font-bold leading-relaxed text-[var(--text)] transition-colors duration-300 group-hover:text-cyan-400">
            {isRTL ? cert.titleAr : cert.titleEn}
          </h3>

          {/* Issuer */}
          <p className="text-sm leading-7 text-[var(--text-300)]">
            {isRTL ? cert.issuerAr : cert.issuerEn}
          </p>

          {/* Date */}
          <div className="mt-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--text-400)]">

            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>

            <span>{cert.date}</span>

          </div>

        </div>

        {/* ====================================== */}
        {/* Certificate Actions */}
        {/* ====================================== */}

        <div
          className={`mt-auto flex gap-2 border-t border-[var(--border-subtle)] pt-5 ${
            cert.hasDualLanguage ? 'flex-col sm:flex-row' : ''
          }`}
        >

          {cert.hasDualLanguage ? (
            <>

              {/* English Version */}
              <button
                type="button"
                onClick={() => onView(cert, 'en')}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] px-3 py-2.5 text-sm font-medium text-[var(--text-300)] transition-all duration-300 hover:border-blue-400 hover:bg-blue-500/10 hover:text-blue-400"
                title="View English Version"
              >
                <span className="text-xs font-bold">
                  🇬🇧 EN
                </span>

                <span>{cp.viewBtn}</span>
              </button>

              {/* Arabic Version */}
              <button
                type="button"
                onClick={() => onView(cert, 'ar')}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] px-3 py-2.5 text-sm font-medium text-[var(--text-300)] transition-all duration-300 hover:border-green-400 hover:bg-green-500/10 hover:text-green-400"
                title="عرض النسخة العربية"
              >
                <span className="text-xs font-bold">
                  🇾🇪 AR
                </span>

                <span>{cp.viewBtn}</span>
              </button>

            </>
          ) : (

            <button
              type="button"
              onClick={() => onView(cert)}
              className="flex-1 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-center text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/40"
            >
              {cp.viewBtn} / {cp.downloadBtn}
            </button>

          )}

        </div>

      </div>

    </article>
  )
}