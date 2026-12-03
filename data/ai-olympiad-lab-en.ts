export type ProgramLevel = "1" | "2" | "3";

export type ProgramDefinition = {
  level: ProgramLevel;
  step: string;
  title: string;
  shortTitle: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  durationWeeks: number;
  liveHours: number;
  tuitionEur: number;
  prerequisites: string;
  learningOutcomes: string[];
  curriculum: { week: number; title: string; details?: string[] }[];
  enrollmentStatus: "waitlist";
  /** PDF in public/slides/ (commit for deploy) — served at /slides/... */
  publicPdf?: { label: string; href: string };
};

export const internationalApplicationFormUrl = "https://forms.gle/EymvhRr9b8hfsg5B7";

/** Section anchor ids — keep in sync with `app/en/ai-olympiad-lab/page.tsx` */
export const sectionIds = {
  philosophy: "philosophy",
  credibility: "credibility",
  experience: "experience",
  programs: "programs",
  learningExperience: "learning-experience",
  scholarships: "scholarships",
  faq: "faq"
} as const;

export const programsSectionTitle = "The learning pathway";

export const programsFreeLessonNote =
  "The first live lesson of each program level is free. Scheduling and details are shared after you join the waitlist.";

export const liveInstructionHoursPerWeek = 2.5;

export function formatLiveInstruction(durationWeeks: number, liveHours: number): string {
  return `${durationWeeks} weeks × ${liveInstructionHoursPerWeek}h/week → ${liveHours} hours total`;
}

export function formatTuitionEur(amount: number): string {
  return `€${amount.toLocaleString("en-IE")}`;
}

export const hero = {
  title: "Learn to build AI. Not just use it.",
  subtitle: "From your first line of Python to competitive artificial intelligence."
};

export const heroFacts: {
  label: string;
  tone: "sky" | "emerald" | "amber" | "rose" | "teal" | "violet";
  href?: string;
}[] = [
  { label: "100% live online", tone: "sky" },
  { label: "First lesson free (each program)", tone: "amber" },
  { label: "Max. 8 students per cohort", tone: "emerald" },
  { label: "Ages 14–18", tone: "amber" },
  { label: "Taught in English", tone: "teal" },
  { label: "Individual feedback", tone: "violet" },
  { label: "Scholarships available", tone: "rose", href: `#${sectionIds.scholarships}` }
];

export const credibility = {
  headline: "Academic credibility",
  intro:
    "AI Olympiad Lab International is led by an engineer-researcher with documented experience preparing students for national and international AI Olympiads.",
  profileLink: { href: "/", label: "View CV and full profile →" },
  points: [
    "Machine Learning Engineer (industry)",
    "PhD researcher in Artificial Intelligence at Babeș-Bolyai University",
    "Experience coaching high school students for national and international AI Olympiad competitions",
    "Established in-person machine learning education program in Cluj-Napoca, Romania"
  ]
};

