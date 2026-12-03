import type { ProjectId } from "@/content/projects";

type ProjectCopy = {
  tagline: string;
  summary: string;
  highlights: string[];
  learned: string;
};

export type Dictionary = {
  meta: { title: string; description: string; ogAlt: string };
  a11y: {
    skip: string;
    mainNav: string;
    language: string;
    themeToggle: string;
    openMenu: string;
    closeMenu: string;
    pauseDemo: string;
    playDemo: string;
    newTab: string;
  };
  nav: { work: string; process: string; background: string; next: string; contact: string };
  hero: {
    name: string;
    lead: string;
    status: string;
    facts: { label: string; value: string }[];
    telegram: string;
    github: string;
  };
  work: {
    title: string;
    lead: string;
    pickerLabel: string;
    open: string;
    code: string;
    learnedLabel: string;
    stackLabel: string;
    demoAlt: string;
    projects: Record<ProjectId, ProjectCopy>;
  };
  process: {
    title: string;
    lead: string;
    steps: { title: string; text: string }[];
    note: string;
  };
  background: {
    title: string;
    education: { label: string; value: string }[];
    skillsTitle: string;
    skills: { group: string; items: string }[];
    outsideTitle: string;
    outside: string;
  };
  next: {
    title: string;
    lead: string;
    items: { title: string; text: string }[];
  };
  contact: { title: string; text: string; telegram: string; email: string; github: string };
  footer: { built: string; source: string };
};

export const en: Dictionary = {
  meta: {
    title: "Dauren Akhmetov: aspiring AI developer",
    description:
      "Software Engineering student in Astana. I build AI web apps with Next.js and Claude Code: VoxNote, Receiptly and GymLog.",
    ogAlt: "Dauren Akhmetov, aspiring AI developer from Astana",
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main",
    language: "Language",
    themeToggle: "Switch light or dark theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    pauseDemo: "Pause demo",
    playDemo: "Play demo",
    newTab: "opens in a new tab",
  },
  nav: { work: "Projects", process: "How I work", background: "Background", next: "Next", contact: "Contact" },
  hero: {
    name: "Dauren Akhmetov",
    lead: "I'm a Software Engineering student in Astana. This autumn I built and shipped three AI web apps with Next.js and Claude Code, and now I want to do the same on a real product team.",
    status: "Looking for an internship",
    facts: [
      { label: "Based in", value: "Astana, Kazakhstan" },
      { label: "Studying", value: "Software Engineering, Astana IT University" },
      { label: "Speaks", value: "Kazakh, Russian, English (B2)" },
    ],
    telegram: "Message me on Telegram",
    github: "GitHub profile",
  },
  work: {
    title: "What I've built",
    lead: "Three working apps. Each one is live, costs nothing to run and has its code on GitHub. Pick one to watch the demo.",
    pickerLabel: "Choose a project",
    open: "Open the app",
    code: "Source code",
    learnedLabel: "What I learned",
    stackLabel: "Built with",
    demoAlt: "Screen recording of the app",
    projects: {
      voxnote: {
        tagline: "Voice notes that turn into tasks",
        summary:
          "Record a voice note in the browser and get back a transcript, a short summary, a checklist of action items and tags. It understands Kazakh, Russian and English.",
        highlights: [
          "Records with a live microphone level, or takes an uploaded file",
          "Whisper turns speech into text; an LLM turns the text into a note checked against a Zod schema",
          "Two providers behind one function: free Groq or Claude",
        ],
        learned:
          "Handling audio in the browser, getting reliable JSON out of a language model, and keeping API keys on the server.",
      },
      receiptly: {
        tagline: "Receipt scanner and budget",
        summary:
          "Take a photo of a shop receipt and a vision model reads every line, translates it, puts each item in a spending category and checks the sum against the printed total. Made for Kazakhstani receipts in Russian and Kazakh.",
        highlights: [
          "Shrinks a 12 MB photo to about 0.5 MB in the browser before upload",
          "Flags the receipt when the items don't add up to the total",
          "Remembers your category fixes for the next scan",
        ],
        learned:
          "AI makes mistakes, so the interface has to make them easy to spot and quick to fix. Also: images and messy real-world data.",
      },
      gymlog: {
        tagline: "A workout log you fill in with a few taps",
        summary:
          "I used to log workouts in my phone's notes and got tired of typing weights between sets. In GymLog you pick an exercise and it is filled in with what you did last time.",
        highlights: [
          "Guesses the muscle group from the exercise name, in Russian too",
          "Progress chart and a badge for a personal record",
          "Installs on a phone and works without a connection",
        ],
        learned:
          "Designing for a real situation (sweaty hands, bad signal in the gym) and writing tests for a text parser.",
      },
    },
  },
  process: {
    title: "How I work with Claude Code",
    lead: "AI writes a lot of my code. I stay responsible for every line of it.",
    steps: [
      { title: "Describe the result", text: "Who it is for and what should happen, not just \"write the code\"." },
      { title: "Read every diff", text: "I don't accept code I can't explain. If something is unclear, I ask until it is." },
      { title: "Check it myself", text: "In the browser, on my phone and with tests, before anything is merged." },
      { title: "Ship in small steps", text: "Small commits and pull requests that are easy to review and easy to roll back." },
    ],
    note: "This page was made the same way: built with Claude Code, reviewed by me and shipped through pull requests.",
  },
  background: {
    title: "Background",
    education: [
      { label: "University", value: "Astana IT University, BSc in Software Engineering, 2024–2027" },
      { label: "Courses", value: "Huawei Talent (MOOC), 2025: Overview of AI; Search and AI" },
      {
        label: "University projects",
        value:
          "Event ticketing system (Node.js, Express, MongoDB, JWT) and library management system (Go, Gin, PostgreSQL, React)",
      },
    ],
    skillsTitle: "What I work with",
    skills: [
      { group: "Frontend", items: "Next.js App Router, React 19, TypeScript, Tailwind CSS 4, PWAs" },
      { group: "AI", items: "LLM APIs (Groq, Claude), structured output with Zod, Whisper, vision models" },
      { group: "Backend", items: "Node.js and Express, Go and Gin, PostgreSQL, MongoDB, REST, JWT" },
      { group: "Tools", items: "Git and pull requests, Vercel, Linux, Postman, Python, C++, Java" },
    ],
    outsideTitle: "Outside code",
    outside:
      "I go to the gym and log every session, which is how GymLog started. I speak three languages, so everything I build works in Kazakh, Russian and English from day one.",
  },
  next: {
    title: "What I want to learn next",
    lead: "My apps keep data in the browser and have no accounts or payments yet. These are the next steps:",
    items: [
      { title: "Firebase", text: "Sign-in and Firestore, so data follows the user across devices." },
      { title: "Stripe", text: "Subscriptions and payments: turning a useful tool into a product people pay for." },
      { title: "Trigger.dev", text: "Background jobs for long AI tasks and work that runs on a schedule." },
      { title: "A product team", text: "Code review from a mentor, releases to production and a product used in many languages." },
    ],
  },
  contact: {
    title: "Let's talk",
    text: "Telegram is the fastest way to reach me. I'm happy to show any of the projects live and explain how they work.",
    telegram: "Message me on Telegram",
    email: "Email",
    github: "GitHub",
  },
  footer: {
    built: "Built with Claude Code and Next.js, hosted on Vercel.",
    source: "Source code of this page",
  },
};
