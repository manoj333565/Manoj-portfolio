export interface SocialLink {
  label: string;
  url: string;
  configured: boolean;
  placeholderNote?: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  primaryRole: string;
  secondaryRoles: string[];
  rotatingTitles: string[];
  headline: string;
  heroSummary: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  location: string;
  email: string;
  phone: string;
  resumeUrl: string;
  resumeDownloadName: string;
  social: {
    github: SocialLink;
    linkedin: SocialLink;
  };
  contactForm: {
    /**
     * Real submission endpoint. Defaults to FormSubmit AJAX endpoint for Manoj's verified email.
     * You can also override via VITE_CONTACT_ENDPOINT in .env (e.g., Formspree or Web3Forms).
     */
    endpoint: string;
    providerName: string;
  };
}

export const profile: ProfileData = {
  name: 'Manoj Kumar Mandal',
  initials: 'MKM',
  primaryRole: 'Data Analyst',
  secondaryRoles: ['Python Developer', 'AI/ML Engineer', 'Generative AI Developer'],
  rotatingTitles: ['Data Analyst', 'Python Developer', 'AI/ML Enthusiast'],
  headline: 'Transforming raw data into actionable insights & explainable AI systems.',
  heroSummary:
    'B.Tech (Hons.) Computer Science graduate and AI Engineer Intern with hands-on experience in Python, SQL, Power BI, Machine Learning, and Explainable AI (SHAP) — including a 96%-accuracy predictive modeling pipeline.',
  aboutParagraphs: [
    'I am a Data Analyst and AI/ML Engineer with a B.Tech (Hons.) in Computer Science & Engineering (8.01 CGPA) and practical experience across data analytics, Python engineering, and end-to-end machine learning pipelines.',
    'From cleaning and querying 3,900+ customer records with PostgreSQL and Power BI to building a 96%-accuracy Random Forest prediction platform enhanced with SHAP explainability, I focus on turning complex datasets into clear, decision-ready products.',
    'Currently contributing as an AI Engineer Intern at Technex Cloud Network Pvt Ltd and certified as an Oracle Cloud Infrastructure Generative AI Professional, I am focused on analytical rigor, scalable Python systems, and practical AI solutions.'
  ],
  aboutHighlights: [
    {
      label: 'Predictive ML',
      value: '96% Accuracy',
      detail: 'Random Forest + SHAP explainable pipeline in EduNexora AI',
    },
    {
      label: 'Data Analytics',
      value: '3,900+ Records',
      detail: 'Customer behavior EDA, PostgreSQL queries & Power BI KPIs',
    },
    {
      label: 'Problem Solving',
      value: '250+ Solved',
      detail: 'LeetCode algorithmic practice & GfG Institute Rank 1',
    },
    {
      label: 'Education',
      value: '8.01 / 10 CGPA',
      detail: 'B.Tech (Hons.) CSE, Satya Sai Engineering College (2026)',
    },
  ],
  location: 'Balasore, Odisha, India',
  email: 'manojkumarmandal1111@gmail.com',
  phone: '+91 8404970494',
  resumeUrl: '/Manoj_Kumar_Mandal_Resume.pdf',
  resumeDownloadName: 'Manoj_Kumar_Mandal_Resume.pdf',
  social: {
    // Update these URLs with your exact profile handles when ready.
    github: {
      label: 'GitHub',
      url: '',
      configured: false,
      placeholderNote: 'Set your GitHub profile URL in src/data/profile.ts',
    },
    linkedin: {
      label: 'LinkedIn',
      url: '',
      configured: false,
      placeholderNote: 'Update linkedin.com/in/your-id in src/data/profile.ts',
    },
  },
  contactForm: {
    endpoint:
      import.meta.env.VITE_CONTACT_ENDPOINT ||
      'https://formsubmit.co/ajax/manojkumarmandal1111@gmail.com',
    providerName: import.meta.env.VITE_CONTACT_ENDPOINT ? 'Configured Form Endpoint' : 'FormSubmit',
  },
};
