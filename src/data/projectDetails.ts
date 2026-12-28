export interface ProjectDetails {
  gallery: string[]
  graduationProject?: boolean
}

export const projectDetails: Record<string, ProjectDetails> = {
  'nabaa-ai-news': {
    graduationProject: true,
    gallery: [
      'public/projects/nabaa/caht.jpg',
      'public/projects/nabaa/ditels.jpg',
      'public/projects/nabaa/interest.jpg',
      'public/projects/nabaa/profail.jpg',
      'public/projects/nabaa/weather.jpg',
      'public/projects/nabaa/artical.jpg',

    ],
  },

  'arabic-news-classification': {
    graduationProject: false,
    gallery: [
      'public/projects/nabaa/arabic-news.jpg',
    ],
  },
}