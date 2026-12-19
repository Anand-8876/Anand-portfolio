# Anand: Portfolio

My personal portfolio site: experience, projects, tech stack and contact.

**Live:** https://anand-portfolio-cyan.vercel.app

## Stack

- React 18 + TypeScript, built with Vite
- Tailwind CSS
- Framer Motion for animations
- Three.js / React Three Fiber for 3D elements
- Deployed on Vercel

## SEO and link previews

The site is a client-rendered SPA, so `index.html` ships what crawlers need without running JavaScript:

- `<title>`, meta description, canonical URL and JSON-LD `Person` data
- Open Graph and Twitter card tags with a 1200×630 preview image (`public/og-image.png`), so links shared on LinkedIn, WhatsApp or Naukri show a proper card
- A plain-HTML summary inside `#root` that React replaces on load, so no-JS crawlers see real content instead of a blank page
- `robots.txt` and `sitemap.xml` in `public/`

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Structure

```
src/
  App.tsx
  components/
    Hero.tsx  About.tsx  Experience.tsx  Projects.tsx
    TechStack.tsx  Contact.tsx  Navigation.tsx  WavingAvatar.tsx
public/
  og-image.png  robots.txt  sitemap.xml
```