export const programs: ProgramDefinition[] = [
  {
    level: "1",
    step: "01",
    title: "Level 1 — Python & AI Foundations",
    shortTitle: "Foundations",
    difficulty: "Beginner",
    description:
      "Python Crash Course + Basic ML: From Python to your first ML training pipeline.",
    durationWeeks: 8,
    liveHours: 20,
    tuitionEur: 700,
    prerequisites: "Basic high school mathematics. No previous programming experience required.",
    learningOutcomes: [
      "Manipulate and process data in Python",
      "Understand basic mathematical representations of ML problems",
      "Independently train and evaluate a first machine learning model"
    ],
    enrollmentStatus: "waitlist",
    curriculum: [
      { week: 1, title: "Introduction to Artificial Intelligence and Machine Learning" },
      { week: 2, title: "Python I — Variables, Data Types and Operators" },
      { week: 3, title: "Python II — Conditionals, Loops and Functions" },
      { week: 4, title: "Python III — Strings and Data Structures" },
      { week: 5, title: "Python IV — File Handling and Data Processing" },
      { week: 6, title: "Data Processing — Read a tabular dataset and visualize it" },
      { week: 7, title: "Your First ML Model — K-Nearest Neighbors" },
      { week: 8, title: "Model Evaluation and Final Project" }
    ],
    publicPdf: {
      label: "Introduction — sample slides (PDF)",
      href: "/slides/intro-slides.pdf"
    }
  },
  {
    level: "2",
    step: "02",
    title: "Level 2 — Applied Machine Learning",
    shortTitle: "Applied Machine Learning",
    difficulty: "Intermediate",
    description:
      "Classical ML from mathematical foundations through implementation, evaluation, and applied projects.",
    durationWeeks: 10,
    liveHours: 25,
    tuitionEur: 950,
    prerequisites:
      "Python fundamentals, basic mathematics, and introductory ML concepts — or completion of Level 1.",
    learningOutcomes: [
      "Understand the mathematics behind classical ML algorithms: classification + regression",
      "Implement core concepts from scratch or using scikit-learn",
      "Evaluate models correctly and solve practical ML problems"
    ],
    enrollmentStatus: "waitlist",
    curriculum: [
      { week: 1, title: "ML Workflow — Preprocessing, Splits and Metrics" },
      {
        week: 2,
        title: "Decision Trees",
        details: [
          "Overfitting and underfitting",
          "Cross-validation",
          "Regularization",
          "Data leakage",
          "Experimental methodology",
          "Error analysis"
        ]
      },
      {
        week: 3,
        title: "Random Forests and Feature Engineering",
        details: ["Hyperparameter tuning with Optuna"]
      },
      { week: 4, title: "Gradient Boosting — XGBoost, LightGBM and CatBoost" },
      { week: 5, title: "Linear Regression and Loss Functions" },
      { week: 6, title: "Gradient Descent — Mathematical Foundations" },
      { week: 7, title: "Optimization — Implementation from Scratch" },
      { week: 8, title: "Logistic Regression" },
      { week: 9, title: "Clustering and Dimensionality Reduction — PCA, UMAP and t-SNE" },
      { week: 10, title: "Applied Machine Learning Challenge and Final Assessment" }
    ]
  },
  {
    level: "3",
    step: "03",
    title: "Level 3 — Deep Learning & AI Olympiad Training",
    shortTitle: "Deep Learning & AI Olympiads",
    difficulty: "Advanced",
    description:
      "Neural networks, deep learning, computer vision, NLP, transformers, and competition-level AI problem solving.",
    durationWeeks: 12,
    liveHours: 30,
    tuitionEur: 1300,
    prerequisites:
      "Intermediate Python, classical ML, gradient descent, and basic linear algebra — or completion of Level 2.",
    learningOutcomes: [
      "Understand and implement neural networks and backpropagation",
      "Train deep learning models for vision and NLP tasks",
      "Approach competitive AI-style problems with structured methodology"
    ],
    enrollmentStatus: "waitlist",
    curriculum: [
      { week: 1, title: "Neural Networks — Perceptrons and MLPs" },
      { week: 2, title: "Calculus for Deep Learning — Derivatives and the Chain Rule" },
      { week: 3, title: "Backpropagation from Scratch" },
      { week: 4, title: "PyTorch — Tensors, Autograd and Training Loops" },
      { week: 5, title: "Training Neural Networks — Optimization and Regularization" },
      { week: 6, title: "Computer Vision — Convolutional Neural Networks" },
      { week: 7, title: "Advanced Computer Vision and Transfer Learning" },
      { week: 8, title: "Natural Language Processing — Text Representation and TF-IDF" },
      { week: 9, title: "Word Embeddings and Probabilistic Models" },
      { week: 10, title: "Attention and Transformers" },
      { week: 11, title: "Competition-Level AI Problems" },
      { week: 12, title: "Mock AI Olympiad and Final Evaluation" }
    ]
  }
];

export type TeachingPillarIcon = "math" | "code" | "practical" | "competition";

export const teachingPhilosophy = {
  headline: "Understand the mathematics. Implement the algorithms. Build real AI.",
  introTitle: "What is AI Olympiad Lab?",
  intro:
    "AI Olympiad Lab International is a rigorous, live online Machine Learning and Artificial Intelligence program for ambitious high school students worldwide. Develop a deep understanding of mathematical foundations, implement real machine learning algorithms, and solve competition-level AI problems in small, highly interactive classes.",
  pillars: [
    {
      icon: "math" as TeachingPillarIcon,
      title: "Mathematical intuition",
      body: "Understand why algorithms work before relying on libraries or black-box tools."
    },
    {
      icon: "code" as TeachingPillarIcon,
      title: "Implementation from scratch",
      body: "Build fundamental algorithms yourself — not only call high-level APIs."
    },
    {
      icon: "practical" as TeachingPillarIcon,
      title: "Practical machine learning",
      body: "Work with real datasets, established frameworks, and meaningful experiments."
    },
    {
      icon: "competition" as TeachingPillarIcon,
      title: "Competitive problem solving",
      body: "Develop analytical thinking through challenging AI problems throughout the program."
    }
  ]
};

