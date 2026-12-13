/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — your personal details live here.
 *  Add your real GitHub / LinkedIn URLs below. Until you do,
 *  the icons are shown as muted "coming soon" placeholders.
 * ─────────────────────────────────────────────────────────────
 */
export const profile = {
  name: 'Vaibhav Dattatray Mahale',
  shortName: 'Vaibhav Mahale',
  title: 'Computer Engineering Student | Aspiring Software Developer | Data Analyst | UI/UX Enthusiast',
  roles: ['Software Developer', 'Data Analyst', 'UI/UX Enthusiast'],
  location: 'Yavatmal, Maharashtra, India',
  email: 'vaibhavm1130@gmail.com',
  phone: '+91 8767043808',
  phoneHref: 'tel:+918767043808',
  college: 'Government College of Engineering, Yavatmal',
  degree: 'B.Tech in Computer Engineering',
  graduation: 'Expected May 2027',
  resumeUrl: '/Vaibhav_Mahale_Resume.pdf',

    social: {
    github: 'https://github.com/Vaibhav1130',
    linkedin: 'https://www.linkedin.com/in/vaibhav-mahale-46a19b2aa',
  },

  /** Set VITE_FORM_ENDPOINT in .env (Formspree / Web3Forms etc.) to enable direct sending. */
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) || '',
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export const allSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'beyond', label: 'Beyond Coding' },
  { id: 'contact', label: 'Contact' },
]
