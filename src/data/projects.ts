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
,
{
  id: 4,
  slug: "zakarya-interactive-portfolio",

  titleEn: "Zakarya | Interactive Portfolio",
  titleAr: "زكريا | الموقع الشخصي التفاعلي",

  descriptionEn:
    "A modern, bilingual personal portfolio developed using React and TypeScript. The website showcases academic qualifications, technical skills, projects, and certificates through a responsive interface. It supports Arabic and English, light and dark themes, interactive project details, and an integrated AI assistant that allows visitors to ask questions about Zakarya's background and work.",

  descriptionAr:
    "موقع شخصي تفاعلي ثنائي اللغة تم تطويره باستخدام React وTypeScript لعرض المؤهلات الأكاديمية والمهارات التقنية والمشاريع والشهادات. يتميز بتصميم متجاوب يدعم العربية والإنجليزية والوضعين الفاتح والداكن، مع عرض تفاعلي لتفاصيل المشاريع ودمج مساعد ذكي يتيح للزوار طرح الأسئلة حول زكريا وخلفيته الأكاديمية ومشاريعه.",

  categoryEn: "Web Development & Interactive Portfolio",
  categoryAr: "تطوير الويب والمواقع التفاعلية",

  image: "/projects/portfolio.jpg",

  technologies: [
    "React",
    "TypeScript",
    "Vite",
    "Tailwind CSS",
    "JavaScript",
    "HTML",
    "CSS",
    "Responsive Design"
  ],

  github:
    "https://github.com/zico3m/Zakarya-Interactive-Portfolio",

  featured: false
},

{
  id: 5,
  slug: "zakarya-ai-assistant",

  titleEn: "Zakarya AI Assistant | RAG-Powered Chatbot",
  titleAr: "مساعد زكريا الذكي | نظام محادثة مدعوم بتقنية RAG",

  descriptionEn:
    "A bilingual AI-powered portfolio assistant designed to answer visitors' questions about Zakarya's education, skills, projects, and achievements. The system combines a structured JSON knowledge base, semantic retrieval using multilingual embeddings, and Qwen through the Groq API to generate context-grounded responses. It includes a FastAPI backend, conversation memory, and independent visitor sessions. The assistant is deployed on Render and integrated with the personal portfolio.",

  descriptionAr:
    "مساعد ذكي ثنائي اللغة للإجابة عن أسئلة زوار الموقع حول المؤهلات الأكاديمية والمهارات والمشاريع والإنجازات. يجمع النظام بين قاعدة معرفة منظمة بصيغة JSON والاسترجاع الدلالي باستخدام التمثيلات المتجهية متعددة اللغات ونموذج Qwen عبر Groq API لتوليد إجابات مستندة إلى المعلومات المتاحة. يتضمن واجهة خلفية باستخدام FastAPI وذاكرة محادثة وجلسات مستقلة للزوار، وهو مستضاف على Render ومدمج مع الموقع الشخصي.",

  categoryEn: "Artificial Intelligence & RAG Systems",
  categoryAr: "الذكاء الاصطناعي وأنظمة الاسترجاع المعزز بالتوليد",

  image: "/projects/ai-assistant.jpg",

  technologies: [
    "Python",
    "FastAPI",
    "Groq API",
    "Qwen",
    "RAG",
    "Hugging Face",
    "Multilingual Embeddings",
    "JSON",
    "REST API"
  ],

  github:
    "https://github.com/zico3m/zakarya-ai-assistant",

  featured: false
}
]

