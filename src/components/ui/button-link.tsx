import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] [&_svg]:size-4 [&_svg]:shrink-0";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border border-border bg-card text-foreground hover:border-primary hover:text-primary",
  ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
} as const;

type ButtonLinkProps = React.ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  /** Opens in a new tab; the label passed here is read out to screen readers. */
  newTabLabel?: string;
};

/** A link styled as a button. Use it for navigation; use <button> for actions. */
export function ButtonLink({ className, variant = "primary", newTabLabel, children, ...props }: ButtonLinkProps) {
  const external = newTabLabel !== undefined;
  return (
    <a
      data-slot="button-link"
      className={cn(base, variants[variant], className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    >
      {children}
      {external && <span className="sr-only">({newTabLabel})</span>}
    </a>
  );
}
