import ProjectCard from '../components/projects/ProjectCard'
import { projectsData } from '../data/projects'
import { useState } from 'react'
import ProjectDetailsModal from '../components/projects/ProjectDetailsModal'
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

interface ProjectsProps {
  isRTL: boolean
  onBack: () => void
  onViewDetails: (slug: string) => void
}

export default function Projects({
  isRTL,
  onBack: _onBack,
}: ProjectsProps) {
  const projects: Project[] = Array.isArray(projectsData)
    ? projectsData
    : []

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null)

  const handleViewDetails = (slug: string) => {
    const project = projects.find((p) => p.slug === slug)

    if (project) {
      setSelectedProject(project)
    }
  }

  const content = {
    en: {
      title: 'My Projects',
      subtitle:
        'A collection of my academic and personal projects, exploring software development, artificial intelligence, and data analytics.',
      viewDetails: 'View Details',
      featured: 'Featured',
      back: 'Back to Home',
      empty: 'No projects available yet.',
    },
    ar: {
      title: 'مشاريعي',
      subtitle:
        'مجموعة من مشاريعي الأكاديمية والشخصية في تطوير البرمجيات والذكاء الاصطناعي وتحليل البيانات.',
      viewDetails: 'عرض التفاصيل',
      featured: 'مميز',
      back: 'العودة للرئيسية',
      empty: 'لا توجد مشاريع متاحة حاليًا.',
    },
  }

  const t = isRTL ? content.ar : content.en

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-500"
    >
      {/* Background Effects */}
      <div className="animate-orb pointer-events-none fixed -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="animate-orb-reverse pointer-events-none fixed -right-40 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      {/* Navbar (للتناسق مع باقي الصفحات) */}
      
      <main className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
        {/* Page Header */}
        <div className="animate-fade-up mb-16 text-center">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            {t.title.split(' ')[0]}{' '}
            <span className="animate-gradient bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {t.title.split(' ').slice(1).join(' ')}
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-[var(--text-400)] md:text-lg">
            {t.subtitle}
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" />
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isRTL={isRTL}
                t={{
                  viewDetails: t.viewDetails,
                  featured: t.featured, // تم إضافته لتعمل شارة "مميز"
                }}
               onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--bg-glass)] text-[var(--text-400)]">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <p className="text-lg text-[var(--text-400)]">{t.empty}</p>
          </div>
        )}

        {/* Back Button (Bottom) */}
       
           </main>

      {/* Project Details Modal */}
      {selectedProject && (
        <ProjectDetailsModal
          project={selectedProject}
          isRTL={isRTL}
          onClose={() => setSelectedProject(null)}
        />
      )}

    </div>
  )
}
