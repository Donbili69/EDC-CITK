import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { EventSummary } from "@/lib/types";
import { siteConfig } from "@/lib/config/site";
import { formatDate } from "@/lib/utils/format";
import { isRouteEnabled } from "@/lib/config/navigation";

interface HeroProps {
  headline: string;
  intro: string;
  nextEvent?: Pick<EventSummary, "slug" | "title" | "date">;
}

export function Hero({ headline, intro, nextEvent }: HeroProps) {
  return (
    <section className="border-b border-line">
      <div className="container-page grid grid-cols-1 gap-12 py-16 md:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)] md:items-center md:gap-16 md:py-24">
        <div>
          <p className="text-small text-ink-600">{siteConfig.name}</p>
          <h1 className="mt-4 max-w-[22ch] break-words text-display-lg font-medium md:text-display-xl">
            {headline}
          </h1>
          <p className="mt-5 max-w-prose text-body text-ink-600">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/events" variant="primary">
              Explore events
            </Button>
            {isRouteEnabled("/connect/collaborate") && (
              <Button href="/connect/collaborate" variant="secondary">
                Collaborate with us
              </Button>
            )}
          </div>
        </div>

        <div className="hidden md:block">
          <h2 className="mb-3 text-small font-medium">At a glance</h2>
          <dl className="border-t border-line text-small">
            <div className="border-b border-line py-4">
              <dt className="text-ink-400">Established</dt>
              <dd className="mt-1 font-medium">{formatDate(siteConfig.established)}</dd>
            </div>
            <div className="border-b border-line py-4">
              <dt className="text-ink-400">Institute</dt>
              <dd className="mt-1 font-medium">{siteConfig.institute}</dd>
            </div>
            {nextEvent && (
              <div className="border-b border-line py-4">
                <dt className="text-ink-400">Next event</dt>
                <dd className="mt-1 font-medium">
                  <Link className="underline underline-offset-4" href={`/events/${nextEvent.slug}`}>
                    {nextEvent.title}
                  </Link>
                </dd>
                <dd className="mt-1 text-ink-600">{formatDate(nextEvent.date)}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
