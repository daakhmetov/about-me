"use client";

import { ArrowUpRight, Code2 } from "lucide-react";
import { useId, useSyncExternalStore } from "react";
import type { Project, ProjectId } from "@/content/projects";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/utils";
import { DemoVideo } from "./demo-video";
import { ButtonLink } from "./ui/button-link";

type ShowcaseProps = {
  projects: Project[];
  copy: Dictionary["work"];
  a11y: Dictionary["a11y"];
};

/**
 * One project at a time on a large "stage". The picker is a native radio group,
 * so arrow keys, Tab and screen readers work without extra code. The choice is
 * kept in the URL (?project=gymlog) so a shared link opens the same project.
 */
export function ProjectShowcase({ projects, copy, a11y }: ShowcaseProps) {
  const name = useId();
  const fromUrl = useSyncExternalStore(subscribeToUrl, readProjectParam, () => null);
  const selected: ProjectId = projects.some((p) => p.id === fromUrl) ? (fromUrl as ProjectId) : projects[0].id;

  function choose(id: ProjectId) {
    const url = new URL(location.href);
    url.searchParams.set("project", id);
    history.replaceState(null, "", url);
    window.dispatchEvent(new Event(URL_CHANGE));
  }

  const project = projects.find((p) => p.id === selected) ?? projects[0];
  const text = copy.projects[project.id];

  return (
    <div>
      <fieldset>
        <legend className="sr-only">{copy.pickerLabel}</legend>
        <div className="inline-flex flex-wrap gap-1 rounded-full border border-border bg-card p-1">
          {projects.map((p) => (
            <label
              key={p.id}
              className={cn(
                "relative inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                p.id === selected ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <input
                type="radio"
                name={name}
                value={p.id}
                checked={p.id === selected}
                onChange={() => choose(p.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn("size-2 rounded-full", p.id === selected ? "bg-sun" : "bg-muted-foreground/40")}
              />
              {p.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div
        key={project.id}
        className="mt-8 grid items-center gap-10 rounded-2xl border border-border bg-card p-5 motion-safe:animate-[enter_400ms_var(--ease-out-soft)] sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14 lg:p-12"
      >
        <DeviceFrame project={project}>
          <DemoVideo
            video={project.video}
            label={`${project.name}: ${copy.demoAlt}`}
            labels={{ pause: a11y.pauseDemo, play: a11y.playDemo }}
          />
        </DeviceFrame>

        <div className="min-w-0">
          <p className="text-sm font-medium text-primary">{text.tagline}</p>
          <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-4 text-base text-card-foreground">{text.summary}</p>
          <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
            {text.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-muted-foreground" />
                {h}
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-4 border-t border-border pt-6 text-sm">
            <div>
              <dt className="font-medium">{copy.learnedLabel}</dt>
              <dd className="mt-1 text-muted-foreground">{text.learned}</dd>
            </div>
            <div>
              <dt className="font-medium">{copy.stackLabel}</dt>
              <dd className="mt-1 text-muted-foreground">{project.stack.join(", ")}</dd>
            </div>
          </dl>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={project.live} newTabLabel={a11y.newTab}>
              {copy.open} <ArrowUpRight aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={project.repo} variant="outline" newTabLabel={a11y.newTab}>
              <Code2 aria-hidden="true" /> {copy.code}
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

const URL_CHANGE = "project-change";

function subscribeToUrl(onChange: () => void) {
  window.addEventListener(URL_CHANGE, onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener(URL_CHANGE, onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function readProjectParam() {
  return new URLSearchParams(location.search).get("project");
}

function DeviceFrame({ project, children }: { project: Project; children: React.ReactNode }) {
  if (project.frame === "phone") {
    return (
      <div className="mx-auto w-full max-w-[17rem] rounded-[2.25rem] bg-frame p-2.5 shadow-2xl shadow-black/20">
        <div className="overflow-hidden rounded-[1.75rem]">{children}</div>
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-xl bg-frame shadow-2xl shadow-black/20">
      <div aria-hidden="true" className="flex items-center gap-1.5 px-3 py-2.5">
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="size-2.5 rounded-full bg-white/25" />
        <span className="size-2.5 rounded-full bg-white/25" />
      </div>
      {children}
    </div>
  );
}
