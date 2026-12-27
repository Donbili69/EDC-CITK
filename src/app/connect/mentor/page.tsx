import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { FormShell } from "@/components/sections/FormShell";
import { getConnectOption } from "@/lib/api/connect";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Become a mentor",
  description: "Register interest in mentoring or advising EDC CITK.",
  alternates: { canonical: "/connect/mentor" },
  openGraph: {
    title: "Become a mentor",
    description: "Register interest in mentoring or advising EDC CITK.",
    url: "/connect/mentor",
  },
};

export default async function MentorPage() {
  requireRoute("/connect/mentor");
  const option = await getConnectOption("mentor");
  if (!option) notFound();

  return (
    <article>
      <PageHeader title={option.title} intro={option.audience} />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Connect", href: "/connect" },
            { label: option.title, href: "/connect/mentor" },
          ]}
        />
        <div className="mt-8">
          <FormShell kind="mentor" />
        </div>
      </div>
    </article>
  );
}
