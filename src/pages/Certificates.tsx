import { useState, useEffect } from 'react'

import CertificateFilters from '../components/certificates/CertificateFilters'
import CertificateCard from '../components/certificates/CertificateCard'
import CertificateViewer from '../components/certificates/CertificateViewer'
import certificatesData from '../data/certificates.json'
interface CertificatesProps {
  onBack: () => void
  t: any
  isRTL: boolean
}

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
}

export default function Certificates({ t, isRTL }: CertificatesProps) {
  const [activeFilter, setActiveFilter] = useState('all')
  
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [selectedCertificate, setSelectedCertificate] =
  useState<Certificate | null>(null)
  const [selectedLanguage, setSelectedLanguage] =
  useState<'en' | 'ar'>('en')
  // Reset scroll position when opening Certificates page
useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'instant',
  })
}, [])
  const cp = t.certificatesPage
  
const handleViewCertificate = (
  cert: Certificate,
  lang?: 'en' | 'ar'
) => {
  setSelectedLanguage(
    lang ?? (isRTL && cert.linkAr ? 'ar' : 'en')
  )

  setSelectedCertificate(cert)
}
  // تحميل البيانات من ملف JSON
  useEffect(() => {
    setCertificates(certificatesData as Certificate[])
  }, [])

  // منطق الفلترة
  const filteredCerts = activeFilter === 'all'
    ? certificates
    : certificates.filter(cert => cert.category === activeFilter)

  // const getCategoryIcon = (category: string) => {
  //   switch (category) {
  //     case 'academic':
  //       return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
  //     case 'professional':
  //       return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  //     case 'training':
  //       return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  //     default:
  //       return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  //   }
  // }

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg)] text-[var(--text)] transition-colors duration-500">
      {/* Background Effects */}
      <div className="animate-orb pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="animate-orb-reverse pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      {/* Navbar */}
      {/* <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button onClick={onBack} className="text-2xl font-extrabold tracking-tight hover:text-cyan-400 transition">
            Zakarya<span className="text-cyan-400">.</span>
          </button>
          <button
            onClick={onBack}
            className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-2 text-sm text-[var(--text-300)] transition hover:border-cyan-500/50 hover:text-cyan-400"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isRTL ? "M14 5l7 7m0 0l-7 7m7-7H3" : "M10 19l-7-7m0 0l7-7m-7 7h18"} />
            </svg>
            {t.backToHome}
          </button>
        </div>
      </header> */}

      <main className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">

        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            {cp.title.split(' ')[0]} <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{cp.title.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-[var(--text-400)]">{cp.subtitle}</p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
        </div>

        {/* Filter Buttons */}
        <CertificateFilters
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          filters={cp.filters}
        />

        {/* Certificates Grid */}
        {filteredCerts.length > 0 ? (
  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {filteredCerts.map((cert) => (
      <CertificateCard
        key={cert.id}
        cert={cert}
        isRTL={isRTL}
        cp={cp}
       onView={handleViewCertificate}
      />
    ))}
  </div>
)  : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-glass)] text-[var(--text-400)]">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-lg text-[var(--text-400)]">{cp.emptyState}</p>
          </div>
        )}

{/* Certificate Viewer Modal */}
<CertificateViewer
  isOpen={selectedCertificate !== null}
  initialLang={selectedLanguage}
  onClose={() => setSelectedCertificate(null)}
  title={
    selectedCertificate
      ? isRTL
        ? selectedCertificate.titleAr
        : selectedCertificate.titleEn
      : ''
  }
  linkEn={selectedCertificate?.linkEn}
  linkAr={selectedCertificate?.linkAr}
  link={selectedCertificate?.link}
  isRTL={isRTL}
/>
      </main>
    </div>
  )
}