import Link from "next/link";
import { JsonLd } from "@/components/ui/JsonLd";
import { siteConfig } from "@/lib/config/site";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            item: new URL(item.href, siteConfig.url).toString(),
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-small text-ink-600">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => {
            const isCurrent = index === items.length - 1;

            return (
              <li key={`${item.href ?? item.label}-${index}`} className="flex items-center gap-2">
                {isCurrent ? (
                  <span aria-current="page" className="text-ink">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center underline transition-colors duration-150 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                )}
                {!isCurrent && <span aria-hidden="true">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
