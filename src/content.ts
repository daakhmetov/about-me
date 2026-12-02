// All page text lives here, in Russian and English.
// Text inside [[double brackets]] is a placeholder: it is highlighted on the
// page until it is replaced with real details.

export type Lang = "ru" | "en";

export const profile = {
  github: "https://github.com/daakhmetov",
  telegram: "", // e.g. "https://t.me/username"
  email: "daurenakhmetov09@gmail.com",
  photo: "", // e.g. "/me.jpg" in /public; initials are shown while empty
  initials: "DA",
};

export type Project = {
  id: string;
  name: string;
  live: string;
  repo: string;
  gif: string;
  poster: string;
  wide: boolean;
  stack: string[];
  tagline: Record<Lang, string>;
  problem: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  learned: Record<Lang, string>;
};

export const projects: Project[] = [
  {
    id: "voxnote",
    name: "VoxNote",
    live: "https://voxnote-sand.vercel.app",
    repo: "https://github.com/daakhmetov/voxnote",
    gif: "/projects/voxnote.gif",
    poster: "/projects/voxnote.png",
    wide: true,
    stack: ["Next.js 16", "React 19", "Whisper", "LLM", "Claude API", "Zod", "Tailwind"],
    tagline: {
      ru: "AI-заметки из голоса",
      en: "AI voice notes",
    },
    problem: {
      ru: "Записываешь голосовую заметку в браузере, а получаешь расшифровку, короткое резюме, список задач и теги. Понимает русский, казахский и английский.",
      en: "Record a voice note in the browser and get back a transcript, a short summary, a checklist of action items and tags. Works in Russian, Kazakh and English.",
    },
    highlights: {
      ru: [
        "Запись с индикатором громкости (MediaRecorder + Web Audio API) или загрузка файла",
        "Whisper превращает речь в текст, LLM делает из него структурированную заметку, проверенную Zod-схемой",
        "Два провайдера за одной функцией: бесплатный Groq или Claude",
        "Поиск, фильтр по тегам, экспорт в Markdown. Работает за $0",
      ],
      en: [
        "Record with a live mic level ring (MediaRecorder + Web Audio API), or upload a file",
        "Whisper turns speech into text, an LLM turns that into a structured note validated with a Zod schema",
        "Two providers behind one function: free Groq or Claude",
        "Search, tag filters, copy as Markdown. Runs for $0",
      ],
    },
    learned: {
      ru: "Как работать с аудио в браузере, как получать от LLM надёжный JSON и как прятать ключи API на сервере в Route Handlers.",
      en: "Working with audio in the browser, getting reliable JSON out of an LLM, and keeping API keys on the server in Route Handlers.",
    },
  },
  {
    id: "receiptly",
    name: "Receiptly",
    live: "https://receiptly-sable-alpha.vercel.app",
    repo: "https://github.com/daakhmetov/receiptly",
    gif: "/projects/receiptly.gif",
    poster: "/projects/receiptly.png",
    wide: false,
    stack: ["Next.js 16", "Vision LLM", "Zod", "PWA", "Tailwind"],
    tagline: {
      ru: "Сканер чеков и бюджет на AI",
      en: "AI receipt scanner & budget",
    },
    problem: {
      ru: "Фотографируешь чек из магазина, AI читает каждую строку, переводит её, раскладывает покупки по категориям и сверяет сумму с итогом. Сделано под казахстанские чеки: русский и казахский текст, тенге.",
      en: "Snap a shop receipt and an AI vision model reads every line, translates it, sorts each item into a spending category and checks the math against the printed total. Built for receipts from Kazakhstan: Russian and Kazakh text, tenge.",
    },
    highlights: {
      ru: [
        "Фото сжимается прямо в браузере (12 МБ → ~0,5 МБ), чтобы скан был быстрым",
        "Проверка суммы: если позиции не сходятся с ИТОГО, приложение это подсвечивает",
        "Запоминает исправления: поменял категорию у «Айрана» один раз, дальше он определяется сам",
        "Дашборд по месяцам, поиск на любом языке, экспорт в CSV",
      ],
      en: [
        "Photos are downscaled in the browser (12 MB → ~0.5 MB) so scans are fast",
        "Math check: if the items don't add up to the printed total, the app flags it",
        "Learns from corrections: recategorize \"Ayran\" once and future scans get it right",
        "Monthly dashboard, search in any language, CSV export",
      ],
    },
    learned: {
      ru: "Что AI ошибается, и продукт должен помогать пользователю это заметить и быстро исправить. Плюс работа с изображениями и реальными «грязными» данными.",
      en: "AI makes mistakes, so the product has to help the user notice and fix them quickly. Also: image handling and messy real-world data.",
    },
  },
  {
    id: "gymlog",
    name: "GymLog",
    live: "https://gymlog-orpin.vercel.app",
    repo: "https://github.com/daakhmetov/gymlog",
    gif: "/projects/gymlog.gif",
    poster: "/projects/gymlog.png",
    wide: false,
    stack: ["Next.js 16", "TypeScript", "PWA", "Offline", "node:test"],
    tagline: {
      ru: "Дневник тренировок в пару касаний",
      en: "Log a workout in a few taps",
    },
    problem: {
      ru: "Я записывал тренировки в «Заметках» на телефоне и устал печатать вес и повторы между подходами. GymLog решает мою собственную проблему: упражнение выбирается из списка и сразу заполняется тем, что было в прошлый раз.",
      en: "I used to log workouts in my phone's Notes app and got tired of typing weights and reps between sets. GymLog fixes my own problem: pick an exercise and it's prefilled with what I did last time.",
    },
    highlights: {
      ru: [
        "Иконки мышц угадываются по названию, в том числе на русском",
        "График прогресса и бейдж личного рекорда",
        "Импорт старых заметок: парсер понимает «19 октября», «17.5kg», «30kg each»",
        "Устанавливается на телефон и работает без интернета",
      ],
      en: [
        "Muscle-group icons guessed from the exercise name, Russian names too",
        "Progress chart per exercise and a PR badge",
        "Imports old notes: the parser understands \"19 октября\", \"17.5kg\", \"30kg each\"",
        "Installable on your phone and works offline",
      ],
    },
    learned: {
      ru: "Как делать продукт для себя и подгонять UX под реальную ситуацию (потные руки, плохая связь в зале), а также писать тесты для парсера.",
      en: "Building for a real situation (sweaty hands, bad gym signal) and writing tests for a text parser.",
    },
  },
];

