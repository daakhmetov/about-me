import Image from "next/image";
import { profile, projects, t, type Lang, type Project } from "@/content";

/** Renders text, highlighting any [[placeholder]] parts. */
function Txt({ children }: { children: string }) {
  const parts = children.split(/\[\[(.+?)\]\]/);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="placeholder" title="Placeholder">
            {p}
          </mark>
        ) : (
          p
        ),
      )}
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-14 sm:py-20">
      <h2 className="mb-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

const card = "rounded-2xl border border-white/[0.08] bg-white/[0.03]";

function ProjectCard({ p, lang, i }: { p: Project; lang: Lang; i: number }) {
  const c = t[lang];
  const reverse = i % 2 === 1;
  return (
    <article className={`${card} overflow-hidden`}>
      <div className={`grid grid-cols-1 gap-0 ${p.wide ? "lg:grid-cols-[1.25fr_1fr]" : reverse ? "md:grid-cols-[1fr_300px]" : "md:grid-cols-[300px_1fr]"}`}>
        <div
          className={`flex min-w-0 items-center justify-center bg-gradient-to-br from-violet-500/15 via-transparent to-emerald-400/10 p-5 sm:p-8 ${
            reverse ? "md:order-2" : ""
          }`}
        >
          <Image
            src={p.gif}
            alt={`${p.name} demo`}
            width={p.wide ? 960 : 360}
            height={p.wide ? 615 : 702}
            unoptimized
            className={
              p.wide
                ? "h-auto w-full rounded-xl border border-white/10 shadow-2xl shadow-black/50"
                : "h-auto w-full max-w-[240px] rounded-[1.75rem] border-4 border-zinc-800 shadow-2xl shadow-black/50"
            }
          />
        </div>
        <div className="flex flex-col gap-5 p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-2xl font-semibold text-white">{p.name}</h3>
              <span className="text-sm text-violet-300">{p.tagline[lang]}</span>
            </div>
            <p className="mt-3 leading-relaxed text-zinc-300">{p.problem[lang]}</p>
          </div>
          <ul className="space-y-2 text-[15px] text-zinc-400">
            {p.highlights[lang].map((h) => (
              <li key={h} className="flex gap-2.5">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-xl bg-emerald-400/[0.07] px-4 py-3 text-[15px] text-emerald-100/90">
            <span className="font-medium text-emerald-300">{c.learnedLabel}: </span>
            {p.learned[lang]}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-xs text-zinc-400">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-3 pt-1">
            <a href={p.live} target="_blank" rel="noreferrer" className="btn-primary">
              {c.live} ↗
            </a>
            <a href={p.repo} target="_blank" rel="noreferrer" className="btn-ghost">
              <GitHubIcon /> {c.code}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function ContactLinks({ lang }: { lang: Lang }) {
  const links = [
    { label: "GitHub", href: profile.github, value: profile.github.replace("https://", "") },
    profile.telegram
      ? { label: "Telegram", href: profile.telegram, value: profile.telegram.replace("https://t.me/", "@") }
      : { label: "Telegram", href: "", value: "[[@telegram]]" },
    profile.email
      ? { label: "Email", href: `mailto:${profile.email}`, value: profile.email }
      : { label: "Email", href: "", value: lang === "ru" ? "[[почта]]" : "[[email]]" },
  ];
  return (
    <div className="flex flex-wrap gap-3">
      {links.map((l) =>
        l.href ? (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="btn-ghost">
            <span className="text-zinc-500">{l.label}</span> {l.value}
          </a>
        ) : (
          <span key={l.label} className="btn-ghost cursor-default">
            <span className="text-zinc-500">{l.label}</span> <Txt>{l.value}</Txt>
          </span>
        ),
      )}
    </div>
  );
}

export default function About({ lang }: { lang: Lang }) {
  const c = t[lang];
  const hasPlaceholders = JSON.stringify(c).includes("[[") || !profile.telegram || !profile.email;
  return (
    <div lang={c.htmlLang} className="relative">
      <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-zinc-950/75 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-5xl items-center gap-5 px-4 text-sm sm:px-6">
          <a href="#top" className="font-semibold text-white">
            {profile.initials}
          </a>
          <div className="hidden gap-5 text-zinc-400 sm:flex">
            {(["about", "learning", "projects", "next", "contact"] as const).map((k) => (
              <a key={k} href={`#${k}`} className="transition hover:text-white">
                {c.nav[k]}
              </a>
            ))}
          </div>
          <a
            href={c.switchHref}
            className="ml-auto rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-zinc-300 transition hover:border-violet-400 hover:text-white"
            aria-label={lang === "ru" ? "Switch to English" : "Переключить на русский"}
          >
            {c.switchTo}
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-10 pb-10 pt-16 sm:pt-24 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {c.available}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              <Txt>{c.name}</Txt>
            </h1>
            <p className="mt-3 text-lg text-violet-300 sm:text-xl">
              {c.role} · <Txt>{c.location}</Txt>
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">{c.intro}</p>
            <div className="mt-8">
              <ContactLinks lang={lang} />
            </div>
          </div>
          <div className="order-first md:order-none">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt=""
                width={176}
                height={176}
                priority
                className="h-32 w-32 rounded-full object-cover ring-4 ring-violet-500/30 sm:h-44 sm:w-44"
              />
            ) : (
              <div className="grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-emerald-400 text-4xl font-semibold text-white ring-4 ring-violet-500/20 sm:h-44 sm:w-44 sm:text-5xl">
                {profile.initials}
              </div>
            )}
          </div>
        </section>

        {/* About + interests */}
        <Section id="about" title={c.aboutTitle}>
          <p className="max-w-3xl text-lg leading-relaxed text-zinc-300">
            <Txt>{c.aboutText}</Txt>
          </p>
          <h3 className="mb-4 mt-10 text-sm font-medium uppercase tracking-wider text-zinc-500">{c.interestsTitle}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {c.interests.map((it) => (
              <div key={it.title} className={`${card} p-5`}>
                <div className="mb-2 text-2xl">{it.icon}</div>
                <div className="font-medium text-white">{it.title}</div>
                <p className="mt-1 text-[15px] leading-relaxed text-zinc-400">
                  <Txt>{it.text}</Txt>
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Learning */}
        <Section id="learning" title={c.learningTitle}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`${card} p-5`}>
              <div className="text-sm text-zinc-500">{c.studyLabel}</div>
              <div className="mt-1 text-white">
                <Txt>{c.study}</Txt>
              </div>
            </div>
            <div className={`${card} p-5`}>
              <div className="text-sm text-zinc-500">{c.coursesLabel}</div>
              <div className="mt-1 text-white">
                <Txt>{c.courses}</Txt>
              </div>
            </div>
          </div>
          <p className="mt-8 max-w-3xl leading-relaxed text-zinc-300">{c.learningText}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {c.skills.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-zinc-300">
                <span className="text-emerald-400">✓</span>
                {s}
              </li>
            ))}
          </ul>

          <h3 className="mb-4 mt-12 text-xl font-semibold text-white">{c.aiTitle}</h3>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.aiSteps.map((s, i) => (
              <li key={s.title} className={`${card} p-5`}>
                <div className="font-mono text-sm text-violet-400">0{i + 1}</div>
                <div className="mt-2 font-medium text-white">{s.title}</div>
                <p className="mt-1 text-[15px] leading-relaxed text-zinc-400">{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* Projects */}
        <Section id="projects" title={c.projectsTitle}>
          <p className="-mt-4 mb-8 text-zinc-400">{c.projectsLead}</p>
          <div className="space-y-6">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} p={p} lang={lang} i={i} />
            ))}
          </div>
        </Section>

        {/* What next */}
        <Section id="next" title={c.nextTitle}>
          <p className="-mt-4 mb-8 text-zinc-400">{c.nextLead}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {c.nextItems.map((n) => (
              <div key={n.title} className={`${card} p-5`}>
                <div className="font-medium text-white">{n.title}</div>
                <p className="mt-1 text-[15px] leading-relaxed text-zinc-400">{n.text}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title={c.contactTitle}>
          <div className={`${card} bg-gradient-to-br from-violet-500/10 to-emerald-400/5 p-6 sm:p-8`}>
            <p className="mb-6 text-lg text-zinc-300">{c.contactText}</p>
            <ContactLinks lang={lang} />
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{c.builtWith}</p>
          <div className="flex gap-4">
            {hasPlaceholders && <span className="text-amber-300/80">{c.placeholderNote}</span>}
            <a href="https://github.com/daakhmetov/about-me" className="hover:text-white">
              {c.source} ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
