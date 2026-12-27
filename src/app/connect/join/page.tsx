import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { FormShell } from "@/components/sections/FormShell";
import { getConnectOption } from "@/lib/api/connect";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Join EDC",
  description: "Learn how to express interest in joining EDC CITK.",
  alternates: { canonical: "/connect/join" },
  openGraph: {
    title: "Join EDC",
    description: "Learn how to express interest in joining EDC CITK.",
    url: "/connect/join",
  },
};

export default async function JoinPage() {
  requireRoute("/connect/join");
  const option = await getConnectOption("join");
  if (!option) notFound();

  return (
    <article>
      <PageHeader title={option.title} intro={option.audience} />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Connect", href: "/connect" },
            { label: option.title, href: "/connect/join" },
          ]}
        />
        <div className="mt-8">
          <FormShell kind="join" />
        </div>
      </div>
    </article>
  );
}
