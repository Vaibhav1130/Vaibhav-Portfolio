export interface Achievement {
  title: string
  highlight?: string
  description: string
  icon: 'trophy' | 'bot' | 'code'
  top?: boolean
}

export const achievements: Achievement[] = [
  {
    title: 'Pragati Hackathon 2025, Mumbai',
    highlight: '3rd Prize',
    description: 'Recognized for developing an innovative technology-based solution.',
    icon: 'trophy',
    top: true,
  },
  {
    title: 'Kaggle 5-Day AI Agents Event',
    description: 'Participated and developed a Study Planner AI Agent.',
    icon: 'bot',
  },
  {
    title: 'Advaya Hackathon – BGSCET, Bangalore',
    description: 'Participated in a technical hackathon.',
    icon: 'code',
  },
]

export interface Certification {
  title: string
  issuer: string
  meta?: string
  /** Paste the real certificate link here when available — a "View" link appears automatically. */
  url?: string
}

export const certifications: Certification[] = [
  { title: 'The Joy of Computing using Python', issuer: 'NPTEL' },
  { title: 'Introduction to Quantum Computing: Quantum Algorithms & Qiskit', issuer: 'NPTEL' },
  { title: 'Learning Python for Data Analysis', issuer: 'Infosys Springboard' },
  { title: 'German-I', issuer: 'NPTEL, IIT Madras', meta: '12 weeks · 53% · 4 credits' },
  { title: 'Web Development Training', issuer: 'InternPe' },
  { title: 'UI/UX Training', issuer: 'Codec' },
  { title: 'Introduction to Frontend Development', issuer: 'Simplilearn' },
]
