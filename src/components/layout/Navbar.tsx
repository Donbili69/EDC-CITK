"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { joinAction, mainNav, visibleItems, type NavItem } from "@/lib/config/navigation";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { MobileMenu } from "@/components/layout/MobileMenu";

function routePath(href: string): string {
  return href.split(/[?#]/, 1)[0] ?? "/";
}

function isCurrentPage(href: string, pathname: string): boolean {
  return !href.includes("?") && !href.includes("#") && routePath(href) === pathname;
}

export function Navbar() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openAtPathname, setOpenAtPathname] = useState<string | null>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const visibleNav = visibleItems(mainNav);
  const mobileOpen = openAtPathname === pathname;

  const closeMobileMenu = useCallback(() => {
    setOpenAtPathname(null);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="container-page flex h-16 items-center justify-between">
        <Link
          href="/"
          aria-current={isCurrentPage("/", pathname) ? "page" : undefined}
          className="font-display text-display-md font-medium tracking-tight"
        >
          EDC CITK
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {visibleNav.map((item: NavItem) =>
            item.children ? (
              <NavDropdown
                key={item.label}
                item={item}
                open={openDropdown === item.label}
                onToggle={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                onClose={() => setOpenDropdown(null)}
              />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrentPage(item.href, pathname) ? "page" : undefined}
                className={`flex min-h-11 items-center border-b-2 text-small transition-colors ${
                  routePath(item.href) === pathname
                    ? "border-signal text-ink"
                    : "border-transparent text-ink-600 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {joinAction.enabled && (
          <div className="hidden md:block">
            <Button href={joinAction.href} variant="primary" className="py-2 text-micro">
              {joinAction.label}
            </Button>
          </div>
        )}

        <button
          ref={hamburgerRef}
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setOpenAtPathname(mobileOpen ? null : pathname)}
          className="flex h-11 w-11 items-center justify-center md:hidden"
        >
          <div className="flex flex-col gap-1.5" aria-hidden="true">
            <span
              className={`block h-[1.5px] w-6 bg-ink transition-transform ${
                mobileOpen ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-ink transition-opacity ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 bg-ink transition-transform ${
                mobileOpen ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      <div id="mobile-navigation" className="md:hidden">
        <MobileMenu
          items={visibleNav}
          joinAction={joinAction}
          open={mobileOpen}
          onClose={closeMobileMenu}
          hamburgerRef={hamburgerRef}
        />
      </div>
    </header>
  );
}
