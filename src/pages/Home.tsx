import { useEffect, useState } from 'react'
import '../App.css'
import About from './About'
import Education from './Education'
import Certificates from './Certificates'
import Skills from './Skills'
import Projects from './Projects'

import { translations } from '../data/translations/translations'
import ChatWidget from './ChatWidget'

type Lang = 'en' | 'ar'
type Theme = 'dark' | 'light'

type NavKey =
  | 'home'
  | 'about'
  | 'education'
  | 'skills'
  | 'projects'
  | 'contact'

interface NavItem {
  key: NavKey
  labelKey: NavKey
}

const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { key: 'home', labelKey: 'home' },
  { key: 'education', labelKey: 'education' },
  { key: 'skills', labelKey: 'skills' },
  { key: 'projects', labelKey: 'projects' },
  { key: 'about', labelKey: 'about' },
  { key: 'contact', labelKey: 'contact' },
]

function App() {
  /* ====================================== */
  /* States                                 */
  /* ====================================== */

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [lang, setLang] = useState<Lang>('en')
  const [theme, setTheme] = useState<Theme>('dark')
  const [currentPage, setCurrentPage] = useState('home')
  const [activeSection, setActiveSection] = useState<NavKey>('home')
  const [returnToEducation, setReturnToEducation] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const t = translations[lang]
  const isRTL = lang === 'ar'

  const toggleLang = () =>
    setLang((previous) => (previous === 'en' ? 'ar' : 'en'))

  const toggleTheme = () =>
    setTheme((previous) => (previous === 'dark' ? 'light' : 'dark'))

  /* ====================================== */
  /* Scroll Progress Bar                    */
  /* ====================================== */

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()

    return () => window.removeEventListener('scroll', updateProgress)
  }, [currentPage])

  /* ====================================== */
  /* Smooth Scrolling                       */
  /* ====================================== */

  const scrollToSection = (sectionId: NavKey) => {
    setIsMenuOpen(false)

    if (currentPage === 'certificates') {
      setCurrentPage('home')

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(sectionId)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          })
        })
      })

      return
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  /* ====================================== */
  /* Active Section on Scroll               */
  /* ====================================== */

  useEffect(() => {
    if (currentPage === 'certificates') return

    const updateActiveSection = () => {
      const sections = NAV_ITEMS.map((item) => ({
        key: item.key,
        element: document.getElementById(item.key),
      }))

      const scrollPosition = window.scrollY + 160
      let current: NavKey = 'home'

      for (const section of sections) {
        if (
          section.element &&
          section.element.offsetTop <= scrollPosition
        ) {
          current = section.key
        }
      }

      setActiveSection(current)
    }

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    })
    updateActiveSection()

    return () =>
      window.removeEventListener('scroll', updateActiveSection)
  }, [currentPage])

  /* ====================================== */
  /* Return From Certificates               */
  /* ====================================== */

  useEffect(() => {
    if (currentPage !== 'certificates' && returnToEducation) {
      const frame = requestAnimationFrame(() => {
        document.getElementById('education')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
        setReturnToEducation(false)
      })

      return () => cancelAnimationFrame(frame)
    }
  }, [currentPage, returnToEducation])

  const handleCertificatesBack = () => {
    setReturnToEducation(true)
    setCurrentPage('home')
  }

  /* ====================================== */
  /* Hero Stats                             */
  /* ====================================== */

  const stats = isRTL
    ? [
      {
        value: 'AI',
        suffix: '',
        label: 'الذكاء الاصطناعي',
      },
      {
        value: 'IS',
        suffix: '',
        label: 'نظم المعلومات',
      },
      {
        value: '5',
        suffix: '',
        label: 'مشاريع تقنية',
      },
      {
        value: '10',
        suffix: '',
        label: 'شهادات ووثائق',
      },
    ]
    : [
      {
        value: 'AI',
        suffix: '',
        label: 'Artificial Intelligence',
      },
      {
        value: 'IS',
        suffix: '',
        label: 'Information Systems',
      },
      {
        value: '5',
        suffix: '',
        label: 'Technical Projects',
      },
      {
        value: '10',
        suffix: '',
        label: 'Certificates & Credentials',
      },
    ]

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-500 ${theme === 'light' ? 'theme-light' : ''
        }`}
    >
      {/* ====================================== */}
      {/* SCROLL PROGRESS BAR                    */}
      {/* ====================================== */}

      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* ====================================== */}
      {/* NAVBAR                                 */}
      {/* ====================================== */}

      <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="text-2xl font-extrabold tracking-tight transition hover:text-sky-400"
          >
            Zakarya
            <span className="text-sky-400">.</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 text-sm md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage !== 'certificates' &&
                activeSection === item.key

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => scrollToSection(item.key)}
                  className={`group relative transition hover:text-sky-400 ${isActive
                    ? 'font-semibold text-sky-400'
                    : 'text-[var(--text-300)]'
                    }`}
                >
                  {t[item.labelKey]}

                  <span
                    className={`absolute -bottom-1.5 start-0 h-0.5 rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                  />
                </button>
              )
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === 'en'
                  ? 'Switch to Arabic'
                  : 'Switch to English'
              }
              title={lang === 'en' ? 'العربية' : 'English'}
              className="group flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white/[0.02] px-3 py-2 text-sm font-medium text-[var(--text-300)] transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400"
            >
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                />
              </svg>
              <span className="hidden sm:inline">
                {lang === 'en' ? 'EN' : 'AR'}
              </span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              title={theme === 'dark' ? t.light : t.dark}
              className="group relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[var(--border-subtle)] bg-white/[0.02] text-[var(--text-300)] transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400"
            >
              <svg
                className={`absolute h-4 w-4 transition-all duration-500 ${theme === 'dark'
                  ? 'rotate-0 scale-100 opacity-100'
                  : 'rotate-90 scale-0 opacity-0'
                  }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <svg
                className={`absolute h-4 w-4 transition-all duration-500 ${theme === 'light'
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-0 opacity-0'
                  }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/[0.02] text-[var(--text-300)] transition-all hover:border-sky-500/50 hover:text-sky-400 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMenuOpen
                      ? 'M6 18L18 6M6 6l12 12'
                      : 'M4 6h16M4 12h16M4 18h16'
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="animate-fade-up border-t border-[var(--border-subtle)] bg-[var(--bg)] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1 text-sm">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  currentPage !== 'certificates' &&
                  activeSection === item.key

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => scrollToSection(item.key)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-start transition ${isActive
                      ? 'bg-sky-500/10 font-semibold text-sky-400'
                      : 'text-[var(--text-300)] hover:bg-white/[0.03] hover:text-sky-400'
                      }`}
                  >
                    {t[item.labelKey]}
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    )}
                  </button>
                )
              })}
            </div>
          </nav>
        )}
      </header>

      {/* ====================================== */}
      {/* MAIN PORTFOLIO                         */}
      {/* ====================================== */}

      {currentPage !== 'certificates' ? (
        <>
          {/* ====================================== */}
          {/* HOME / HERO                            */}
          {/* ====================================== */}

          <main
            id="home"
            className="relative mx-auto min-h-[calc(100vh-80px)] max-w-7xl scroll-mt-24 px-6 py-12 md:py-16"
          >
            {/* Background Effects — GPU accelerated + lighter on mobile */}
            <div className="hero-orb animate-orb pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-sky-500/10" />
            <div className="hero-orb animate-orb-reverse pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-indigo-500/10" />
            <div
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[length:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
              aria-hidden="true"
            />

            <div className="relative grid items-center gap-12 md:grid-cols-2 md:gap-8">
              {/* ====================================== */}
              {/* Left Content                           */}
              {/* ====================================== */}

              <section className="relative z-10 order-2 md:order-1">
                {/* Greeting Pill */}
                <p className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-sm font-medium text-sky-300 backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
                  </span>
                  {t.helloIm}
                </p>

                {/* Name */}
                {/* Name */}
                <h1 className="animate-fade-up-d1 mb-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                  {isRTL ? 'زكريا' : 'Zakarya'}{' '}
                  <span className="animate-gradient bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                    {isRTL ? 'السلطان' : 'Al-Sultan'}
                  </span>
                </h1>

                {/* Description */}
                <p className="animate-fade-up-d2 mb-8 max-w-xl text-base leading-8 text-[var(--text-400)] md:text-lg">
                  {t.description}
                </p>

                {/* CTA Buttons */}
                <div className="animate-fade-up-d3 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="group/btn relative flex items-center gap-3 overflow-hidden rounded-lg bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_50px_-10px_rgba(56,189,248,0.7)]"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                    <span className="relative">{t.viewWork}</span>
                    <span className="relative transition-transform duration-300 group-hover/btn:translate-x-1">
                      {isRTL ? '←' : '→'}
                    </span>
                  </button>

                  <a
                    href="/Zakarya_Al_Kadahi_CV.pdf"
                    download
                    className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border-600)] bg-white/[0.02] px-7 py-3.5 font-semibold text-[var(--text-200)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500/5 hover:text-sky-400"
                  >
                    <svg
                      className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                    {t.downloadCV}
                  </a>
                </div>

                {/* Social Links */}
                <div className="animate-fade-up-d4 mt-10 flex items-center gap-3">
                  <a
                    href="https://github.com/zico3m"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/[0.02] text-[var(--text-400)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/zakarya-al-sultan-2847382a5?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/[0.02] text-[var(--text-400)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>

                  <a
                    href="mailto:zico2001s@yahoo.com"
                    aria-label="Email"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/[0.02] text-[var(--text-400)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400"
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
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </a>

                  <a
                    href="https://wa.me/967738595023"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title="WhatsApp: 00967 738 595 023"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/[0.02] text-[var(--text-400)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-400"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </section>

              {/* ====================================== */}
              {/* Right Image                            */}
              {/* ====================================== */}

              <section className="animate-fade-up relative order-1 flex items-center justify-center md:order-2 md:justify-end md:pe-10">
                {/* Outer Rotating Dashed Ring */}
                <div className="animate-spin-slow absolute h-72 w-72 rounded-full border-2 border-dashed border-sky-500/20 sm:h-80 sm:w-80 md:h-96 md:w-96 lg:h-[28rem] lg:w-[28rem]" />

                {/* Middle Solid Ring */}
                <div className="absolute h-60 w-60 rounded-full border border-sky-500/10 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96" />

                {/* Glow */}
                <div className="hero-glow animate-orb absolute h-52 w-52 rounded-full bg-blue-500/15 sm:h-60 sm:w-60 md:h-72 md:w-72" />

                {/* Image Wrapper */}
                <div className="relative z-10 md:translate-x-4 lg:translate-x-8">
                  <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-sky-500/30 shadow-2xl shadow-sky-500/25 sm:h-60 sm:w-60 md:h-72 md:w-72 lg:h-80 lg:w-80">
                    <img
                      src="/images/zico.jpg"
                      alt="Zakarya Al-Sultan"
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/60 via-transparent to-transparent" />
                  </div>

                  {/* Decorative Dots — 6 floating (hidden on small screens) */}
                  <div className="dot-float animate-orb pointer-events-none absolute -left-3 top-1/4 h-3 w-3 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.9)]" />
                  <div className="dot-float animate-orb-reverse pointer-events-none absolute -right-2 top-1/3 h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.9)]" />
                  <div className="dot-float animate-orb pointer-events-none absolute bottom-1/4 -left-1 h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_20px_rgba(167,139,250,0.9)]" />
                  <div className="dot-float animate-orb-reverse pointer-events-none absolute -right-3 bottom-1/3 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.9)]" />
                  <div className="dot-float animate-orb pointer-events-none absolute -top-1 left-1/2 h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.9)]" />
                  <div className="dot-float animate-orb-reverse pointer-events-none absolute -bottom-2 right-1/4 h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.9)]" />
                </div>
              </section>
            </div>

            {/* ====================================== */}
            {/* HERO STATS                             */}
            {/* ====================================== */}

            <div className="animate-fade-up-d5 relative mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 md:mt-20 md:gap-6">
              {stats.map((stat, idx) => {
                const handleStatClick = () => {
                  switch (idx) {
                    case 0:
                    case 1:
                      scrollToSection('skills')
                      break
                    case 2:
                      scrollToSection('projects')
                      break
                    case 3:
                      setCurrentPage('certificates')
                      window.scrollTo({ top: 0, behavior: 'instant' })
                      break
                    default:
                      break
                  }
                }

                return (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={handleStatClick}
                    aria-label={
                      isRTL
                        ? `انقر لعرض ${stat.label}`
                        : `Click to view ${stat.label}`
                    }
                    className="stat-card group relative w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] p-4 text-center backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-[0_20px_50px_-20px_rgba(56,189,248,0.5)] focus-visible:outline-2 focus-visible:outline-sky-400 md:p-5"
                    style={{ animationDelay: `${idx * 0.08}s` }}
                  >
                    {/* Top Gradient Line */}
                    <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Click indicator — arrow ↗ */}
                    <span
                      className="pointer-events-none absolute end-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/10 text-sky-400 opacity-0 transition-all duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M7 17L17 7M17 7H7M17 7v10"
                        />
                      </svg>
                    </span>

                    {/* Value */}
                    <div className="flex items-baseline justify-center gap-0.5">
                      <span className="bg-gradient-to-r from-sky-400 to-indigo-500 bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
                        {stat.value}
                      </span>
                      {stat.suffix && (
                        <span className="text-lg font-bold text-sky-400/80 md:text-xl">
                          {stat.suffix}
                        </span>
                      )}
                    </div>

                    {/* Label */}
                    <div className="mt-1 text-xs text-[var(--text-400)] md:text-sm">
                      {stat.label}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* ====================================== */}
            {/* SCROLL HINT — interactive indicator    */}
            {/* ====================================== */}

            <button
              type="button"
              onClick={() => scrollToSection('education')}
              aria-label={isRTL ? 'انزل للقسم التالي' : 'Scroll to next section'}
              className="group relative mx-auto mt-12 flex cursor-pointer flex-col items-center gap-2 text-[var(--text-400)] transition-colors hover:text-sky-400 md:mt-16"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
                {isRTL ? 'اسحب للأسفل' : 'Scroll Down'}
              </span>
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/5 transition-all duration-300 group-hover:scale-110 group-hover:border-sky-400 group-hover:bg-sky-500/15">
                <svg
                  className="animate-scroll-hint h-4 w-4 text-sky-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </span>
            </button>
          </main>

          {/* ====================================== */}
          {/* EDUCATION SECTION                      */}
          {/* ====================================== */}

          <section id="education" className="relative scroll-mt-24">
            <Education
              onBack={() => scrollToSection('home')}
              setCurrentPage={setCurrentPage}
              t={t}
              isRTL={isRTL}
            />
          </section>

          {/* ====================================== */}
          {/* SKILLS SECTION                         */}
          {/* ====================================== */}

          <section id="skills" className="relative scroll-mt-24">
            <Skills
              onBack={() => scrollToSection('home')}
              t={t}
              isRTL={isRTL}
            />
          </section>

          {/* ====================================== */}
          {/* PROJECTS SECTION                       */}
          {/* ====================================== */}

          <section id="projects" className="relative scroll-mt-24">
            <Projects
              isRTL={isRTL}
              onBack={() => scrollToSection('home')}
              onViewDetails={(slug) => {
                console.log('Selected project:', slug)
              }}
            />
          </section>

          {/* ====================================== */}
          {/* ABOUT SECTION                          */}
          {/* ====================================== */}

          <section id="about" className="relative scroll-mt-24">
            <About
              onBack={() => scrollToSection('home')}
              t={t}
              isRTL={isRTL}
              theme={theme}
            />
          </section>

          {/* ====================================== */}
          {/* CONTACT SECTION                        */}
          {/* ====================================== */}

          <section
            id="contact"
            className="relative scroll-mt-24 px-6 py-20 md:py-28"
          >
            <div className="mx-auto max-w-5xl">
              <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-gradient-to-br from-sky-500/[0.08] via-slate-900/30 to-indigo-500/[0.08] p-10 text-center backdrop-blur md:p-16">
                {/* Decorative orbs */}
                <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 right-0 h-48 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

                <div className="relative">
                  <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">
                    {isRTL ? 'تواصل' : 'Contact'}
                  </p>

                  <h2 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
                    <span className="animate-gradient bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                      {isRTL ? 'لنتحدث معاً' : "Let's Talk"}
                    </span>
                  </h2>

                  <p className="mx-auto mb-10 max-w-2xl text-base leading-8 text-[var(--text-400)] md:text-lg">
                    {isRTL
                      ? 'يسعدني التواصل لمناقشة المشاريع التقنية وفرص التعاون والتطوير المهني.'
                      : 'Feel free to reach out to discuss technology projects, collaboration opportunities, and professional development.'}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <a
                      href="mailto:zico2001s@yahoo.com"
                      className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 px-7 py-3.5 font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_50px_-10px_rgba(56,189,248,0.7)]"
                    >
                      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                      <svg
                        className="relative h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      <span className="relative">
                        {isRTL ? 'البريد الإلكتروني' : 'Email'}
                      </span>
                    </a>

                    <a
                      href="https://github.com/zico3m"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-7 py-3.5 font-semibold text-[var(--text-300)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500/5 hover:text-sky-400"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>

                    <a
                      href="https://https://www.linkedin.com/in/zakarya-al-sultan-2847382a5?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-7 py-3.5 font-semibold text-[var(--text-300)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:bg-sky-500/5 hover:text-sky-400"
                    >
                      LinkedIn
                    </a>

                    <a
                      href="https://wa.me/967738595023"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-7 py-3.5 font-semibold text-[var(--text-300)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-500/5 hover:text-emerald-400"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ====================================== */}
          {/* FOOTER                                 */}
          {/* ====================================== */}

          <footer className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg)]">
            {/* Background Glow */}
            <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-sky-500/5 blur-[100px]" />
            <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-indigo-500/5 blur-[100px]" />

            {/* Top Gradient Line */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent" />

            <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16">
              {/* Main Footer Content */}
              <div className="grid gap-12 border-b border-[var(--border-subtle)] pb-12 md:grid-cols-3">
                {/* Brand */}
                <div className="space-y-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('home')}
                    className="group inline-flex items-center text-3xl font-extrabold tracking-tight"
                  >
                    <span className="transition-colors group-hover:text-sky-400">
                      Zakarya
                    </span>
                    <span className="text-sky-400">.</span>
                  </button>

                  <p className="max-w-sm text-sm leading-7 text-[var(--text-400)]">
                    {isRTL
                      ? 'خريج تقنية معلومات مهتم بتطوير البرمجيات والذكاء الاصطناعي ونظم المعلومات، وأسعى لبناء حلول تقنية ذكية تعالج تحديات واقعية.'
                      : 'Information Technology graduate passionate about software development, artificial intelligence, and information systems. Focused on building intelligent solutions for real-world challenges.'}
                  </p>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2">
                    {['AI', 'Software', 'Data', 'IS'].map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-sky-500/20 bg-sky-500/5 px-3 py-1 text-xs font-medium text-sky-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="md:justify-self-center">
                  <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-[var(--text)]">
                    {isRTL ? 'روابط سريعة' : 'Quick Links'}
                  </h3>

                  <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    {[
                      { id: 'home', en: 'Home', ar: 'الرئيسية' },
                      { id: 'education', en: 'Education', ar: 'التعليم' },
                      { id: 'skills', en: 'Skills', ar: 'المهارات' },
                      { id: 'projects', en: 'Projects', ar: 'المشاريع' },
                      { id: 'about', en: 'About', ar: 'عني' },
                      { id: 'contact', en: 'Contact', ar: 'التواصل' },
                    ].map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() =>
                          scrollToSection(link.id as NavKey)
                        }
                        className="group flex items-center gap-2 text-start text-sm text-[var(--text-400)] transition-colors duration-300 hover:text-sky-400"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-500/40 transition-all duration-300 group-hover:bg-sky-400 group-hover:shadow-[0_0_10px_rgba(56,189,248,0.7)]" />
                        {isRTL ? link.ar : link.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Connect */}
                <div className="md:justify-self-end">
                  <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-[var(--text)]">
                    {isRTL ? 'لنتواصل' : "Let's Connect"}
                  </h3>

                  <p className="mb-5 max-w-xs text-sm leading-7 text-[var(--text-400)]">
                    {isRTL
                      ? 'مهتم بالتعاون في المشاريع التقنية والفرص المهنية والأكاديمية.'
                      : 'Open to collaboration on technology projects and professional or academic opportunities.'}
                  </p>

                  {/* Social Links */}
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://github.com/zico3m"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="group flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-400)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016-.01c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>

                    <a
                    href="https://www.linkedin.com/in/zakarya-al-sultan-2847382a5?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="group flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-400)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.23 0z" />
                      </svg>
                    </a>

                    <a
                      href="mailto:zico2001s@yahoo.com"
                      aria-label="Email"
                      className="group flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-400)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/50 hover:bg-sky-500/10 hover:text-sky-400"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </a>
                  </div>

                  <a
                    href="mailto:zico2001s@yahoo.com"
                    className="mt-5 inline-block text-sm text-[var(--text-400)] transition hover:text-sky-400"
                    dir="ltr"
                  >
                    zico2001s@yahoo.com
                  </a>
                </div>
              </div>

              {/* Bottom Footer */}
              <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-start">
                <p className="text-xs text-[var(--text-400)]">
                  © {new Date().getFullYear()} Zakarya Al-Sultan.{' '}
                  {isRTL ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
                </p>

                <button
                  type="button"
                  onClick={() => scrollToSection('home')}
                  className="group inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/5 px-4 py-2 text-xs font-semibold text-sky-400 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-sky-500/10"
                >
                  {isRTL ? 'العودة للأعلى' : 'Back to Top'}
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </footer>
        </>
      ) : (
        <Certificates
          onBack={handleCertificatesBack}
          t={t}
          isRTL={isRTL}
        />
      )}

      <ChatWidget lang={lang} />
    </div>
  )
}

export default App