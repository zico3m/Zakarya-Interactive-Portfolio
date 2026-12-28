export interface ProjectDetails {
  gallery: string[]
  graduationProject?: boolean
}

export const projectDetails: Record<string, ProjectDetails> = {
  'nabaa-ai-news': {
    graduationProject: true,
    gallery: [
      'projects/nabaa/caht.jpg',
      'projects/nabaa/ditels.jpg',
      'projects/nabaa/interest.jpg',
      'projects/nabaa/profail.jpg',
      'projects/nabaa/weather.jpg',
      'projects/nabaa/artical.jpg',

    ],
  },

  'arabic-news-classification': {
    graduationProject: false,
    gallery: [
      'public/projects/nabaa/arabic-news.jpg',
    ],
  },
}