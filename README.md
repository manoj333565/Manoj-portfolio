# Manoj Kumar Mandal — Portfolio Website

Personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Structure

```text
src/
  assets/       # Optimized portrait image (profile.webp, profile.jpg)
  components/   # Reusable UI (TiltCard, ParticleField, CustomCursor, ProjectVisual, ProjectModal, NotFoundPage)
  data/         # Single source of truth for profile, skills, projects, experience, education & certifications
  hooks/        # useActiveSection, useReducedMotion, useTheme
  layouts/      # Navbar, Footer
  sections/     # HeroSection, AboutSection, SkillsSection, ProjectsSection, ExperienceSection, CertificationsSection, ContactSection
  styles/       # Tailwind CSS v4 & theme variables
public/
  Manoj_Kumar_Mandal_Resume.pdf
  favicon.svg
  robots.txt
```

## Updating Configurable Fields

- **Social Links (`GitHub`, `LinkedIn`)**: Update `social.github` and `social.linkedin` (`url` and `configured: true`) in `src/data/profile.ts`.
- **Internship Details**: Add tools, responsibilities, and achievements for *AI Engineer Intern* at *Technex Cloud Network Pvt Ltd* in `src/data/experience.ts`.
- **Project Links & Screenshots**: Add `githubUrl`, `liveUrl`, or `screenshot` paths in `src/data/projects.ts`.
- **Contact Form**: Submits via `fetch` to `https://formsubmit.co/ajax/manojkumarmandal1111@gmail.com` by default, or override with `VITE_CONTACT_ENDPOINT` in `.env`. (Note: FormSubmit sends an activation email on the very first submission to confirm your inbox.)

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Vercel Deployment

`vercel.json` is preconfigured with SPA rewrites (supporting the custom 404 route handler), security headers, and `Content-Disposition: attachment` for `Manoj_Kumar_Mandal_Resume.pdf`.
