"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import type { NavItem } from "@/lib/config/navigation";

interface MobileMenuProps {
  items: NavItem[];
  joinAction?: NavItem;
  open: boolean;
  onClose: () => void;
  hamburgerRef: RefObject<HTMLButtonElement | null>;
}

function routePath(href: string): string {
  return href.split(/[?#]/, 1)[0] ?? "/";
}

function isCurrentPage(href: string, pathname: string): boolean {
  return !href.includes("?") && !href.includes("#") && routePath(href) === pathname;
}

export function MobileMenu({ items, joinAction, open, onClose, hamburgerRef }: MobileMenuProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        hamburgerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const panelElements = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
      const focusable = [...(hamburgerRef.current ? [hamburgerRef.current] : []), ...panelElements];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [hamburgerRef, onClose, open]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      className="fixed inset-x-0 bottom-0 top-16 z-30 overflow-y-auto border-t border-line bg-paper"
    >
      <nav aria-label="Mobile navigation" className="container-page flex flex-col py-3">
        {items.map((item) => {
          const children = item.children ?? [];
          const panelId = `mobile-nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

          if (children.length > 0) {
            const expanded = openGroup === item.label;
            const active = children.some((child) => routePath(child.href) === pathname);

            return (
              <div key={item.label} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpenGroup(expanded ? null : item.label)}
                  className={`flex min-h-11 w-full items-center justify-between text-left text-body ${
                    active ? "text-ink" : "text-ink-600"
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-small">
                    {expanded ? "−" : "+"}
                  </span>
                </button>
                {expanded && (
                  <div id={panelId} className="pb-2">
                    {children.map((child) => {
                      const childActive = routePath(child.href) === pathname;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onClose}
                          aria-current={isCurrentPage(child.href, pathname) ? "page" : undefined}
                          className={`flex min-h-11 items-center pl-4 text-small ${
                            childActive ? "text-ink" : "text-ink-600"
                          }`}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          const active = routePath(item.href) === pathname;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isCurrentPage(item.href, pathname) ? "page" : undefined}
              className={`flex min-h-11 items-center border-b border-line text-body ${
                active ? "text-ink" : "text-ink-600"
              }`}
            >
              {item.label}
            </Link>
          );
        })}

        {joinAction?.enabled && (
          <Button href={joinAction.href} variant="primary" className="mt-3 w-full">
            {joinAction.label}
          </Button>
        )}
      </nav>
    </div>
  );
}
