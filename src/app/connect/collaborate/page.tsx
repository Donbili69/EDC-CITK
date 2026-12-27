import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { FormShell } from "@/components/sections/FormShell";
import { getConnectOption } from "@/lib/api/connect";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Collaborate",
  description: "Explore collaboration with EDC CITK.",
  alternates: { canonical: "/connect/collaborate" },
  openGraph: {
    title: "Collaborate",
    description: "Explore collaboration with EDC CITK.",
    url: "/connect/collaborate",
  },
};

export default async function CollaboratePage() {
  requireRoute("/connect/collaborate");
  const option = await getConnectOption("collaborate");
  if (!option) notFound();

  return (
    <article>
      <PageHeader title={option.title} intro={option.audience} />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Connect", href: "/connect" },
            { label: option.title, href: "/connect/collaborate" },
          ]}
        />
        <div className="mt-8">
          <FormShell kind="collaborate" />
        </div>
      </div>
    </article>
  );
}
