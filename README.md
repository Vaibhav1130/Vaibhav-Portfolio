# Vaibhav Mahale — Portfolio

React · TypeScript · Tailwind CSS · Framer Motion · Lucide icons · Vite

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Where to edit things (no code knowledge needed)
| What | File |
|---|---|
| Name, email, phone, **GitHub / LinkedIn URLs**, resume path | `src/data/profile.ts` |
| About text, qualities, interests | `src/data/about.ts` |
| Skills | `src/data/skills.ts` |
| Projects (add `github:` / `demo:` links → buttons appear automatically) | `src/data/projects.ts` |
| Experience | `src/data/experience.ts` |
| Achievements & certifications (add `url:` → "View certificate" appears) | `src/data/achievements.ts` |
| Your photo | `src/assets/vaibhav-cutout.webp` (transparent PNG/WebP, replace keeping the name) |
| Resume PDF | `public/Vaibhav_Mahale_Resume.pdf` (source: `resume-source/resume.html`) |

GitHub / LinkedIn show as muted "coming soon" icons until you paste real URLs — nothing fake is linked.

## Contact form
Until a form service is connected, the form opens the visitor's email app with the message pre-filled (and says so on the page).
To receive messages directly: create a free form at [Formspree](https://formspree.io) (or Web3Forms), then set
`VITE_FORM_ENDPOINT` to its URL — in `.env` locally, and in Project → Environment Variables on Vercel/Netlify.
The banner disappears automatically once it is set.

## Deploy
**Vercel:** push to GitHub → vercel.com → *Add New Project* → import repo → Deploy (settings are read from `vercel.json`).
**Netlify:** *Add new site → Import from Git* (settings read from `netlify.toml`), or drag the `dist/` folder after `npm run build`.

After you have your live URL, set `VITE_SITE_URL=https://your-domain` so the social-share image (`public/og-image.png`) resolves.

## Shortcuts
`Ctrl/⌘ + K` quick navigation · theme toggle top-right · `←/→` inside a project dialog · `Esc` closes dialogs.
