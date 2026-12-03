import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  id: string;
  title: string;
  lead?: string;
};

/** A page section with an h2 that names it for screen readers. */
export function Section({ id, title, lead, className, children, ...props }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("border-t border-border py-16 sm:py-24", className)}
      {...props}
    >
      <div className="max-w-2xl">
        <h2 id={headingId} className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {lead && <p className="mt-3 text-lg text-muted-foreground">{lead}</p>}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}
