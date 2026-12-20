import type { ReactNode } from "react";

type SectionLayout = "stack" | "split";
type SectionTone = "default" | "panel";

interface SectionProps {
  id?: string;
  title?: string;
  intro?: string;
  layout?: SectionLayout;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
}

// Use split for sections where the heading stays left of the main content.
export function Section({
  id,
  title,
  intro,
  layout = "stack",
  tone = "default",
  className = "",
  children,
}: SectionProps) {
  const hasHeading = title !== undefined || intro !== undefined;
  const isSplit = layout === "split" && hasHeading;
  const sectionClasses = tone === "panel" ? "bg-panel text-on-panel" : "border-b border-line";
  const introClasses = tone === "panel" ? "text-on-panel" : "text-ink-600";

  return (
    <section
      id={id}
      className={`scroll-mt-24 ${sectionClasses} py-16 md:py-20 ${className}`.trim()}
    >
      <div
        className={`container-page ${isSplit ? "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10" : ""}`.trim()}
      >
        {hasHeading && (
          <div className={isSplit ? "self-start md:sticky md:top-24" : ""}>
            {title !== undefined && <h2 className="text-display-md font-medium">{title}</h2>}
            {intro !== undefined && <p className={`mt-3 max-w-prose ${introClasses}`}>{intro}</p>}
          </div>
        )}
        <div className={!isSplit && hasHeading ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}
