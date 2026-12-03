import { Github, Mail, Send } from "lucide-react";
import Image from "next/image";
import { profile } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ButtonLink } from "./ui/button-link";

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero, a11y } = dict;
  const initials = hero.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <section aria-labelledby="hero-title" className="grid gap-10 pt-12 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
      <div className="motion-safe:animate-enter">
        <p className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <span aria-hidden="true" className="size-2 rounded-full bg-sun motion-safe:animate-pulse-dot" />
          {hero.status}
        </p>
        <h1 id="hero-title" className="mt-5 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {hero.name}
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg text-muted-foreground sm:text-xl sm:leading-relaxed">{hero.lead}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={profile.telegram} newTabLabel={a11y.newTab}>
            <Send aria-hidden="true" /> {hero.telegram}
          </ButtonLink>
          <ButtonLink href={profile.github} variant="outline" newTabLabel={a11y.newTab}>
            <Github aria-hidden="true" /> {hero.github}
          </ButtonLink>
          <ButtonLink href={`mailto:${profile.email}`} variant="ghost">
            <Mail aria-hidden="true" /> {profile.email}
          </ButtonLink>
        </div>
      </div>

      <div className="flex flex-row items-start gap-6 sm:items-end sm:gap-8 lg:flex-col lg:items-stretch motion-safe:animate-[enter_700ms_var(--ease-out-soft)_150ms_both]">
        <Portrait initials={initials} />
        <dl className="grid min-w-0 gap-4 text-sm sm:min-w-64">
          {hero.facts.map((f) => (
            <div key={f.label} className="border-l-2 border-sun pl-3">
              <dt className="text-muted-foreground">{f.label}</dt>
              <dd className="font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Shows /public/me.jpg when profile.photo is set, otherwise a monogram. */
function Portrait({ initials }: { initials: string }) {
  if (profile.photo) {
    return (
      <Image
        src={profile.photo}
        alt=""
        width={256}
        height={256}
        preload
        className="size-24 shrink-0 rounded-2xl object-cover sm:size-48 lg:size-64"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-2xl bg-primary text-primary-foreground sm:size-48 lg:size-64"
    >
      <span className="font-display text-2xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">{initials}</span>
      <span className="absolute -right-4 -bottom-4 size-12 rounded-full bg-sun sm:-right-6 sm:-bottom-6 sm:size-24 lg:size-32" />
    </div>
  );
}
