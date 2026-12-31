export const translations = {
  en: {
    // =========================
    // General
    // =========================

    home: 'Home',
    about: 'About',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',

    helloIm: "Hello, I'm",

    description:
      'Software developer with a background in Information Technology and systems analysis, focused on web and mobile development, artificial intelligence, data analytics and automation. I have built AI-powered applications, developed Arabic NLP models and deployed an intelligent assistant for my portfolio. I am interested in connecting technology with business needs, improving processes, and intelligent information systems that support data-driven decision-making',
    viewWork: 'View My Work',
    downloadCV: 'Download CV',

    settings: 'Settings',
    language: 'Language',
    theme: 'Theme',
    dark: 'Dark',
    light: 'Light',

    backToHome: 'Back to Home',

    // =========================
    // About Page
    // =========================
aboutPage: {
  title: 'About Me',

  whoIAmTitle: 'Who I Am',
  whoIAmSubtitle: 'Software Developer | AI & Data Enthusiast',

  whoIAmText1:
    "I'm Zakarya Sultan Othman Hasan Al-Kadahi, an Information Technology graduate from the University of Science and Technology in Yemen. My academic background has provided me with a foundation in software development, systems analysis, databases, and information systems, shaping my interest in understanding how technology can solve practical problems and support organizational needs.",

  whoIAmText2:
    "My technical interests span web and mobile application development, artificial intelligence, machine learning, natural language processing, data analytics, and workflow automation. I enjoy working across these areas, from analyzing requirements and designing systems to developing applications, integrating intelligent technologies, and turning ideas into functional solutions.",

  whoIAmText3:
    "Through academic and independent projects, I have gained hands-on experience building software and AI-powered solutions. My work includes leading the technical implementation of Nabaa, an AI-powered Arabic journalism platform, developing Arabic news classification and sentiment analysis models, and building and deploying a personal portfolio with an AI-powered assistant. These experiences have strengthened my problem-solving abilities, technical adaptability, and understanding of how different technologies work together.",

  whoIAmQuote:
    "I believe the real value of technology lies not only in building applications, but in understanding problems, connecting people, processes, and data, and designing intelligent systems that improve efficiency and support informed, data-driven decision-making.",

  careerTitle: 'My Career Direction',

  career1Title: 'Continuous Learning & Technical Growth',
  career1Text:
    "I am committed to continuously strengthening my skills in software engineering, artificial intelligence, data analytics, and automation. I aim to deepen my understanding of system design, modern development practices, and emerging technologies through practical projects, experimentation, and continuous improvement.",

  career2Title: 'Graduate Studies & Research Interests',
  career2Text:
    "I aspire to pursue a master's degree in Management Information Systems (MIS), focusing on the intersection of technology, business, and organizational decision-making. My academic interests include intelligent information systems, AI-driven decision support, business analytics, digital transformation, and the integration of emerging technologies into organizational processes.",

  career3Title: 'Long-Term Professional Vision',
  career3Text:
    "My long-term ambition is to grow into roles that combine technical expertise with strategic thinking, particularly in IT consulting, solutions architecture, intelligent systems development, and technology project management. I aim to contribute to designing and implementing technology-driven solutions that address organizational challenges, optimize operations, and enable better decisions.",

  career4Title: 'Practical Development & Innovation',
  career4Text:
    "Alongside my academic and professional ambitions, I intend to remain actively involved in software development and applied AI. I want to continue building web and mobile applications, developing intelligent models, exploring automation, and creating end-to-end solutions. Maintaining strong practical skills is essential to my goal of connecting technical implementation with systems thinking and business needs.",
},
    // =========================
    // Projects Page & Modal
    // =========================

    projectsPage: {
      // Projects Page

      title: 'My Projects',

      subtitle:
        'A collection of my academic and personal projects, exploring software development, artificial intelligence, and data analytics.',

      viewDetails: 'View Details',
      featured: 'Featured',
      back: 'Back to Home',
      empty: 'No projects available yet.',

      // Project Details Modal

      overview: 'Project Overview',
      features: 'Key Features',
      gallery: 'Project Gallery',
      technologies: 'Technologies Used',
      contribution: 'My Contribution',

      // Nabaa Contribution

      contributionRole:
        'Lead Developer | Full-Stack Development & AI Integration',

      contributionDescription:
        'As the primary developer of Nabaa, I was responsible for the end-to-end technical development of the platform, including application architecture, UI/UX implementation using Flutter, backend integration with Supabase, AI model development, and the integration of intelligent features into the application.',

      responsibilities: [
        {
          title: 'System Architecture',
          description:
            'Designed the overall application architecture and organized the integration of its technical components.',
        },
        {
          title: 'Application Development',
          description:
            'Developed the application interface and implemented its core functionality using Flutter and Dart.',
        },
        {
          title: 'AI Model Development',
          description:
            'Developed and integrated AI models and natural language processing capabilities for intelligent news processing.',
        },
        {
          title: 'System Integration',
          description:
            'Connected the application, backend services, database, and AI components into an integrated system.',
        },
      ],

      // Nabaa Features

      featuresList: [
        {
          title: 'News Aggregation',
          description:
            'Collecting and organizing news content within a unified application.',
        },
        {
          title: 'News Classification',
          description:
            'Using natural language processing to categorize news content.',
        },
        {
          title: 'AI-Powered Summarization',
          description:
            'Generating concise summaries to make news content easier to explore.',
        },
        {
          title: 'Sentiment Analysis',
          description:
            'Analyzing sentiment in text using natural language processing.',
        },
        {
          title: 'Text-to-Speech',
          description:
            'Providing audio output for supported text content.',
        },
      ],

      // Buttons & Labels

      github: 'View on GitHub',
      demo: 'Live Demo',
      close: 'Close project details',
      graduation: 'Graduation Project',
      featuredProject: 'Featured Project',
      role: 'My Role',

      // =====================================
      // MARBERT PROJECT
      // =====================================

      marbert: {
        problemTitle: 'Problem & Solution',

        problem:
          'The growing volume of Arabic digital news makes manual and keyword-based classification increasingly inefficient. Traditional approaches often struggle to capture the linguistic context and semantic complexity of Arabic text.',

        solution:
          'Developed an automated Arabic news classification system by fine-tuning the pretrained MARBERT transformer model to classify news articles into seven predefined categories.',

        datasetTitle: 'Dataset & Preprocessing',

        datasetDescription:
          'The dataset contains 45,500 Arabic news samples, balanced across seven categories with 6,500 samples per category.',

        preprocessing: [
          'Removed Arabic diacritics and tatweel characters.',
          'Removed unwanted numbers and non-Arabic symbols.',
          'Removed journalist attribution patterns from news text.',
          'Normalized whitespace and cleaned textual content.',
          'Split the dataset into 80% training, 10% validation, and 10% testing using stratified sampling.',
        ],

        modelTitle: 'Model Development',

        modelDescription:
          'Fine-tuned UBC-NLP/MARBERT for seven-class Arabic news classification using Hugging Face Transformers and PyTorch.',

        modelSettings: [
          'Base Model: UBC-NLP/MARBERT',
          'Classification Labels: 7',
          'Maximum Sequence Length: 256',
          'Learning Rate: 2e-5',
          'Batch Size: 8',
          'Training Epochs: 3',
          'Weight Decay: 0.01',
        ],

        featuresTitle: 'Key Features',

        features: [
          {
            title: 'Arabic Language Understanding',
            description:
              'Uses MARBERT contextual representations to process Arabic news content.',
          },
          {
            title: 'Multi-Class Classification',
            description:
              'Classifies news into sports, technology, culture, medicine, finance, politics, and religion.',
          },
          {
            title: 'Arabic Text Preprocessing',
            description:
              'Implements a preprocessing pipeline tailored to Arabic news text.',
          },
          {
            title: 'RESTful API',
            description:
              'Provides model inference through FastAPI with Pydantic input validation.',
          },
          {
            title: 'Model Deployment',
            description:
              'Uses ngrok to expose a public API endpoint for testing and integration.',
          },
          {
            title: 'Model Portability',
            description:
              'Stores model weights, tokenizer, and label mappings for future deployment.',
          },
        ],

        evaluationTitle: 'Model Evaluation',

        evaluationDescription:
          'The model was evaluated on a held-out test set using Accuracy, Precision, Recall, and Macro F1-score. A classification report was generated to examine performance across the seven news categories.',
      },

      // =====================================
      // COMMENTS CLASSIFICATION PROJECT
      // =====================================

      comments: {
        problemTitle: 'Problem & Solution',

        problem:
          'Understanding audience sentiment across large volumes of YouTube comments is challenging when relying on manual review. Content creators need efficient ways to identify audience reactions and engagement patterns.',

        solution:
          'Developed a data analysis and machine learning project to explore YouTube comments, identify audience engagement patterns, and automate sentiment classification.',

        datasetTitle: 'Dataset & Preprocessing',

        datasetDescription:
          'The project uses a dataset of YouTube comments obtained from Kaggle, containing audience interactions across different videos and channels.',

        preprocessing: [
          'Processed and cleaned comment data using Python and Pandas.',
          'Applied Arabic text processing techniques using NLTK.',
          'Removed Arabic stop words to reduce unnecessary textual noise.',
          'Prepared comment data for analysis and sentiment classification.',
        ],

        analysisTitle: 'Exploratory Data Analysis',

        analysisDescription:
          'Performed exploratory analysis to understand audience sentiment distributions, compare engagement across channels, and identify patterns in user interactions.',

        analysisFeatures: [
          'Sentiment distribution analysis',
          'Audience engagement patterns',
          'Channel-level comparisons',
          'Statistical data visualization',
        ],

        classificationTitle: 'Sentiment Classification',

        classificationDescription:
          'Developed a machine learning-based approach to automatically classify comment sentiment. The deployed Comments Analyzer application allows users to submit Arabic text and receive a positive or negative sentiment prediction.',

        featuresTitle: 'Key Features',

        features: [
          {
            title: 'Arabic Sentiment Analysis',
            description:
              'Analyzes Arabic comments to identify positive and negative sentiment.',
          },
          {
            title: 'Audience Behavior Analysis',
            description:
              'Explores engagement patterns and audience reactions across YouTube content.',
          },
          {
            title: 'Data Visualization',
            description:
              'Uses Matplotlib and Seaborn to visualize sentiment distributions and channel comparisons.',
          },
          {
            title: 'Text Preprocessing',
            description:
              'Processes Arabic comments using NLP techniques, including stop-word removal.',
          },
          {
            title: 'Interactive Demo',
            description:
              'Provides an online interface through Hugging Face Spaces for testing sentiment predictions.',
          },
        ],
      },
    },

    // =========================
    // Education Page
    // =========================

    educationPage: {
      title: 'Education & Certifications',

      subtitle:
        'My academic background, achievements, and educational and professional certifications.',

      degree: 'Bachelor of Information Technology',
      university: 'University of Science and Technology, Yemen',
      year: '2026',

      description:
        "I graduated from the University of Science and Technology, Yemen, in 2026 with a Bachelor's degree in Information Technology and a cumulative grade of 87.92%.",

      highlights: {
        gradeTitle: 'Academic Performance',
        gradeValue: '87.92%',
        gradeSub: 'Cumulative Undergraduate Grade',

        rankTitle: 'Academic Ranking',
        rankValue: '10th Place',
        rankSub: 'Information Technology Specialization',

        projectTitle: 'Graduation Project',
        projectValue: '99/100',
        projectSub: 'Nabaa | AI-Powered News Platform',
      },

      certsSection: {
        title: 'Certificates & Documents',

        subtitle:
          'A collection of my academic documents, professional certifications, and training certificates.',

        viewAllBtn: 'View All Certificates',
      },

      categories: {
        academic: 'Academic Documents',
        academicDesc:
          "Bachelor's Degree Certificate & Official Academic Transcript.",

        professional: 'Professional & Training',
        professionalDesc:
          'Communication, Critical Thinking, Leadership Skills, and ICDL.',

        additional: 'Additional Certificates',
        additionalDesc:
          'Certificates from completed courses, training programs, and professional development.',
      },

      closing: {
        title: 'Continuous Learning',
        text:
          'I continue to develop my knowledge and skills through independent learning, practical projects, and professional development opportunities.',
      },
    },

    // =========================
    // Certificates Page
    // =========================

    certificatesPage: {
      title: 'My Certificates',
      subtitle: 'Browse my academic and professional certificates.',

      filters: {
        all: 'All Documents',
        academic: 'Academic',
        professional: 'Professional',
        training: 'Training',
      },

      viewBtn: 'View',
      downloadBtn: 'Download',
      emptyState: 'No certificates found in this category.',
    },

    // =========================
    // Skills Page
    // =========================

    skillsPage: {
      title: 'My Skills',

      subtitle:
        'A comprehensive view of my technical expertise and the tools I use to build intelligent software solutions.',

      skillCount: 'skills',

      categories: {
        software: 'Programming',
        mobile: 'Mobile Development',
        ai: 'AI & Machine Learning',
        data: 'Data & Analytics',
        databases: 'Databases & Cloud',
        tools: 'Tools & Technologies',
      },

      skills: {
        software: [
          'Python',
          'C++',
          'C#',
          'Java',
          'PHP',
          'JavaScript',
          'SQL',
          'HTML',
          'CSS',
          'Flask',
          'jQuery',
        ],

        mobile: [
          'Flutter',
          'Dart',
          'GetX',
          'Provider',
          'MVVM',
          'MVC',
          'REST APIs',
          'Cross-Platform',
        ],

        ai: [
          'Machine Learning',
          'Deep Learning',
          'NLP',
          'RAG',
          'MARBERT',
          'TensorFlow',
          'Scikit-learn',
          'Hugging Face',
        ],

        data: [
          'Power BI',
          'Data Analysis',
          'Pandas',
          'Data Visualization',
        ],

        databases: [
          'Supabase',
          'PostgreSQL',
          'SQL Server',
          'SQLite',
        ],

        tools: [
          'Git',
          'GitHub',
          'VS Code',
          'Jupyter',
          'CCNA',
        ],
      },
    },
  },

  // =====================================================
  // ARABIC TRANSLATIONS
  // =====================================================

  ar: {
    // =========================
    // General
    // =========================

    home: 'الرئيسية',
    about: 'عني',
    education: 'التعليم',
    skills: 'المهارات',
    projects: 'المشاريع',
    contact: 'تواصل',

    helloIm: 'مرحباً، أنا',

    description:
      'مطوّر برمجيات بخلفية في تقنية المعلومات وتحليل الأنظمة، أركز على تطوير تطبيقات الويب والجوال، والذكاء الاصطناعي، وتحليل البيانات، والأتمتة. بنيتُ تطبيقات مدعومة بالذكاء الاصطناعي، وطوّرتُ نماذج لمعالجة اللغة العربية، ونشرتُ مساعدًا ذكيًا لملف أعمالي. أهتم بربط التقنية باحتياجات الأعمال، وتحسين العمليات، ونظم المعلومات الذكية الداعمة لاتخاذ القرار المبني على البيانات',

    viewWork: 'شاهد أعمالي',
    downloadCV: 'تحميل السيرة الذاتية',

    settings: 'الإعدادات',
    language: 'اللغة',
    theme: 'الثيم',
    dark: 'داكن',
    light: 'فاتح',

    backToHome: 'العودة للرئيسية',

    // =========================
    // About Page
    // =========================

    aboutPage: {
  title: 'عني',

  whoIAmTitle: 'من أنا',
  whoIAmSubtitle: 'مطور برمجيات | مهتم بالذكاء الاصطناعي وتحليل البيانات',

  whoIAmText1:
    'أنا زكريا السلطان عثمان حسن الكدهي، خريج تقنية معلومات من جامعة العلوم والتكنولوجيا في اليمن. منحتني خلفيتي الأكاديمية أساسًا معرفيًا في تطوير البرمجيات، وتحليل الأنظمة، وقواعد البيانات، ونظم المعلومات، وأسهمت في تشكيل اهتمامي بفهم كيفية توظيف التكنولوجيا لمعالجة المشكلات العملية وتلبية احتياجات المؤسسات.',

  whoIAmText2:
    'تشمل اهتماماتي التقنية تطوير تطبيقات الويب والهواتف الذكية، والذكاء الاصطناعي، وتعلم الآلة، ومعالجة اللغات الطبيعية، وتحليل البيانات، وأتمتة العمليات. أستمتع بالعمل في هذه المجالات، بدءًا من تحليل المتطلبات وتصميم الأنظمة، وصولًا إلى تطوير التطبيقات ودمج التقنيات الذكية وتحويل الأفكار إلى حلول عملية قابلة للتطبيق.',

  whoIAmText3:
    'من خلال مشاريعي الأكاديمية والمستقلة، اكتسبت خبرة تطبيقية في تطوير البرمجيات وبناء الحلول المدعومة بالذكاء الاصطناعي. تشمل أعمالي قيادة الجانب التقني في تطوير «نبأ»، وهي منصة صحفية عربية مدعومة بالذكاء الاصطناعي، وتطوير نماذج لتصنيف الأخبار العربية وتحليل المشاعر، بالإضافة إلى بناء ونشر موقعي الشخصي التفاعلي المزود بمساعد ذكي. وقد عززت هذه التجارب قدراتي في حل المشكلات، والتكيف مع التقنيات المختلفة، وفهم كيفية تكاملها لبناء أنظمة متكاملة.',

  whoIAmQuote:
    'أؤمن بأن القيمة الحقيقية للتكنولوجيا لا تكمن في بناء التطبيقات فحسب، بل في فهم المشكلات، والربط بين الأفراد والعمليات والبيانات، وتصميم أنظمة ذكية تسهم في تحسين الكفاءة ودعم اتخاذ قرارات مدروسة قائمة على البيانات.',

  careerTitle: 'توجهي الأكاديمي والمهني',

  career1Title: 'التعلم المستمر والتطور التقني',
  career1Text:
    'أسعى باستمرار إلى تطوير مهاراتي في هندسة البرمجيات، والذكاء الاصطناعي، وتحليل البيانات، والأتمتة، مع تعميق معرفتي بتصميم الأنظمة وممارسات التطوير الحديثة والتقنيات الناشئة. وأعتمد في ذلك على التعلم التطبيقي، وتنفيذ المشاريع، والتجربة، والتحسين المستمر.',

  career2Title: 'الدراسات العليا والاهتمامات البحثية',
  career2Text:
    'أطمح إلى متابعة دراسة الماجستير في نظم المعلومات الإدارية (MIS)، مع التركيز على العلاقة بين التكنولوجيا والأعمال وصناعة القرار داخل المؤسسات. وتشمل اهتماماتي الأكاديمية والبحثية نظم المعلومات الذكية، وأنظمة دعم القرار المعتمدة على الذكاء الاصطناعي، وتحليلات الأعمال، والتحول الرقمي، وتوظيف التقنيات الحديثة في تحسين العمليات المؤسسية.',

  career3Title: 'الرؤية المهنية طويلة المدى',
  career3Text:
    'أطمح على المدى البعيد إلى بناء مسار مهني يجمع بين الخبرة التقنية والتفكير الاستراتيجي، خاصة في مجالات الاستشارات التقنية، وهندسة الحلول، وتطوير الأنظمة الذكية، وإدارة المشاريع التقنية. وأسعى إلى المساهمة في تصميم وتنفيذ حلول تقنية تعالج التحديات المؤسسية، وتحسن كفاءة العمليات، وتدعم اتخاذ القرارات المبنية على البيانات.',

  career4Title: 'التطوير العملي والابتكار',
  career4Text:
    'إلى جانب طموحاتي الأكاديمية والمهنية، أحرص على الاستمرار في ممارسة تطوير البرمجيات والتطبيقات العملية للذكاء الاصطناعي. وأسعى إلى مواصلة بناء تطبيقات الويب والهواتف الذكية، وتطوير النماذج الذكية، واستكشاف حلول الأتمتة، وإنشاء أنظمة متكاملة من الفكرة إلى التنفيذ. وأرى أن الحفاظ على مهارات تقنية تطبيقية قوية أمر أساسي لتحقيق هدفي في الربط بين التطوير البرمجي، وتحليل الأنظمة، واحتياجات الأعمال.',
},
    // =========================
    // Projects Page & Modal
    // =========================

    projectsPage: {
      // Projects Page

      title: 'مشاريعي',

      subtitle:
        'مجموعة من مشاريعي الأكاديمية والشخصية في تطوير البرمجيات والذكاء الاصطناعي وتحليل البيانات.',

      viewDetails: 'عرض التفاصيل',
      featured: 'مميز',
      back: 'العودة للرئيسية',
      empty: 'لا توجد مشاريع متاحة حاليًا.',

      // Project Details Modal

      overview: 'نظرة عامة على المشروع',
      features: 'المميزات الأساسية',
      gallery: 'معرض صور المشروع',
      technologies: 'التقنيات المستخدمة',
      contribution: 'مساهمتي في المشروع',

      // Nabaa Contribution

      contributionRole:
        'المطور الرئيسي | تطوير الأنظمة ودمج الذكاء الاصطناعي',

      contributionDescription:
        'توليت المسؤولية الكاملة عن التنفيذ التقني لمنصة نبأ، بدءًا من تصميم بنية النظام وتطوير واجهات التطبيق باستخدام Flutter، مرورًا بإعداد قاعدة البيانات وربط الخدمات باستخدام Supabase، وصولًا إلى بناء نماذج الذكاء الاصطناعي وتطوير الوظائف الذكية ودمجها داخل التطبيق.',

      responsibilities: [
        {
          title: 'تصميم بنية النظام',
          description:
            'تصميم البنية العامة للتطبيق وتنظيم التكامل بين مكوناته التقنية المختلفة.',
        },
        {
          title: 'تطوير التطبيق',
          description:
            'تطوير واجهات التطبيق وتنفيذ وظائفه الأساسية باستخدام Flutter وDart.',
        },
        {
          title: 'تطوير نماذج الذكاء الاصطناعي',
          description:
            'بناء ودمج نماذج الذكاء الاصطناعي وقدرات معالجة اللغة الطبيعية لمعالجة المحتوى الإخباري.',
        },
        {
          title: 'تكامل مكونات النظام',
          description:
            'ربط التطبيق والخدمات الخلفية وقاعدة البيانات ومكونات الذكاء الاصطناعي ضمن نظام متكامل.',
        },
      ],

      // Nabaa Features

      featuresList: [
        {
          title: 'تجميع الأخبار',
          description:
            'جمع المحتوى الإخباري وتنظيمه داخل تطبيق موحد.',
        },
        {
          title: 'تصنيف الأخبار',
          description:
            'استخدام معالجة اللغة الطبيعية لتصنيف المحتوى الإخباري.',
        },
        {
          title: 'التلخيص الذكي',
          description:
            'إنشاء ملخصات مختصرة لتسهيل الاطلاع على المحتوى الإخباري.',
        },
        {
          title: 'تحليل المشاعر',
          description:
            'تحليل المشاعر في النصوص باستخدام تقنيات معالجة اللغة الطبيعية.',
        },
        {
          title: 'تحويل النص إلى صوت',
          description:
            'توفير مخرجات صوتية للمحتوى النصي المدعوم.',
        },
      ],

      // Buttons & Labels

      github: 'عرض المشروع على GitHub',
      demo: 'معاينة المشروع',
      close: 'إغلاق تفاصيل المشروع',
      graduation: 'مشروع تخرج',
      featuredProject: 'مشروع مميز',
      role: 'دوري في المشروع',

      // =====================================
      // MARBERT PROJECT
      // =====================================

      marbert: {
        problemTitle: 'المشكلة والحل',

        problem:
          'أدى النمو المتزايد للمحتوى الإخباري العربي إلى زيادة صعوبة تصنيف الأخبار يدويًا أو باستخدام الكلمات المفتاحية. كما تواجه الطرق التقليدية تحديات في فهم السياق اللغوي والدلالات المعقدة للنصوص العربية.',

        solution:
          'تطوير نظام ذكي لتصنيف الأخبار العربية آليًا من خلال الضبط الدقيق لنموذج MARBERT المدرب مسبقًا، لتصنيف المقالات الإخبارية إلى سبع فئات محددة.',

        datasetTitle: 'البيانات والمعالجة المسبقة',

        datasetDescription:
          'تتكون مجموعة البيانات من 45,500 عينة إخبارية عربية، موزعة بالتساوي على سبع فئات، بواقع 6,500 عينة لكل فئة.',

        preprocessing: [
          'إزالة التشكيل والحركات وعلامات التطويل.',
          'إزالة الأرقام والرموز غير العربية غير المطلوبة.',
          'إزالة أنماط أسماء الصحفيين من بداية النصوص.',
          'تنظيف النصوص وتوحيد المسافات.',
          'تقسيم البيانات إلى 80% تدريب و10% تحقق و10% اختبار باستخدام التقسيم الطبقي.',
        ],

        modelTitle: 'تطوير النموذج',

        modelDescription:
          'تم ضبط نموذج UBC-NLP/MARBERT لتصنيف الأخبار العربية إلى سبع فئات باستخدام Hugging Face Transformers وPyTorch.',

        modelSettings: [
          'النموذج الأساسي: UBC-NLP/MARBERT',
          'عدد الفئات: 7',
          'الحد الأقصى لطول النص: 256',
          'معدل التعلم: 2e-5',
          'حجم الدفعة: 8',
          'عدد حقب التدريب: 3',
          'تلاشي الوزن: 0.01',
        ],

        featuresTitle: 'المميزات الأساسية',

        features: [
          {
            title: 'فهم اللغة العربية',
            description:
              'الاستفادة من التمثيلات السياقية لنموذج MARBERT لمعالجة المحتوى الإخباري العربي.',
          },
          {
            title: 'التصنيف متعدد الفئات',
            description:
              'تصنيف الأخبار إلى الرياضة والتكنولوجيا والثقافة والطب والمالية والسياسة والدين.',
          },
          {
            title: 'المعالجة المسبقة للنصوص',
            description:
              'تطبيق خطوات تنظيف ومعالجة مخصصة للنصوص الإخبارية العربية.',
          },
          {
            title: 'واجهة RESTful API',
            description:
              'توفير خدمة للتنبؤ باستخدام FastAPI مع التحقق من المدخلات باستخدام Pydantic.',
          },
          {
            title: 'نشر النموذج',
            description:
              'استخدام ngrok لإتاحة واجهة API عامة لأغراض الاختبار والتكامل.',
          },
          {
            title: 'قابلية نقل النموذج',
            description:
              'حفظ أوزان النموذج وTokenizer وخرائط الفئات لتسهيل نشره مستقبلًا.',
          },
        ],

        evaluationTitle: 'تقييم النموذج',

        evaluationDescription:
          'تم تقييم النموذج باستخدام مجموعة اختبار مستقلة عن بيانات التدريب، بالاعتماد على Accuracy وPrecision وRecall وMacro F1-score، مع إنشاء تقرير تصنيف لتحليل الأداء عبر الفئات السبع.',
      },

      // =====================================
      // COMMENTS CLASSIFICATION PROJECT
      // =====================================

      comments: {
        problemTitle: 'المشكلة والحل',

        problem:
          'تُعد متابعة مشاعر الجمهور وتحليل أعداد كبيرة من تعليقات YouTube مهمة صعبة عند الاعتماد على المراجعة اليدوية. ويحتاج صناع المحتوى إلى وسائل فعالة لفهم ردود أفعال الجمهور وأنماط التفاعل.',

        solution:
          'تطوير مشروع يجمع بين تحليل البيانات وتعلم الآلة لدراسة تعليقات YouTube، واكتشاف أنماط تفاعل الجمهور، وأتمتة تصنيف المشاعر في التعليقات.',

        datasetTitle: 'البيانات والمعالجة المسبقة',

        datasetDescription:
          'يعتمد المشروع على مجموعة بيانات لتعليقات YouTube تم الحصول عليها من Kaggle، وتحتوي على تفاعلات الجمهور مع مقاطع فيديو وقنوات مختلفة.',

        preprocessing: [
          'معالجة بيانات التعليقات وتنظيفها باستخدام Python وPandas.',
          'تطبيق تقنيات معالجة النصوص العربية باستخدام NLTK.',
          'إزالة كلمات التوقف العربية لتقليل الضجيج النصي.',
          'تجهيز بيانات التعليقات للتحليل وتصنيف المشاعر.',
        ],

        analysisTitle: 'التحليل الاستكشافي للبيانات',

        analysisDescription:
          'إجراء تحليل استكشافي لفهم توزيع مشاعر الجمهور، ومقارنة التفاعل بين القنوات، واكتشاف الأنماط المختلفة في سلوك المستخدمين.',

        analysisFeatures: [
          'تحليل توزيع المشاعر',
          'دراسة أنماط تفاعل الجمهور',
          'المقارنة بين القنوات',
          'التصور البياني للبيانات',
        ],

        classificationTitle: 'تصنيف المشاعر',

        classificationDescription:
          'تطوير نظام يعتمد على تعلم الآلة لتصنيف مشاعر التعليقات تلقائيًا. يتيح تطبيق Comments Analyzer المنشور للمستخدم إدخال نص عربي والحصول على تصنيف للمشاعر إلى إيجابية أو سلبية.',

        featuresTitle: 'المميزات الأساسية',

        features: [
          {
            title: 'تحليل المشاعر العربية',
            description:
              'تحليل التعليقات العربية لتحديد المشاعر الإيجابية والسلبية.',
          },
          {
            title: 'تحليل سلوك الجمهور',
            description:
              'دراسة أنماط التفاعل وردود أفعال الجمهور على محتوى YouTube.',
          },
          {
            title: 'التصور البياني للبيانات',
            description:
              'استخدام Matplotlib وSeaborn لعرض توزيع المشاعر والمقارنة بين القنوات.',
          },
          {
            title: 'المعالجة المسبقة للنصوص',
            description:
              'معالجة التعليقات العربية باستخدام تقنيات NLP، بما فيها إزالة كلمات التوقف.',
          },
          {
            title: 'التجربة التفاعلية',
            description:
              'توفير واجهة على Hugging Face Spaces لتجربة تصنيف مشاعر النصوص.',
          },
        ],
      },
    },

    // =========================
    // Education Page
    // =========================

    educationPage: {
      title: 'التعليم والشهادات',

      subtitle:
        'خلفيتي الأكاديمية، إنجازاتي، وشهاداتي التعليمية والمهنية.',

      degree: 'بكالوريوس تقنية معلومات',
      university: 'جامعة العلوم والتكنولوجيا، اليمن',
      year: '2026',

      description:
        'تخرجت من جامعة العلوم والتكنولوجيا في اليمن عام 2026 بدرجة بكالوريوس في تقنية معلومات بمعدل تراكمي 87.92%.',

      highlights: {
        gradeTitle: 'الأداء الأكاديمي',
        gradeValue: '87.92%',
        gradeSub: 'المعدل التراكمي للبكالوريوس',

        rankTitle: 'الترتيب الأكاديمي',
        rankValue: 'المركز العاشر',
        rankSub: 'تخصص تقنية المعلومات',

        projectTitle: 'مشروع التخرج',
        projectValue: '99/100',
        projectSub:
          'منصة نبأ | منصة أخبار مدعومة بالذكاء الاصطناعي',
      },

      certsSection: {
        title: 'الشهادات والوثائق',

        subtitle:
          'مجموعة من وثائقي الأكاديمية، وشهاداتي المهنية والتدريبية.',

        viewAllBtn: 'عرض جميع الشهادات',
      },

      categories: {
        academic: 'الوثائق الأكاديمية',
        academicDesc:
          'شهادة البكالوريوس والسجل الأكاديمي الرسمي.',

        professional: 'الشهادات المهنية والتدريبية',
        professionalDesc:
          'مهارات التواصل، التفكير النقدي، القيادة، ورخصة القيادة الدولية للحاسوب (ICDL).',

        additional: 'شهادات إضافية',
        additionalDesc:
          'شهادات من دورات مكتملة، برامج تدريبية، وأنشطة التطوير المهني.',
      },

      closing: {
        title: 'التعلم المستمر',

        text:
          'أواصل تطوير معرفتي ومهاراتي من خلال التعلم الذاتي، والمشاريع العملية، وفرص التطوير المهني.',
      },
    },

    // =========================
    // Certificates Page
    // =========================

    certificatesPage: {
      title: 'شهاداتي',
      subtitle: 'تصفح شهاداتي الأكاديمية والمهنية.',

      filters: {
        all: 'جميع الوثائق',
        academic: 'أكاديمية',
        professional: 'مهنية',
        training: 'تدريبية',
      },

      viewBtn: 'عرض',
      downloadBtn: 'تحميل',
      emptyState: 'لا توجد شهادات في هذه الفئة.',
    },

    // =========================
    // Skills Page
    // =========================

    skillsPage: {
      title: 'مهاراتي',

      subtitle:
        'نظرة شاملة على خبراتي التقنية والأدوات التي أستخدمها لبناء حلول برمجية ذكية.',

      skillCount: 'مهارة',

      categories: {
        software: 'البرمجة',
        mobile: 'تطوير الجوال',
        ai: 'الذكاء الاصطناعي وتعلم الآلة',
        data: 'البيانات والتحليلات',
        databases: 'قواعد البيانات والسحابة',
        tools: 'الأدوات والتقنيات',
      },

      skills: {
        software: [
          'Python',
          'C++',
          'C#',
          'Java',
          'PHP',
          'JavaScript',
          'SQL',
          'HTML',
          'CSS',
          'Flask',
          'jQuery',
        ],

        mobile: [
          'Flutter',
          'Dart',
          'GetX',
          'Provider',
          'MVVM',
          'MVC',
          'REST APIs',
          'Cross-Platform',
        ],

        ai: [
          'Machine Learning',
          'Deep Learning',
          'NLP',
          'RAG',
          'MARBERT',
          'TensorFlow',
          'Scikit-learn',
          'Hugging Face',
        ],

        data: [
          'Power BI',
          'Data Analysis',
          'Pandas',
          'Data Visualization',
        ],

        databases: [
          'Supabase',
          'PostgreSQL',
          'SQL Server',
          'SQLite',
        ],

        tools: [
          'Git',
          'GitHub',
          'VS Code',
          'Jupyter',
          'CCNA',
        ],
      },
    },
  },
}