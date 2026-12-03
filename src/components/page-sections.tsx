import { CreditCard, Database, Github, Mail, Send, Timer, Users } from "lucide-react";
import { profile, projects } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ProjectShowcase } from "./project-showcase";
import { Section } from "./section";
import { ButtonLink } from "./ui/button-link";

export function WorkSection({ dict }: { dict: Dictionary }) {
  return (
    <Section id="work" title={dict.work.title} lead={dict.work.lead}>
      <ProjectShowcase projects={projects} copy={dict.work} a11y={dict.a11y} />
    </Section>
  );
}

/** A real sequence, so it is an ordered list with numbers. */
export function ProcessSection({ dict }: { dict: Dictionary }) {
  const { process } = dict;
  return (
    <Section id="process" title={process.title} lead={process.lead}>
      <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((s, i) => (
          <li key={s.title} className="bg-background p-6">
            <span aria-hidden="true" className="font-display text-3xl font-semibold text-primary tabular-nums">
              {i + 1}
            </span>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-2xl text-sm text-muted-foreground">{process.note}</p>
    </Section>
  );
}

export function BackgroundSection({ dict }: { dict: Dictionary }) {
  const { background } = dict;
  return (
    <Section id="background" title={background.title}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <dl className="space-y-6">
          {background.education.map((e) => (
            <div key={e.label}>
              <dt className="text-sm text-muted-foreground">{e.label}</dt>
              <dd className="mt-1 text-base">{e.value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-sm text-muted-foreground">{background.outsideTitle}</dt>
            <dd className="mt-1 text-base">{background.outside}</dd>
          </div>
        </dl>
        <div>
          <h3 className="text-sm text-muted-foreground">{background.skillsTitle}</h3>
          <dl className="mt-3 divide-y divide-border border-y border-border">
            {background.skills.map((s) => (
              <div key={s.group} className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
                <dt className="font-medium">{s.group}</dt>
                <dd className="text-muted-foreground">{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

const nextIcons = [Database, CreditCard, Timer, Users];

export function NextSection({ dict }: { dict: Dictionary }) {
  const { next } = dict;
  return (
    <Section id="next" title={next.title} lead={next.lead}>
      <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {next.items.map((item, i) => {
          const Icon = nextIcons[i % nextIcons.length];
          return (
            <li key={item.title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-muted-foreground">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function ContactSection({ dict }: { dict: Dictionary }) {
  const { contact, a11y } = dict;
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 sm:py-24">
      <div className="rounded-2xl bg-foreground px-6 py-12 text-background sm:px-12 sm:py-16">
        <h2 id="contact-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {contact.title}
        </h2>
        <p className="mt-4 max-w-xl text-lg opacity-80">{contact.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={profile.telegram} newTabLabel={a11y.newTab} className="bg-sun text-sun-foreground hover:bg-sun/90">
            <Send aria-hidden="true" /> {contact.telegram} ({profile.telegramHandle})
          </ButtonLink>
          <ButtonLink
            href={`mailto:${profile.email}`}
            variant="outline"
            className="border-background/25 bg-transparent text-background hover:border-background hover:text-background"
          >
            <Mail aria-hidden="true" /> {contact.email}
          </ButtonLink>
          <ButtonLink
            href={profile.github}
            variant="outline"
            newTabLabel={a11y.newTab}
            className="border-background/25 bg-transparent text-background hover:border-background hover:text-background"
          >
            <Github aria-hidden="true" /> {contact.github}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
