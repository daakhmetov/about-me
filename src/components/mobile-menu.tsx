"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";

type MobileMenuProps = {
  links: { href: string; label: string }[];
  labels: { open: string; close: string; nav: string };
  children?: React.ReactNode;
};

/**
 * Phone navigation in a native <dialog>: showModal() traps focus, Escape closes it,
 * and focus returns to the menu button afterwards.
 */
export function MobileMenu({ links, labels, children }: MobileMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={labels.open}
        aria-haspopup="dialog"
        className="grid size-11 place-items-center rounded-full text-foreground transition-colors hover:bg-accent md:hidden"
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>
      <dialog
        ref={dialog}
        aria-label={labels.nav}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-0 ml-auto h-dvh max-h-none w-[min(20rem,85vw)] max-w-none bg-card p-0 text-card-foreground shadow-xl backdrop:bg-black/50 open:flex open:flex-col motion-safe:open:animate-[enter_250ms_var(--ease-out-soft)]"
      >
        <div className="flex items-center justify-end p-3">
          <button
            type="button"
            onClick={close}
            aria-label={labels.close}
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-accent"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav aria-label={labels.nav} className="px-3">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={close}
                  className="flex min-h-12 items-center rounded-lg px-3 font-display text-xl font-semibold transition-colors hover:bg-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto border-t border-border p-4">{children}</div>
      </dialog>
    </>
  );
}
