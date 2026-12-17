# Bhushan Sonawane — Portfolio (`bhushan-sonawane-portfolio`)

A modern, recruiter-focused, accessible Bento-Grid developer portfolio built for **Bhushan Sonawane** (M.Tech Software Engineering student at VJTI Mumbai & B.E. Computer Engineering graduate, 2025).

## Tech Stack

- **Framework:** React 18 + Vite 6 + TypeScript
- **Styling:** Tailwind CSS (Dark Navy, Cyan & Violet theme with persistent Light/Dark mode)
- **Motion & Icons:** Framer Motion (respects `prefers-reduced-motion`) + Lucide React
- **Testing:** Vitest + React Testing Library
- **Deployment:** GitHub Actions + GitHub Pages (`base: '/portfolio-website/'`)

## Folder Structure

```text
bhushan-sonawane-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Automatic GitHub Pages CI/CD pipeline
├── public/
│   ├── favicon.svg                     # Custom BS monogram favicon
│   ├── og-image.svg                    # Open Graph social preview card
│   └── resume/
│       └── Bhushan_Sonawane_Resume.pdf # Replace with your final resume PDF
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── OptionalSections.tsx        # Experience, Research, Certifications (hidden when empty)
│   │   ├── ProjectCaseStudyModal.tsx
│   │   ├── Projects.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── SectionHeading.tsx
│   │   └── Skills.tsx
│   ├── config/
│   │   └── portfolioConfig.ts          # <-- SINGLE FILE FOR ALL PERSONAL DATA
│   ├── hooks/
│   │   ├── useScrollSpy.ts
│   │   └── useTheme.ts
│   ├── test/
│   │   ├── App.test.tsx
│   │   └── setup.ts
│   ├── types/
│   │   └── portfolio.ts
│   ├── utils/
│   │   ├── assetPath.ts
│   │   └── validation.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html                          # SEO meta tags, Open Graph, JSON-LD
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── vitest.config.ts
```

## Editing Your Portfolio Data

Open `src/config/portfolioConfig.ts` to customize:

1. **Socials & Contact:** Update `socials.githubUrl`, `socials.linkedinUrl`, `socials.email`, and `socials.location`.
2. **Projects:** Add `githubUrl` or `liveUrl` links to any project. Missing links are hidden automatically.
3. **Education:** Add your undergraduate college name, exact years, and CGPA.
4. **Experience / Research / Certifications:** Leave arrays as `[]` to keep them hidden, or add entries to reveal those sections and their nav links automatically.
5. **Resume PDF:** Replace `public/resume/Bhushan_Sonawane_Resume.pdf` with your real PDF resume and set `resume.isTemplatePlaceholder: false`.
6. **Contact Form (Optional Direct Submit):** Leave `contact.web3FormsAccessKey: ''` to use the free `mailto:` email fallback, or paste a free Web3Forms key.

## Windows 11 VS Code Terminal Commands

```powershell
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run TypeScript typecheck, unit/UI tests, and production build
npm run lint
npm test
npm run build

# 4. Preview production build locally
npm run preview
```

## GitHub Pages Deployment

This project is deployed from the `main` branch of [`bhushan457/portfolio-website`](https://github.com/bhushan457/portfolio-website).

- **Live site:** https://bhushan457.github.io/portfolio-website/
- **Deployment:** GitHub Actions runs the typecheck, tests, and production build, then publishes `dist/` to GitHub Pages on every push to `main`.
- **Pages source:** In the repository settings, **Settings → Pages → Build and deployment → Source** should be set to **GitHub Actions**.
