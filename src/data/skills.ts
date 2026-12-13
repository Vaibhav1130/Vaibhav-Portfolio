export interface SkillGroup {
  title: string
  icon: 'code' | 'globe' | 'chart' | 'database' | 'palette' | 'git' | 'cpu'
  items: string[]
  wide?: boolean
}

export const skillGroups: SkillGroup[] = [
  { title: 'Programming Languages', icon: 'code', items: ['C', 'C++', 'Java', 'Python', 'SQL', 'JavaScript'] },
  { title: 'Web Development', icon: 'globe', items: ['HTML', 'CSS', 'JavaScript', 'Flask', 'Responsive Web Design'] },
  { title: 'Data Analytics', icon: 'chart', items: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'MySQL', 'SQLite'] },
  { title: 'Database Management', icon: 'database', items: ['MySQL', 'SQLite'] },
  { title: 'Design Tools', icon: 'palette', items: ['Figma', 'Canva', 'Adobe Photoshop', 'UI/UX Design'] },
  { title: 'Developer Tools', icon: 'git', items: ['Git', 'GitHub', 'VS Code'] },
  {
    title: 'Computer Science Fundamentals',
    icon: 'cpu',
    wide: true,
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
]
