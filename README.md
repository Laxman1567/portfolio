# Laxman Kumar — Personal Portfolio

A modern, responsive personal portfolio website built with React, TypeScript, Tailwind CSS v4, and Framer Motion. It features a dual light/dark theme toggle, animated dotted-circle orbit graphics, a custom spring cursor effect, interactive skill cards, filterable projects, an expandable experience timeline, and an interactive message composer.

## Features

- **Icon-Only Header Navigation**: Rounded icon links (`Home`, `About`, `Skills`, `Experience`, `Projects`, `Connect`) in the upper-right bar with animated hover glow, lift transitions, and tooltip labels on hover, plus a persistent light/dark mode toggle.
- **Left-Slide Section Transitions**: Clicking any navigation link smoothly scrolls to the section and plays a left-to-right entrance animation without resetting active tabs or form input.
- **Animated Dotted-Circle Background & Cursor**: Live HTML5 canvas background with small and medium dotted orbital rings, glowing rotating dots, drifting particles, click-triggered ripple bursts, and a subtle contrast scrim over a yellow, orange, light pink, and blue gradient wash. Includes a desktop-only glowing spring cursor effect.
- **Interactive Skills Grid**: Compact transparent glowing skill cards with rounded tech logos, domain filter tabs (`All Skills`, `Frontend`, `Backend`, `Database`, `DevOps`, `Programming Languages`), and click-to-reveal proficiency bars (`Reveal All Levels` / `Hide Levels`).
- **Experience Timeline**: Expandable career and education milestones with color-coded nodes and key highlights.
- **Filterable Projects Showcase**: Project cards with tech stack badges, filter tabs (`All Work`, `Full-Stack`, `Frontend`), live demo and source links, and a full lightbox modal with keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`).
- **Connect & Message Composer**: Direct email copy button, rounded social media links (`Instagram`, `X`, `LinkedIn`) without displayed handles, and an interactive contact form with topic selection, live character counter, inline validation, and local confirmation preview.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Framer Motion, HTML5 Canvas
- **Icons**: Lucide React + custom inline SVG brand logos

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

3. **Type-check & build for production**
   ```bash
   npm run lint
   npm run build
   ```

4. **Preview the production build**
   ```bash
   npm run preview
   ```

## Project Structure

```text
├── public/
│   └── assets/aistudio/          # Profile photo and static assets
├── src/
│   ├── assets/images/            # Project showcase visuals
│   ├── components/
│   │   ├── About.tsx             # About section and engineering pillars
│   │   ├── ContactFooter.tsx     # Social links, message composer, and footer
│   │   ├── CursorEffect.tsx      # Custom spring cursor and click ripples
│   │   ├── Experience.tsx        # Expandable experience & education timeline
│   │   ├── Hero.tsx              # Hero greeting, avatar ring, CTAs, and marquee
│   │   ├── Icons.tsx             # Social and technology SVG logos
│   │   ├── MotionBackground.tsx  # Animated dotted-circle canvas background
│   │   ├── Navbar.tsx            # Upper-right icon navigation & theme toggle
│   │   ├── Projects.tsx          # Filterable project cards & lightbox modal
│   │   └── Skills.tsx            # Filterable compact skill cards & level reveal
│   ├── data/
│   │   └── portfolioData.ts      # Profile, links, skills, experience, projects
│   ├── App.tsx                   # Theme state, scroll-spy, and section wiring
│   ├── index.css                 # Tailwind v4 setup, theme washes, keyframes
│   └── main.tsx                  # React entry point
├── index.html                    # Fonts, metadata, flicker-free theme init
└── package.json
```

## Customization

- **Profile, Skills, Experience & Projects**: Edit `src/data/portfolioData.ts` to update your bio, skill proficiency values, experience entries, social links, or replace the placeholder `liveUrl` and `repoUrl` links with your live deployments.
- **Contact Form**: Form submissions are currently validated client-side and saved locally in `localStorage` as a preview. Connect `handleSubmit` in `src/components/ContactFooter.tsx` to an email API or backend endpoint for real delivery.
- **Profile Photo**: Replace the image path in `PROFILE.avatar` inside `src/data/portfolioData.ts`.

## Connect

- **Email**: [laxmanvechalapu94@gmail.com](mailto:laxmanvechalapu94@gmail.com)
- **Instagram**: [instagram.com/__.lakshman._006](https://www.instagram.com/__.lakshman._006/)
- **X**: [x.com/_Nachindhaa](https://x.com/_Nachindhaa)
- **LinkedIn**: [linkedin.com/in/laxman-kumar-b551b3392](https://www.linkedin.com/in/laxman-kumar-b551b3392)
