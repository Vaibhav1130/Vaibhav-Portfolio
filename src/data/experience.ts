export interface Experience {
  role: string
  org: string
  kind: 'Internship' | 'Leadership'
  period?: string
  note?: string
  description: string
}

export const experience: Experience[] = [
  {
    role: 'UI/UX Design Intern',
    org: 'Codec',
    kind: 'Internship',
    period: 'December 2024 – June 2025',
    description:
      'Worked on user interface design, user flows, visual hierarchy, usability, and responsive interface design.',
  },
  {
    role: 'Web Development Intern',
    org: 'InternPe',
    kind: 'Internship',
    description:
      'Worked on web development tasks and implemented responsive web interfaces using HTML, CSS, and JavaScript.',
  },
  {
    role: 'Event Coordinator & Social Media Manager',
    org: 'CESA',
    kind: 'Leadership',
    note: 'Government College of Engineering, Yavatmal',
    description:
      'Coordinated college technical events, managed social media activities, created promotional content, and supported student engagement.',
  },
]
