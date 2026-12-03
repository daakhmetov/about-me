# About me

My personal page in Russian, English and Kazakh: who I am, the AI apps I've built and what I want to learn next.

**Live:** https://dauren-akhmetov.vercel.app (`/` sends you to `/ru`, `/en` or `/kk` based on your browser language)

## What's inside

- **Next.js 16** (App Router, statically prerendered), **React 19**, **TypeScript**, **Tailwind CSS 4**
- **i18n without a library:** a `[lang]` route segment, typed dictionaries in `src/i18n/dictionaries`, a `proxy.ts` that reads `Accept-Language`, correct `<html lang>` and `hreflang` links
- **Design tokens** in `src/app/globals.css` (OKLCH colors with a `-foreground` pair for every surface), light and dark themes, and a theme toggle that never flashes the wrong theme
- **Project showcase** with a native radio-group picker (keyboard and screen-reader friendly); the selected project is kept in the URL (`?project=gymlog`)
- **Demo videos** as MP4 with poster frames instead of GIFs: 0.7 MB instead of 4 MB; they don't autoplay when the visitor prefers reduced motion, and they can be paused
- **Mobile menu** built on the native `<dialog>` element (focus trap, Escape, focus returns to the button)
- **Link previews:** a generated Open Graph image per language (`next/og`), favicon, `sitemap.xml`, `robots.txt`
- **Tests:** Playwright + axe-core check every language in light and dark mode for accessibility violations, plus the language redirect, project picker, theme toggle and mobile menu. CI runs lint, type check, build and tests on every pull request.

## Structure

```
src/
  app/[lang]/          layout (fonts, metadata, theme script), page, OG image
  components/          page sections; client components are small leaves
    ui/button-link.tsx
  content/projects.ts  project links, media and stack
  i18n/                locales, Accept-Language matching, dictionaries
  proxy.ts             redirects / to the visitor's language
tests/page.spec.ts     Playwright + axe
```

## Editing

- Text: `src/i18n/dictionaries/{ru,en,kk}.ts` (TypeScript makes sure all three have the same keys)
- Projects: `src/content/projects.ts`
- Photo: put a square image at `public/me.jpg` and set `profile.photo` to `"/me.jpg"`

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm test
```

Built with Claude Code. Every change went through a pull request that I reviewed.