export const t = {
  ru: {
    htmlLang: "ru",
    switchTo: "EN",
    switchHref: "/en",
    nav: { about: "Обо мне", learning: "Учёба", projects: "Проекты", next: "Планы", contact: "Контакты" },
    name: "Даурен Ахметов",
    role: "Начинающий AI-разработчик",
    location: "Астана, Казахстан",
    intro:
      "Я делаю небольшие, но настоящие веб-продукты на Next.js и AI-моделях и выкладываю их на Vercel. Пишу код вместе с Claude Code: ставлю задачу, читаю и проверяю каждый diff, коммичу маленькими шагами.",
    available: "Ищу стажировку",
    aboutTitle: "Обо мне",
    aboutText:
      "Я учусь на программной инженерии в Astana IT University. На учёбе писал бэкенд на Go и Node.js, а теперь делаю AI-продукты вместе с Claude Code. Больше всего мне нравится момент, когда идея превращается в ссылку, которую можно открыть на телефоне и показать другу.",
    interestsTitle: "Что меня интересует",
    interests: [
      { icon: "🤖", title: "AI в продуктах", text: "Не чат ради чата, а AI, который убирает рутину: расшифровать голос, прочитать чек." },
      { icon: "🛠️", title: "Свои инструменты", text: "Люблю решать собственные мелкие проблемы. Так появился GymLog." },
      { icon: "🏋️", title: "Спорт", text: "Хожу в зал и записываю каждую тренировку. Отсюда и GymLog." },
      { icon: "🌍", title: "Языки", text: "Казахский, русский и английский (B2). Поэтому все мои проекты понимают несколько языков." },
    ],
    learningTitle: "Как и чему я учусь",
    study: "Astana IT University, бакалавриат «Программная инженерия», 2024–2027",
    studyLabel: "Учёба",
    coursesLabel: "Курсы",
    courses: "Huawei Talent (MOOC), 2025: Overview of AI, Search and AI",
    uniLabel: "Учебные проекты",
    uni: "Event Ticketing System (Node.js, Express, MongoDB, JWT) и Library Management System (Go, Gin, PostgreSQL, React). Языки: Python, Go, C++, Java, JavaScript, Solidity.",
    learningText:
      "Но главный способ учиться для меня: брать реальную задачу и доводить её до продакшена. На своих AI-проектах я разобрался с:",
    skills: [
      "Next.js App Router, Route Handlers, React 19",
      "TypeScript и валидация данных с Zod",
      "LLM API: Groq, Claude, structured outputs",
      "Whisper (speech-to-text) и vision-модели",
      "Tailwind CSS 4 и mobile-first вёрстка",
      "PWA: офлайн-режим, установка на телефон",
      "Git: ветки, коммиты, pull request",
      "Деплой на Vercel и переменные окружения",
    ],
    aiTitle: "Как я работаю с Claude Code",
    aiSteps: [
      { title: "Формулирую задачу", text: "Описываю, что должно получиться и для кого, а не «напиши код»." },
      { title: "Читаю каждый diff", text: "Не принимаю код, который не понимаю. Если непонятно, прошу объяснить." },
      { title: "Проверяю руками", text: "Открываю приложение в браузере и на телефоне, гоняю тесты." },
      { title: "Маленькие коммиты", text: "Каждое изменение отдельно, чтобы его было легко ревьюить и откатить." },
    ],
    projectsTitle: "Проекты",
    projectsLead: "Все три работают в проде, ничего не стоят в поддержке, а код лежит на GitHub. Можно открыть прямо сейчас.",
    live: "Открыть",
    code: "Код",
    learnedLabel: "Чему научился",
    nextTitle: "Чему хочу научиться",
    nextLead: "Ваш стек почти совпадает с тем, что я хочу освоить следующим:",
    nextItems: [
      { title: "Firebase", text: "Авторизация и Firestore. Сейчас мои проекты хранят всё в localStorage, следующий шаг: аккаунты и синхронизация между устройствами." },
      { title: "Stripe", text: "Подписки и оплаты: как превратить полезный инструмент в продукт, за который платят." },
      { title: "Trigger.dev", text: "Фоновые задачи: долгие AI-обработки и задачи по расписанию вне запроса пользователя." },
      { title: "Работа в команде", text: "Код-ревью от опытного наставника, релизы в продакшен и продукт на 20+ языках." },
    ],
    contactTitle: "Давайте поговорим",
    contactText: "Буду рад показать проекты подробнее и рассказать, как они устроены.",
    builtWith: "Эта страница сделана с помощью Claude Code на Next.js и задеплоена на Vercel.",
    source: "Исходный код страницы",
    placeholderNote: "Подсвеченный текст пока заглушка.",
  },
  en: {
    htmlLang: "en",
    switchTo: "RU",
    switchHref: "/",
    nav: { about: "About", learning: "Learning", projects: "Projects", next: "Next", contact: "Contact" },
    name: "Dauren Akhmetov",
    role: "Aspiring AI developer",
    location: "Astana, Kazakhstan",
    intro:
      "I build small but real web products with Next.js and AI models and ship them on Vercel. I write code together with Claude Code: I set the task, read and check every diff, and commit in small steps.",
    available: "Open to internships",
    aboutTitle: "About me",
    aboutText:
      "I study Software Engineering at Astana IT University. At university I built backends in Go and Node.js, and now I build AI products together with Claude Code. My favourite moment is when an idea turns into a link you can open on your phone and show a friend.",
    interestsTitle: "What I'm into",
    interests: [
      { icon: "🤖", title: "AI in products", text: "Not chat for the sake of chat, but AI that removes busywork: transcribing a voice note, reading a receipt." },
      { icon: "🛠️", title: "Building my own tools", text: "I like fixing my own small problems. That's how GymLog happened." },
      { icon: "🏋️", title: "Sport", text: "I go to the gym and log every workout. Hence GymLog." },
      { icon: "🌍", title: "Languages", text: "Kazakh, Russian and English (B2). That's why all my projects understand several languages." },
    ],
    learningTitle: "How and what I'm learning",
    study: "Astana IT University, BSc Software Engineering, 2024–2027",
    studyLabel: "Study",
    coursesLabel: "Courses",
    courses: "Huawei Talent (MOOC), 2025: Overview of AI, Search and AI",
    uniLabel: "University projects",
    uni: "Event Ticketing System (Node.js, Express, MongoDB, JWT) and Library Management System (Go, Gin, PostgreSQL, React). Languages: Python, Go, C++, Java, JavaScript, Solidity.",
    learningText:
      "But my main way to learn is to take a real problem and ship it. My AI projects taught me:",
    skills: [
      "Next.js App Router, Route Handlers, React 19",
      "TypeScript and data validation with Zod",
      "LLM APIs: Groq, Claude, structured outputs",
      "Whisper (speech-to-text) and vision models",
      "Tailwind CSS 4 and mobile-first layouts",
      "PWAs: offline mode, install to home screen",
      "Git: branches, commits, pull requests",
      "Deploying to Vercel, environment variables",
    ],
    aiTitle: "How I work with Claude Code",
    aiSteps: [
      { title: "Frame the task", text: "I describe what should exist and for whom, not just \"write the code\"." },
      { title: "Read every diff", text: "I don't accept code I don't understand. If something's unclear, I ask it to explain." },
      { title: "Check it by hand", text: "I open the app in a browser and on my phone, and run the tests." },
      { title: "Small commits", text: "One change at a time, so it's easy to review and to roll back." },
    ],
    projectsTitle: "Projects",
    projectsLead: "All three are live, cost $0 to run, and the code is on GitHub. You can try them right now.",
    live: "Open app",
    code: "Code",
    learnedLabel: "What I learned",
    nextTitle: "What I want to learn",
    nextLead: "Your stack is almost exactly what I want to learn next:",
    nextItems: [
      { title: "Firebase", text: "Auth and Firestore. My projects keep everything in localStorage today; the next step is accounts and sync across devices." },
      { title: "Stripe", text: "Subscriptions and payments: turning a useful tool into a product people pay for." },
      { title: "Trigger.dev", text: "Background jobs: long AI processing and scheduled tasks outside the user's request." },
      { title: "Working in a team", text: "Code review from an experienced mentor, shipping to production, and a product in 20+ languages." },
    ],
    contactTitle: "Let's talk",
    contactText: "Happy to walk you through the projects and how they're built.",
    builtWith: "This page was built with Claude Code in Next.js and deployed on Vercel.",
    source: "Page source code",
    placeholderNote: "Highlighted text is still a placeholder.",
  },
} as const;

export type Copy = (typeof t)[Lang];
