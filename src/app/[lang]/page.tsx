import { notFound } from "next/navigation";
import { Hero } from "@/components/hero";
import {
  BackgroundSection,
  ContactSection,
  NextSection,
  ProcessSection,
  WorkSection,
} from "@/components/page-sections";
import { SiteHeader } from "@/components/site-header";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict} />
      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-4 outline-none sm:px-6">
        <div id="top" />
        <Hero dict={dict} />
        <WorkSection dict={dict} />
        <ProcessSection dict={dict} />
        <BackgroundSection dict={dict} />
        <NextSection dict={dict} />
        <ContactSection dict={dict} />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
          <p>{dict.footer.built}</p>
          <a href="https://github.com/daakhmetov/about-me" className="underline-offset-4 hover:text-foreground hover:underline">
            {dict.footer.source}
          </a>
        </div>
      </footer>
    </>
  );
}
