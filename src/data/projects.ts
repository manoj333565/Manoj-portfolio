export type ProjectCategory =
  | 'All'
  | 'Data Analytics'
  | 'Machine Learning'
  | 'Artificial Intelligence'
  | 'Python Development';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  description: string;
  problemSolved: string;
  technologies: string[];
  features: string[];
  results: string[];
  metricBadge: string;
  visualTheme: 'ml-shap' | 'analytics-bi' | 'cv-attendance';
  /** Optional real screenshot path (e.g. '/projects/edunexora.png') */
  screenshot?: string;
  /** Configure when public repository is ready */
  githubUrl?: string;
  /** Configure when live deployment is available */
  liveUrl?: string;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Data Analytics',
  'Machine Learning',
  'Artificial Intelligence',
  'Python Development',
];

export const projects: ProjectItem[] = [
  {
    id: 'edunexora-ai',
    title: 'EduNexora AI – Student Performance Prediction System',
    subtitle: 'Explainable ML & Role-Based Streamlit Platform',
    categories: ['Machine Learning', 'Artificial Intelligence', 'Python Development', 'Data Analytics'],
    description:
      'An end-to-end machine learning web application that predicts student academic performance using Random Forest classification paired with SHAP explainable AI.',
    problemSolved:
      'Academic teams often struggle to identify at-risk students early and rarely trust black-box predictions without clear factor-level explanations.',
    technologies: ['Python', 'Scikit-learn', 'SHAP', 'SQLite', 'Streamlit'],
    features: [
      'Role-based Streamlit dashboard supporting batch prediction workflows and persistent prediction history in SQLite.',
      'SHAP explainable AI integration surfacing feature importance and probability-based predictions for every student record.',
      'Structured ML inference pipeline engineered for reliable, repeatable predictions.',
    ],
    results: [
      'Achieved 96% prediction accuracy using a trained Random Forest model.',
      'Delivered transparent, factor-level interpretability alongside probability scores.',
    ],
    metricBadge: '96% Accuracy • SHAP XAI',
    visualTheme: 'ml-shap',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'customer-purchase-analysis',
    title: 'Customer Purchase & Shopping Behavior Analysis',
    subtitle: 'End-to-End SQL, Python EDA & Power BI Dashboard',
    categories: ['Data Analytics', 'Python Development'],
    description:
      'A full-cycle retail analytics project combining Python data preprocessing, PostgreSQL querying, and an interactive Power BI dashboard to uncover purchasing patterns.',
    problemSolved:
      'Raw multi-channel retail transaction logs obscure key trends in customer buying behavior, product category demand, and sales channel effectiveness.',
    technologies: ['Python', 'SQL (PostgreSQL)', 'Power BI', 'EDA'],
    features: [
      'Cleaned and preprocessed raw customer transaction data in Python for reliable EDA and relational SQL analysis.',
      'Queried customer segments, sales channels, and product categories using PostgreSQL.',
      'Designed an interactive Power BI dashboard highlighting executive KPIs and behavioral trends.',
    ],
    results: [
      'Analyzed 3,900 customer purchase records across sales channels and product categories.',
      'Consolidated findings into an interactive KPI dashboard for clear stakeholder exploration.',
    ],
    metricBadge: '3,900 Records • Power BI',
    visualTheme: 'analytics-bi',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'ai-attendance-system',
    title: 'AI-Powered Attendance Management System',
    subtitle: 'Real-Time Computer Vision & Automated Database Logging',
    categories: ['Artificial Intelligence', 'Machine Learning', 'Python Development'],
    description:
      'A real-time facial recognition attendance platform built with OpenCV and LBPH to automate student check-ins, dataset training, and attendance reporting.',
    problemSolved:
      'Manual roll-call attendance is time-consuming, error-prone, and difficult to audit cleanly across student cohorts.',
    technologies: ['Python', 'OpenCV', 'LBPH', 'MySQL'],
    features: [
      'Real-time face detection and recognition pipeline powered by OpenCV and Local Binary Patterns Histograms (LBPH).',
      'End-to-end platform featuring student management, on-demand dataset training, and automated attendance reports.',
      'Secure MySQL database integration for reliable student profiles and timestamped attendance logs.',
    ],
    results: [
      'Automated attendance capture end-to-end from camera feed to structured MySQL reporting.',
    ],
    metricBadge: 'Real-Time CV • OpenCV + MySQL',
    visualTheme: 'cv-attendance',
    githubUrl: '',
    liveUrl: '',
  },
];
