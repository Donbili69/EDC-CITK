"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/config/navigation";

interface NavDropdownProps {
  item: NavItem;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function routePath(href: string): string {
  return href.split(/[?#]/, 1)[0] ?? "/";
}

function isCurrentPage(href: string, pathname: string): boolean {
  return !href.includes("?") && !href.includes("#") && routePath(href) === pathname;
}

export function NavDropdown({ item, open, onToggle, onClose }: NavDropdownProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = `nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const children = item.children ?? [];
  const active = children.some((child) => routePath(child.href) === pathname);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        buttonRef.current?.focus();
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocusIn);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [open, onClose]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className={`flex min-h-11 items-center border-b-2 px-0 text-small transition-colors ${
          active ? "border-signal text-ink" : "border-transparent text-ink-600 hover:text-ink"
        }`}
      >
        {item.label}
      </button>
      {open && (
        <div
          id={panelId}
          className="absolute left-0 top-full min-w-60 border border-line bg-paper py-2"
        >
          {children.map((child) => {
            const childActive = routePath(child.href) === pathname;
            return (
              <Link
                key={child.href}
                href={child.href}
                onClick={onClose}
                aria-current={isCurrentPage(child.href, pathname) ? "page" : undefined}
                className={`flex min-h-11 items-center px-4 py-2 text-small ${
                  childActive ? "text-ink" : "text-ink-600 hover:bg-paper-dim hover:text-ink"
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
