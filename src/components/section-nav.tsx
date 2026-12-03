"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Desktop section links; the section currently on screen is marked as current. */
export function SectionNav({ links, label }: { links: { href: string; label: string }[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav aria-label={label} className="hidden md:block">
      <ul className="flex items-center gap-1">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              aria-current={active === l.href ? "location" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-3 text-sm transition-colors",
                active === l.href ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className={cn("border-b-2 pb-0.5", active === l.href ? "border-sun" : "border-transparent")}>
                {l.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
