import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { FormShell } from "@/components/sections/FormShell";
import { getConnectOption } from "@/lib/api/connect";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Invite EDC",
  description: "Invite EDC CITK to an event or workshop.",
  alternates: { canonical: "/connect/invite" },
  openGraph: {
    title: "Invite EDC",
    description: "Invite EDC CITK to an event or workshop.",
    url: "/connect/invite",
  },
};

export default async function InvitePage() {
  requireRoute("/connect/invite");
  const option = await getConnectOption("invite");
  if (!option) notFound();

  return (
    <article>
      <PageHeader title={option.title} intro={option.audience} />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Connect", href: "/connect" },
            { label: option.title, href: "/connect/invite" },
          ]}
        />
        <div className="mt-8">
          <FormShell kind="invite" />
        </div>
      </div>
    </article>
  );
}
