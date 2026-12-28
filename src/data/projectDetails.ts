export interface ProjectDetails {
  gallery: string[]
  graduationProject?: boolean
}

export const projectDetails: Record<string, ProjectDetails> = {
  'nabaa-ai-news': {
    graduationProject: true,
    gallery: [
      '/projects/nabaa/screen1.png',
      '/projects/nabaa/screen2.png',
      '/projects/nabaa/screen3.png',
      '/projects/nabaa/screen4.png',
    ],
  },

  'arabic-news-classification': {
    graduationProject: false,
    gallery: [
      'public/projects/nabaa/arabic-news.jpg',
    ],
  },
}