export const learningExperience = {
  headline: "The learning experience",
  intro:
    "Live instruction in a small cohort creates accountability, dialogue, and feedback that self-paced tutorials rarely match.",
  items: [
    "Weekly interactive live classes (2.5 hours)",
    "Small-group instruction (maximum 8 students)",
    "Individual homework feedback and code reviews",
    "Python and Jupyter notebooks",
    "Mathematical explanations tied to implementation",
    "Practical assignments and progress assessments",
    "Final projects or competition-style assessments"
  ]
};

export const studentAchievements = {
  headline: "Experience and results",
  intro:
    "Students coached for the AI Olympiad through Cluj's Center of Excellence reached national stages in 2025 and 2026 and international stages in 2026, earning multiple medals.",
  abbreviationsHeading: "Competition abbreviations",
  abbreviations: [
    {
      code: "ONIA",
      name: "Romanian National Olympiad in Artificial Intelligence",
      href: "https://olimpiada-ai.ro/ro"
    },
    {
      code: "IOAI",
      name: "International Olympiad in Artificial Intelligence",
      href: "https://ioai-official.org/"
    },
    {
      code: "ROAI",
      name: "Romanian Open Olympiad in Artificial Intelligence",
      href: "https://olimpiada.nitro-ai.org/ro/"
    },
    {
      code: "CEOAI",
      name: "Central European Olympiad in Artificial Intelligence",
      href: "https://ceoai-official.org/"
    }
  ]
};

export const socialScholarship = {
  title: "Social Scholarship",
  purpose:
    "This scholarship helps a high school student in a vulnerable socio-economic situation access the program.",
  coverage: "The scholarship covers the full cost of participation in the program.",
  principle:
    "The final score is calculated 75% from the socio-economic situation and 25% from prior academic performance.",
  socioEconomicHeading: "Socio-economic situation (75%) may consider:",
  criteria: [
    "average net monthly household income per family member",
    "death of one or both parents",
    "single-parent family with financial hardship",
    "foster care / placement",
    "number of dependents in the household"
  ],
  academicHeading: "Academic performance (25%) may consider:",
  academicCriteria: ["strong previous school results", "participation in olympiads and academic competitions"],
  award:
    "The scholarship is awarded to the applicant with the highest score according to a rubric shared with candidates. If scores are tied, priority goes to the applicant with the lowest average net monthly income per family member.",
  confidentiality:
    "Information and documents about family and financial circumstances are confidential and used only to assess scholarship eligibility."
};

export const meritScholarship = {
  title: "Merit Scholarship",
  coverage: "Awarded after each live lesson to the student with the best in-class performance that session.",
  principle:
    "This scholarship rewards mastery and effort demonstrated during the lesson — not prior competition results or your starting level.",
  howItWorks:
    "At the end of each lesson, an in-class Kahoot quiz and a short coding test are scored together. The student with the best combined result receives the merit scholarship for that lesson.",
  award:
    "The scholarship is applied as a credit toward program tuition. The credit amount depends on how many students are enrolled in the cohort and is set when enrollment closes."
};

export const faq: { question: string; answer: string }[] = [
  {
    question: "What happens after I join the waitlist?",
    answer:
      "After you submit the waitlist form, you will receive an email with the details and next steps."
  },
  {
    question: "Is the first lesson free?",
    answer:
      "Yes. The first live lesson of each program — Level 1, Level 2, and Level 3 — is free. How to attend is explained in the email after waitlist registration."
  },
  {
    question: "Who can join, and can I start at Level 2 or 3?",
    answer:
      "The program is for ambitious high school students aged 14–18 worldwide. Level 1 assumes no prior programming. Higher levels require stronger Python, mathematics, and ML background. The appropriate level is confirmed with you after waitlist registration."
  },
  {
    question: "What about my time zone?",
    answer:
      "Classes are live online in English. When a cohort is formed, the weekly session time is chosen so that students across different regions — including the Americas, Europe, and beyond — can attend. Exact days and times are confirmed by email together with cohort details."
  },
  {
    question: "What do families need for applicants under 18?",
    answer:
      "Enrollment and payment must be completed by a parent or legal guardian. Live sessions need a stable internet connection, a computer, and a quiet space for about 2.5 hours per week."
  },
  {
    question: "Is AI Olympiad Lab International an official IOAI program?",
    answer:
      "No. This is an independent educational initiative. It is not affiliated with official International Olympiad in AI (IOAI) selection processes or national olympiad committees, and participation does not guarantee qualification or medals."
  }
];

export const finalCta = {
  headline: "Start your journey into AI.",
  body: "Join the international waitlist for rigorous live Machine Learning and AI education.",
  notes: [
    "Waitlist applications close on 31 December 2026.",
    "If demand exceeds available seats, a selection assessment will be organized to confirm placements."
  ]
};