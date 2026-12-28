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

interface ProjectCardProps {
  project: Project
  onViewDetails: (slug: string) => void
  isRTL: boolean
  t: {
    viewDetails: string
    featured: string
  }
}

export default function ProjectCard({
  project,
  onViewDetails,
  isRTL,
  t,
}: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/20">
      
      {/* Glow Effect on Hover */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 via-blue-500/0 to-purple-500/0 opacity-0 transition-opacity duration-500 group-hover:from-cyan-500/5 group-hover:via-blue-500/5 group-hover:to-purple-500/5 group-hover:opacity-100" />

     

      {/* Project Image */}
      <div className="relative h-52 overflow-hidden bg-slate-900">
        <img
          src={project.image}
          alt={isRTL ? project.titleAr : project.titleEn}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Featured Badge - Bottom Right */}
{project.featured && (
  <div className="absolute bottom-4 end-4 z-20 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 px-3 py-1 text-xs font-bold text-slate-950 shadow-lg shadow-yellow-500/30">
    <svg
      className="h-3.5 w-3.5"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
    {t.featured}
  </div>
)}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
        
        {/* Category Badge */}
        <span className="absolute start-4 top-4 z-10 rounded-full border border-cyan-500/40 bg-slate-950/80 px-3 py-1 text-xs font-semibold text-cyan-400 backdrop-blur-md shadow-lg">
          {isRTL ? project.categoryAr : project.categoryEn}
        </span>

        {/* Decorative Corner */}
        <div className="absolute bottom-0 end-0 h-20 w-20 bg-gradient-to-tl from-cyan-500/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* Project Content */}
      <div className="relative flex flex-1 flex-col p-6">
        
        {/* Title */}
        <h3 className="mb-3 text-xl font-bold leading-tight text-[var(--text)] transition-colors duration-300 group-hover:text-cyan-400">
          {isRTL ? project.titleAr : project.titleEn}
        </h3>

        {/* Description */}
        <p className="mb-5 text-sm leading-7 text-[var(--text-400)] line-clamp-3">
          {isRTL ? project.descriptionAr : project.descriptionEn}
        </p>

        {/* Technologies */}
        <div className="mb-6 flex flex-wrap gap-2">
         {project.technologies.slice(0, 5).map((tech)  => (
            <span
              key={tech}
              className="group/tech relative rounded-md border border-[var(--border-subtle)] bg-gradient-to-br from-white/[0.02] to-white/[0.05] px-3 py-1 text-xs font-medium text-[var(--text-300)] transition-all duration-300 hover:border-cyan-400/50 hover:text-cyan-400 hover:shadow-sm hover:shadow-cyan-500/20"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="rounded-md border border-[var(--border-subtle)] bg-white/[0.02] px-3 py-1 text-xs font-medium text-[var(--text-400)]">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-auto flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
          
          {/* View Details Button */}
          <button
            type="button"
            onClick={() => onViewDetails(project.slug)}
            className="group/btn relative flex-1 overflow-hidden rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/40"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {t.viewDetails}
              <svg 
                className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d={isRTL ? "M11 19l-7-7 7-7m8 14l-7-7 7-7" : "M13 5l7 7-7 7M5 5l7 7-7 7"} 
                />
              </svg>
            </span>
            {/* Shine Effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
          </button>

          {/* GitHub Button */}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="group/gh flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-[var(--text-300)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          )}

          {/* Demo Button (Optional) */}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              className="group/demo flex items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-[var(--text-300)] transition-all duration-300 hover:-translate-y-0.5 hover:border-green-400 hover:bg-green-500/10 hover:text-green-400 hover:shadow-lg hover:shadow-green-500/10"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}