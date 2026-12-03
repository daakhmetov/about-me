import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { SectionNav } from "./section-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = [
    { href: "#work", label: dict.nav.work },
    { href: "#process", label: dict.nav.process },
    { href: "#background", label: dict.nav.background },
    { href: "#next", label: dict.nav.next },
    { href: "#contact", label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <a href="#top" className="mr-auto rounded-sm font-display text-lg font-semibold tracking-tight">
          {dict.hero.name}
        </a>
        <SectionNav links={links} label={dict.a11y.mainNav} />
        <LanguageSwitcher current={locale} label={dict.a11y.language} className="hidden sm:block" />
        <ThemeToggle label={dict.a11y.themeToggle} />
        <MobileMenu
          links={links}
          labels={{ open: dict.a11y.openMenu, close: dict.a11y.closeMenu, nav: dict.a11y.mainNav }}
        >
          <LanguageSwitcher current={locale} label={dict.a11y.language} />
        </MobileMenu>
      </div>
    </header>
  );
}
