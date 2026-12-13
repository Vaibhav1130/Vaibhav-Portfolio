export type ArtKey = 'sales' | 'planner' | 'elearning' | 'voting' | 'redesign' | 'loan'

export interface Project {
  slug: string
  title: string
  subtitle?: string
  category: string
  status?: string
  description: string
  highlights: string[]
  /** Technologies or tools used. Only what you listed — nothing invented. */
  tech: string[]
  techLabel: 'Technologies' | 'Tools'
  art: ArtKey
  featured?: boolean
  /** Add real links here when you have them — buttons appear automatically. */
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'salescope',
    title: 'SaleScope',
    subtitle: 'Sales Analysis & Forecasting',
    category: 'Data Analytics',
    description:
      'Developed a sales analysis and forecasting application to examine business sales and profit trends. Used Python and MySQL for data handling and Linear Regression for forecasting to support data-driven business insights.',
    highlights: [
      'Examines business sales and profit trends',
      'Linear Regression used for sales forecasting',
      'Python and MySQL for data handling',
      'Built as a Flask application',
    ],
    tech: ['Python', 'Flask', 'MySQL', 'Linear Regression'],
    techLabel: 'Technologies',
    art: 'sales',
    featured: true,
  },
  {
    slug: 'engaging-e-learning',
    title: 'Engaging E-Learning',
    subtitle: 'Elevating the Future of Education',
    category: 'Final-Year Project',
    status: 'Ongoing Final-Year Project',
    description:
      'Developing an engaging e-learning platform focused on improving digital learning experiences through interactive educational content and user-friendly learning experiences.',
    highlights: [
      'Focused on improving digital learning experiences',
      'Interactive educational content',
      'User-friendly learning experience',
    ],
    tech: [],
    techLabel: 'Technologies',
    art: 'elearning',
    featured: true,
  },
  {
    slug: 'study-planner-ai-agent',
    title: 'Study Planner AI Agent',
    category: 'Artificial Intelligence',
    description:
      'Developed an AI-powered study planner that helps students organize academic tasks and generate structured, personalized study plans using AI.',
    highlights: [
      'Helps students organize academic tasks',
      'Generates structured, personalized study plans',
      'Built during the Kaggle 5-Day AI Agents event',
    ],
    tech: ['Python', 'Google GenAI', 'Pydantic'],
    techLabel: 'Technologies',
    art: 'planner',
  },
  {
    slug: 'online-voting-system',
    title: 'Online Voting System',
    category: 'Web Application',
    description:
      'Developed a web-based voting system with user registration, authentication, candidate management, voting workflows, and administrative controls.',
    highlights: [
      'User registration and authentication',
      'Candidate management',
      'Voting workflows',
      'Administrative controls',
    ],
    tech: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    techLabel: 'Technologies',
    art: 'voting',
  },
  {
    slug: 'e-learning-redesign',
    title: 'E-Learning Platform Redesign',
    category: 'UI/UX Design',
    description:
      'Designed an improved e-learning experience with a focus on user flows, onboarding, progress tracking, and clear content presentation.',
    highlights: ['User flows', 'Onboarding', 'Progress tracking', 'Clear content presentation'],
    tech: ['Figma', 'UI/UX Design'],
    techLabel: 'Tools',
    art: 'redesign',
  },
  {
    slug: 'loan-eligibility-check',
    title: 'Loan Eligibility Check System',
    category: 'Web Application',
    description:
      'Developed a loan eligibility checking application that evaluates applicant information and financial details to provide an eligibility assessment.',
    highlights: [
      'Evaluates applicant information',
      'Considers financial details',
      'Provides an eligibility assessment',
    ],
    tech: ['Python', 'Web Technologies'],
    techLabel: 'Technologies',
    art: 'loan',
  },

]
