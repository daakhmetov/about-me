import { localeLabels, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Plain links to /ru, /en and /kk, each labelled in its own language. */
export function LanguageSwitcher({ current, label, className }: { current: Locale; label: string; className?: string }) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-1">
        {locales.map((l) => (
          <li key={l}>
            <a
              href={`/${l}`}
              hrefLang={l}
              lang={l}
              aria-current={l === current ? "page" : undefined}
              title={localeLabels[l].name}
              className={cn(
                "grid min-h-11 min-w-11 place-items-center rounded-full px-2 text-sm font-medium transition-colors",
                l === current
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <span aria-hidden="true">{localeLabels[l].short}</span>
              <span className="sr-only">{localeLabels[l].name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
