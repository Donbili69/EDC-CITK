import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { formatDate } from "@/lib/utils/format";
import { footerGroups, visibleItems } from "@/lib/config/navigation";

export function Footer() {
  return (
    <footer className="border-t border-on-panel/15 bg-panel text-on-panel">
      <div className="container-page grid grid-cols-2 gap-8 py-14 md:grid-cols-4">
        <div className="col-span-2 md:col-span-1">
          <div className="font-display text-display-md font-medium">EDC CITK</div>
          <p className="mt-3 max-w-[32ch] text-small text-on-panel/60">
            {siteConfig.fullName}, {siteConfig.institute}. Established{" "}
            {formatDate(siteConfig.established)}.
          </p>
        </div>

        {footerGroups.map((group) => {
          const items = visibleItems(group.items);
          if (items.length === 0) return null;

          return (
            <div key={group.title}>
              <div className="text-micro uppercase tracking-wide text-on-panel/80">
                {group.title}
              </div>
              <ul className="mt-3 flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-small text-on-panel/80 hover:text-on-panel"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="border-t border-on-panel/15">
        <div className="container-page flex flex-col gap-2 py-5 text-micro text-on-panel/80 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} EDC CITK. All rights reserved.</span>
          <span>Built by the EDC CITK developer team.</span>
        </div>
      </div>
    </footer>
  );
}
