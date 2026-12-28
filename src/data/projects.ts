export const projectsData = [
  {
    id: 1,
    slug: "nabaa-ai-news",

    titleEn: "Nabaa | AI-Powered News Platform",
    titleAr: "نبأ | منصة إخبارية مدعومة بالذكاء الاصطناعي",

    descriptionEn:
      "Nabaa is an AI-powered news application developed as a graduation project. It integrates news aggregation, Arabic natural language processing, news classification, summarization, and other intelligent features to improve how users access and interact with news content.",

    descriptionAr:
      "نبأ هو تطبيق إخباري مدعوم بالذكاء الاصطناعي، تم تطويره كمشروع تخرج. يجمع بين تجميع الأخبار ومعالجة اللغة العربية الطبيعية وتصنيف الأخبار وتلخيصها وميزات ذكية أخرى لتحسين وصول المستخدمين إلى المحتوى الإخباري والتفاعل معه.",

    categoryEn: "Software Development & Artificial Intelligence",
    categoryAr: "تطوير البرمجيات والذكاء الاصطناعي",

    image: "/images/image.jpg",

    technologies: [
      "Flutter",
      "Dart",
      "Supabase",
      "Python",
      "NLP",
      "RAG",
      "Text Classification",
      "Sentiment Analysis",
      "Text Summarization",
      "Text-to-Speech"
    ],

    github: "https://github.com/zico3m/Nabaa-AI-Journalism-Platform",

    featured: true
  },



{
  id: 2,
  slug: "arabic-news-classification",

  titleEn: "Arabic News Classification using MARBERT",
  titleAr: "تصنيف الأخبار العربية باستخدام MARBERT",

  descriptionEn:
    "An Arabic news classification system developed by fine-tuning the MARBERT transformer model. The project applies natural language processing and deep learning techniques to classify Arabic news articles into different categories.",

  descriptionAr:
    "نظام لتصنيف الأخبار العربية باستخدام نموذج MARBERT القائم على بنية Transformers. يعتمد المشروع على ضبط النموذج باستخدام تقنيات معالجة اللغة الطبيعية والتعلم العميق لتصنيف المقالات الإخبارية العربية إلى فئات مختلفة.",

  categoryEn: "Natural Language Processing",
  categoryAr: "معالجة اللغة الطبيعية",

  image: "/public/projects/nabaa/arabic-news.jpg",

  technologies: [
    "Python",
    "MARBERT",
    "PyTorch",
    "Hugging Face",
    "Transformers",
    "Scikit-learn",
    "Pandas",
    "NLP"
  ],

  github:
    "https://github.com/zico3m/Arabic-News-Classification-using-MARBERT",

  demo:
    "https://huggingface.co/spaces/zico2m/arabic-news-classifier",

  featured: false
},
{
  id: 3,
  slug: "arabic-comments-classification",

  titleEn: "Arabic Comments Classification & Sentiment Analysis",
  titleAr: "تصنيف التعليقات العربية وتحليل المشاعر",

  descriptionEn:
    "A data analysis and machine learning project focused on understanding audience sentiment and engagement patterns in Arabic YouTube comments. The project combines natural language processing, exploratory data analysis, visualization, and sentiment classification.",

  descriptionAr:
    "مشروع لتحليل البيانات وتعلم الآلة يهدف إلى فهم مشاعر الجمهور وأنماط التفاعل في تعليقات YouTube العربية. يجمع بين معالجة اللغة الطبيعية والتحليل الاستكشافي للبيانات والتصورات البيانية وتصنيف المشاعر.",

  categoryEn: "Natural Language Processing & Data Analytics",
  categoryAr: "معالجة اللغة الطبيعية وتحليل البيانات",

  image: "public/projects/comments-classification.jpg",

  technologies: [
    "Python",
    "Pandas",
    "NumPy",
    "NLTK",
    "Matplotlib",
    "Seaborn",
    "Machine Learning",
    "Sentiment Analysis"
  ],

github: "https://github.com/zico3m/comments-classification",

demo: "https://huggingface.co/spaces/zico2m/comments-analyzer",

featured: false
}



]

// export const projectsData = [
//   {
//     id: 1,
//     titleEn: "Nabaa | AI-Powered News Platform",
//     titleAr: "منصة نبأ | منصة أخبار مدعومة بالذكاء الاصطناعي",
//     descriptionEn: "An intelligent news aggregation platform that uses NLP to categorize, summarize, and recommend news articles based on user preferences.",
//     descriptionAr: "منصة تجميع أخبار ذكية تستخدم معالجة اللغة الطبيعية (NLP) لتصنيف وتلخيص واقتراح المقالات الإخبارية بناءً على تفضيلات المستخدم.",
//     categoryEn: "Artificial Intelligence",
//     categoryAr: "الذكاء الاصطناعي",
//     image: "/public/images/image.jpg", // ضع صورة المشروع في مجلد public/projects
//     technologies: ["Python", "NLP", "React", "FastAPI", "PostgreSQL"],
//     github: "https://github.com/zico2m/nabaa",
//     demo: "https://nabaa-demo.com",
//     featured: true,
//     slug: "nabaa-ai-news",
//   },
//   {
//     id: 2,
//     titleEn: "E-Commerce Dashboard",
//     titleAr: "لوحة تحكم متجر إلكتروني",
//     descriptionEn: "A comprehensive analytics dashboard for tracking sales, inventory, and customer behavior with interactive data visualizations.",
//     descriptionAr: "لوحة تحكم تحليلية شاملة لتتبع المبيعات والمخزون وسلوك العملاء مع تصورات بيانات تفاعلية.",
//     categoryEn: "Data Analytics",
//     categoryAr: "تحليل البيانات",
//     image: "/projects/dashboard.jpg",
//     technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "Firebase"],
//     github: "https://github.com/zico2m/ecommerce-dashboard",
//     featured: false,
//     slug: "ecommerce-dashboard",
//   }
// ]