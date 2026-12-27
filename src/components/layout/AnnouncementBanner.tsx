"use client";

import Link from "next/link";
import { useCallback, useState, useSyncExternalStore } from "react";
import type { Announcement } from "@/lib/types";

interface AnnouncementBannerProps {
  announcements: Announcement[];
}

function isActive(announcement: Announcement, now: number): boolean {
  return (
    new Date(announcement.startsAt).getTime() <= now &&
    new Date(announcement.endsAt).getTime() >= now
  );
}

function storageKey(id: string): string {
  return `edc-dismissed-announcement:${id}`;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener("edc-announcement-state-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("edc-announcement-state-change", callback);
  };
}

export function AnnouncementBanner({ announcements }: AnnouncementBannerProps) {
  const [dismissedLocally, setDismissedLocally] = useState<string | null>(null);
  const getSnapshot = useCallback(() => {
    const activeAnnouncements = announcements.filter((item) => isActive(item, Date.now()));
    try {
      for (const item of activeAnnouncements) {
        if (window.localStorage.getItem(storageKey(item.id)) !== "true") return item.id;
      }
    } catch (error) {
      console.error("Unable to read dismissed announcement state.", error);
      return activeAnnouncements[0]?.id ?? null;
    }
    return null;
  }, [announcements]);
  const announcementId = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const announcement =
    announcementId === dismissedLocally
      ? null
      : (announcements.find((item) => item.id === announcementId) ?? null);

  function dismissAnnouncement() {
    if (!announcement) return;
    setDismissedLocally(announcement.id);
    try {
      window.localStorage.setItem(storageKey(announcement.id), "true");
    } catch (error) {
      console.error("Unable to save dismissed announcement state.", error);
    }
    window.dispatchEvent(new Event("edc-announcement-state-change"));
  }

  if (!announcement) return null;

  return (
    <aside role="region" aria-label="Announcement" className="border-b border-line bg-paper-dim">
      <div className="container-page flex flex-wrap items-center justify-between gap-3 py-2">
        <p className="min-w-0 flex-1 text-small">
          {announcement.href?.startsWith("/") && !announcement.href.startsWith("//") ? (
            <Link
              href={announcement.href}
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              {announcement.message}
            </Link>
          ) : announcement.href?.startsWith("https://") ? (
            <a
              href={announcement.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              {announcement.message}
            </a>
          ) : (
            announcement.message
          )}
        </p>
        <button
          type="button"
          onClick={dismissAnnouncement}
          aria-label="Dismiss announcement"
          className="min-h-11 min-w-11 text-small text-ink-600 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
        >
          Dismiss
        </button>
      </div>
    </aside>
  );
}
