import { useEffect, useState } from 'react'

interface CertificateViewerProps {
  isOpen: boolean
  onClose: () => void
  title: string
  linkEn?: string
  linkAr?: string
  link?: string
  isRTL: boolean
  initialLang: 'en' | 'ar'
}

export default function CertificateViewer({
  isOpen,
  onClose,
  title,
  linkEn,
  linkAr,
  link,
  initialLang,
}: CertificateViewerProps) {

const [selectedLang, setSelectedLang] = useState<'en' | 'ar'>(initialLang)
console.log('Initial Language:', initialLang)
console.log('Selected Language:', selectedLang)

 useEffect(() => {
  if (!isOpen) return

  setSelectedLang(initialLang)

  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onClose()
  }

  document.addEventListener('keydown', handleEscape)

  return () => {
    document.removeEventListener('keydown', handleEscape)
  }
}, [isOpen, initialLang, onClose])
  if (!isOpen) return null

  const documentUrl = linkEn || linkAr
  ? selectedLang === 'en'
    ? linkEn
    : linkAr
  : link

console.log('PDF URL:', documentUrl)
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex h-[100dvh] w-full min-w-0 flex-col overflow-hidden bg-[var(--bg)] sm:h-[90dvh] sm:max-w-5xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] p-3 sm:p-5">

          <h2 className="min-w-0 break-words text-sm font-bold text-[var(--text)] sm:text-base">
            {title}
          </h2>

          <button
            onClick={onClose}
            aria-label="Close document"
            className="text-2xl text-[var(--text-300)] hover:text-cyan-400"
          >
            ✕
          </button>

        </div>

        {/* Language Selection */}
        {linkEn && linkAr && (
          <div className="flex w-full shrink-0 items-center justify-center gap-2 px-3 py-3 sm:gap-3 sm:p-4">


            <button
              onClick={() => setSelectedLang('en')}
              className={`rounded-lg px-5 py-2 min-w-0 flex-1 sm:flex-none ${
                selectedLang === 'en'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'border border-[var(--border-subtle)] text-[var(--text)]'
              }`}
            >
              English
            </button>

            <button
              onClick={() => setSelectedLang('ar')}
              className={`rounded-lg px-5 py-2 min-w-0 flex-1 sm:flex-none min-w-0 flex-1 sm:flex-none ${
                selectedLang === 'ar'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'border border-[var(--border-subtle)] text-[var(--text)]'
              }`}
            >
              العربية
            </button>

          </div>
        )}

        {/* PDF Viewer */}
        <div className="min-h-0 min-w-0 flex-1 overflow-hidden bg-white">

          {documentUrl ? (
            <iframe
  key={documentUrl}
  src={documentUrl}
  title={title}
  className="block h-full w-full border-0"
/>
          ) : (
            <p className="p-6 text-center text-slate-700">
              Document unavailable
            </p>
          )}

        </div>

        {/* Footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-[var(--border-subtle)] p-3 sm:gap-3 sm:p-4">

{documentUrl && (
  <a
    href={documentUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="rounded-lg border border-cyan-500/40 px-4 py-2 text-center text-sm font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
  >
    Open PDF
  </a>
)}


          {documentUrl && (
            <a
              href={documentUrl}
              download
              className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-slate-950"
            >
              Download PDF
            </a>
          )}

          <button
            onClick={onClose}
            className="rounded-lg border border-[var(--border-subtle)] px-5 py-2 text-[var(--text)]"
          >
            Close
          </button>

        </div>

      </div>
    </div>
  )
}