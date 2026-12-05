export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  status: string;
  summary: string;
  tools: string[];
  responsibilities: string[];
  achievements: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  cgpa: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
  category: 'Certification' | 'Award' | 'Coding';
  period?: string;
}

/**
 * Verified Experience (per user instruction: Technex Cloud Network AI Engineer Intern only).
 * Missing bullets/tools from the resume template are left configurable here without fabricating details.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'technex-ai-intern',
    role: 'AI Engineer Intern',
    organization: 'Technex Cloud Network Pvt Ltd',
    duration: 'Sep 2026 – Present',
    status: 'Current Role',
    summary:
      'Working as an AI Engineer Intern focusing on applied artificial intelligence and machine learning engineering.',
    tools: [],
    responsibilities: [],
    achievements: [],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'B.Tech (Hons.) Computer Science & Engineering',
    institution: 'Satya Sai Engineering College',
    location: 'Balasore, Odisha',
    graduationYear: 'Graduated: 2026',
    cgpa: '8.01 / 10',
  },
];

export const certificationsAndAwards: CertificationItem[] = [
  {
    title: 'Oracle Cloud Infrastructure Generative AI Professional',
    issuer: 'Oracle',
    focus: 'Large Language Models, OCI GenAI Architecture & Applied Generative AI',
    category: 'Certification',
  },
  {
    title: 'IBM Python for Data Science',
    issuer: 'IBM',
    focus: 'Python Data Analysis, NumPy, Pandas & Data Science Foundations',
    category: 'Certification',
  },
  {
    title: 'McKinsey.org Forward Program',
    issuer: 'McKinsey.org',
    focus: 'Structured Problem Solving, Analytical Thinking & Professional Leadership',
    category: 'Certification',
  },
  {
    title: 'GeeksforGeeks – Institute Rank 1 (Top Performer)',
    issuer: 'GeeksforGeeks Campus Ambassador',
    focus: 'Ranked #1 across the institute while serving as Campus Ambassador',
    category: 'Award',
    period: 'June 2024 – June 2025',
  },
  {
    title: 'LeetCode: 250+ Problems Solved',
    issuer: 'LeetCode',
    focus: 'Consistent algorithmic problem solving in Data Structures & Algorithms',
    category: 'Coding',
  },
];
