# About me

A one-page "about me" site in Russian (`/`) and English (`/en`): interests, learning, projects and what I want to learn next. Built with Claude Code as the mini-task for an AI-developer internship application.

**Stack:** Next.js 16 (App Router, fully static), React 19, TypeScript, Tailwind CSS 4. Deployed on Vercel.

## Projects on the page

- [VoxNote](https://github.com/daakhmetov/voxnote): AI voice notes ([live](https://voxnote-sand.vercel.app))
- [Receiptly](https://github.com/daakhmetov/receiptly): AI receipt scanner & budget ([live](https://receiptly-sable-alpha.vercel.app))
- [GymLog](https://github.com/daakhmetov/gymlog): log a workout in a few taps ([live](https://gymlog-orpin.vercel.app))

## Editing

All text, in both languages, is in [`src/content.ts`](src/content.ts). Anything written as `[[like this]]` is a placeholder and is highlighted on the page until replaced. Contacts and the photo are in `profile` at the top of the same file.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Import the repo at [vercel.com/new](https://vercel.com/new). No environment variables are needed.
