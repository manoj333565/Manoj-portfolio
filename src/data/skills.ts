export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Data Analytics'
  | 'Machine Learning'
  | 'Generative AI'
  | 'Databases'
  | 'Frameworks & Tools';

export type SkillProficiency = 'proficient' | 'learning';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  proficiency: SkillProficiency;
  evidence: string;
}

export const skillCategories: SkillCategory[] = [
  'All',
  'Programming',
  'Data Analytics',
  'Machine Learning',
  'Generative AI',
  'Databases',
  'Frameworks & Tools',
];

/**
 * Only skills directly supported by Manoj's verified resume are displayed.
 * 'proficient' = applied directly in documented projects / primary toolkit.
 * 'learning'   = verified via resume skills/certifications & actively deepening.
 */
export const skills: SkillItem[] = [
  // Programming
  {
    name: 'Python',
    category: 'Programming',
    proficiency: 'proficient',
    evidence: 'Core language across all ML, CV & analytics projects',
  },
  {
    name: 'SQL',
    category: 'Programming',
    proficiency: 'proficient',
    evidence: 'Customer shopping behavior querying & database schemas',
  },
  {
    name: 'OOP',
    category: 'Programming',
    proficiency: 'proficient',
    evidence: 'Structured Python modules & end-to-end applications',
  },

  // Data Analytics
  {
    name: 'Power BI',
    category: 'Data Analytics',
    proficiency: 'proficient',
    evidence: 'Interactive KPI & trend dashboards for 3,900+ records',
  },
  {
    name: 'MS Excel',
    category: 'Data Analytics',
    proficiency: 'proficient',
    evidence: 'Spreadsheet analysis & structured reporting',
  },
  {
    name: 'Pandas',
    category: 'Data Analytics',
    proficiency: 'proficient',
    evidence: 'Data cleaning, preprocessing & EDA workflows',
  },
  {
    name: 'NumPy',
    category: 'Data Analytics',
    proficiency: 'proficient',
    evidence: 'Numerical computation & array transformations',
  },
  {
    name: 'EDA & Data Cleaning',
    category: 'Data Analytics',
    proficiency: 'proficient',
    evidence: 'Exploratory analysis & preprocessing for SQL/BI pipelines',
  },
  {
    name: 'Data Visualization (Matplotlib & Seaborn)',
    category: 'Data Analytics',
    proficiency: 'proficient',
    evidence: 'Statistical charts & analytical storytelling',
  },
  {
    name: 'Statistics & Linear Algebra',
    category: 'Data Analytics',
    proficiency: 'learning',
    evidence: 'Mathematical foundations for ML & hypothesis analysis',
  },

  // Machine Learning
  {
    name: 'Scikit-learn',
    category: 'Machine Learning',
    proficiency: 'proficient',
    evidence: 'Supervised & unsupervised ML pipelines',
  },
  {
    name: 'Random Forest',
    category: 'Machine Learning',
    proficiency: 'proficient',
    evidence: '96% accuracy model in EduNexora AI',
  },
  {
    name: 'SHAP (Explainable AI)',
    category: 'Machine Learning',
    proficiency: 'proficient',
    evidence: 'Feature importance & probability explanations',
  },
  {
    name: 'Feature Engineering & F1-score',
    category: 'Machine Learning',
    proficiency: 'proficient',
    evidence: 'Model tuning & classification evaluation',
  },
  {
    name: 'OpenCV & LBPH',
    category: 'Machine Learning',
    proficiency: 'proficient',
    evidence: 'Real-time facial recognition attendance platform',
  },
  {
    name: 'Deep Learning (ANN, CNN, RNN, LSTM)',
    category: 'Machine Learning',
    proficiency: 'learning',
    evidence: 'Neural architectures listed in technical toolkit',
  },
  {
    name: 'NLP',
    category: 'Machine Learning',
    proficiency: 'learning',
    evidence: 'Natural language processing fundamentals',
  },

  // Generative AI (verified via OCI Generative AI Professional certification)
  {
    name: 'Generative AI (OCI Certified)',
    category: 'Generative AI',
    proficiency: 'learning',
    evidence: 'Oracle Cloud Infrastructure Generative AI Professional',
  },
  {
    name: 'Oracle Cloud Infrastructure (OCI)',
    category: 'Generative AI',
    proficiency: 'learning',
    evidence: 'Cloud AI workflows & OCI GenAI certification',
  },

  // Databases
  {
    name: 'PostgreSQL',
    category: 'Databases',
    proficiency: 'proficient',
    evidence: 'Customer purchase & channel SQL analytics',
  },
  {
    name: 'MySQL',
    category: 'Databases',
    proficiency: 'proficient',
    evidence: 'Attendance records & student database integration',
  },
  {
    name: 'SQLite',
    category: 'Databases',
    proficiency: 'proficient',
    evidence: 'Embedded prediction history storage in EduNexora AI',
  },

  // Frameworks & Tools
  {
    name: 'Streamlit',
    category: 'Frameworks & Tools',
    proficiency: 'proficient',
    evidence: 'Role-based interactive ML dashboard with batch prediction',
  },
  {
    name: 'Git & GitHub',
    category: 'Frameworks & Tools',
    proficiency: 'proficient',
    evidence: 'Version control & collaborative engineering',
  },
  {
    name: 'Jupyter Notebook',
    category: 'Frameworks & Tools',
    proficiency: 'proficient',
    evidence: 'Interactive EDA, modeling & experimentation',
  },
  {
    name: 'MLOps',
    category: 'Frameworks & Tools',
    proficiency: 'learning',
    evidence: 'Model lifecycle & deployment practices',
  },
];
