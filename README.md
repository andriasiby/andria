# Andria Siby — Cybersecurity Portfolio

A futuristic, Dark Coffee–themed personal portfolio website for **Andria Siby** (*Aspiring SOC Analyst | Cybersecurity Enthusiast | Student*), built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Design & Architecture

- **Theme**: Dark Coffee aesthetic (`#170F0B`, `#21150F`, `#3B2419`, `#513321`, `#A66B42`, `#C9A27E`, `#F1E6D8`, `#B5A394`)
- **Centralized Data**: All personal information, skills, projects, education, certifications, resume configuration, and social links live in `src/data/portfolio.ts`.
- **Accessibility**: Semantic HTML, keyboard-accessible modals, ARIA attributes, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

## Customizing Placeholders

1. **Social Links & Projects**: Update `SOCIAL_LINKS` and `PROJECTS` in `src/data/portfolio.ts` with your GitHub, LinkedIn, and live demo URLs.
2. **Education & Certifications**: Update `EDUCATION_ENTRIES` and `CERTIFICATIONS` in `src/data/portfolio.ts`. Place certificate PDFs or images in `public/certificates/`.
3. **Resume PDF**: Replace `public/resume/Andria_Siby_Resume_Placeholder.pdf` with your actual resume PDF and update `RESUME_CONFIG` in `src/data/portfolio.ts`.
4. **Contact Form**: Copy `.env.example` to `.env` and set either `VITE_FORMSPREE_ENDPOINT` or `VITE_EMAILJS_*` variables.

## Deploying to Vercel (with GitHub)

1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository. Vercel will auto-detect **Vite** using `vercel.json` (`npm run build` → `dist`).
4. Add your environment variables (`VITE_FORMSPREE_ENDPOINT` or `VITE_EMAILJS_*`) in **Project Settings → Environment Variables**.
5. Click **Deploy**. Every push to `main` will automatically trigger a new production deployment.
