import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { isRouteEnabled } from "@/lib/config/navigation";
import { requireRoute } from "@/lib/config/route-guard";
import { getConnectOptions } from "@/lib/api/connect";

export const metadata: Metadata = {
  title: "Connect",
  description: "Find ways to join, collaborate with, invite, or mentor EDC CITK.",
  alternates: { canonical: "/connect" },
  openGraph: {
    title: "Connect",
    description: "Find ways to join, collaborate with, invite, or mentor EDC CITK.",
    url: "/connect",
  },
};

export default async function ConnectPage() {
  requireRoute("/connect");
  const connectOptions = await getConnectOptions();

  return (
    <>
      <PageHeader title="Connect with EDC CITK" intro="Choose how you would like to connect." />
      <section className="container-page py-10 md:py-12">
        <h2 className="sr-only">Ways to connect</h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {connectOptions.map((option) => (
            <li key={option.href}>
              <Card className="h-full p-5">
                <h3 className="text-display-md font-medium">{option.title}</h3>
                <p className="mt-3 text-small text-ink-600">{option.audience}</p>
                {isRouteEnabled(option.href) && (
                  <Link
                    href={option.href}
                    className="mt-5 inline-flex min-h-11 items-center text-small text-signal underline underline-offset-4"
                  >
                    Continue
                  </Link>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
