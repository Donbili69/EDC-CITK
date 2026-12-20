import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  eyebrow?: string;
  intro?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({ title, eyebrow, intro, meta, actions }: PageHeaderProps) {
  return (
    <header className="border-b border-line">
      <div className="container-page py-16 md:py-24">
        {eyebrow && <p className="text-small text-ink-600">{eyebrow}</p>}
        <h1 className="mt-2 max-w-[22ch] break-words text-display-lg font-medium md:text-display-xl">
          {title}
        </h1>
        {intro && <div className="mt-5 max-w-prose text-ink-600">{intro}</div>}
        {meta && <div className="mt-4 text-small text-ink-600">{meta}</div>}
        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </header>
  );
}
