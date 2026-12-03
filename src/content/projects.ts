export type ProjectId = "voxnote" | "receiptly" | "gymlog";

export type Project = {
  id: ProjectId;
  name: string;
  live: string;
  repo: string;
  /** Demo recording in /public/media, plus its first frame as a poster. */
  video: { src: string; poster: string; width: number; height: number };
  /** "browser" shows a desktop window frame, "phone" a phone frame. */
  frame: "browser" | "phone";
  stack: string[];
};

export const projects: Project[] = [
  {
    id: "voxnote",
    name: "VoxNote",
    live: "https://voxnote-sand.vercel.app",
    repo: "https://github.com/daakhmetov/voxnote",
    video: { src: "/media/voxnote.mp4", poster: "/media/voxnote.webp", width: 960, height: 614 },
    frame: "browser",
    stack: ["Next.js 16", "React 19", "Whisper", "Groq", "Claude API", "Zod", "Tailwind CSS"],
  },
  {
    id: "receiptly",
    name: "Receiptly",
    live: "https://receiptly-sable-alpha.vercel.app",
    repo: "https://github.com/daakhmetov/receiptly",
    video: { src: "/media/receiptly.mp4", poster: "/media/receiptly.webp", width: 300, height: 648 },
    frame: "phone",
    stack: ["Next.js 16", "Vision LLM", "Zod", "Canvas API", "PWA", "Tailwind CSS"],
  },
  {
    id: "gymlog",
    name: "GymLog",
    live: "https://gymlog-orpin.vercel.app",
    repo: "https://github.com/daakhmetov/gymlog",
    video: { src: "/media/gymlog.mp4", poster: "/media/gymlog.webp", width: 360, height: 702 },
    frame: "phone",
    stack: ["Next.js 16", "TypeScript", "PWA", "Offline", "node:test"],
  },
];

export const profile = {
  github: "https://github.com/daakhmetov",
  telegram: "https://t.me/daurenakhm",
  telegramHandle: "@daurenakhm",
  email: "daurenakhmetov09@gmail.com",
  /** Put a square photo at /public/me.jpg and set this to "/me.jpg". */
  photo: "",
};
