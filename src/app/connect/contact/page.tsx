import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { FormShell } from "@/components/sections/FormShell";
import { getConnectOption } from "@/lib/api/connect";
import { requireRoute } from "@/lib/config/route-guard";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact EDC CITK for general questions and communication.",
  alternates: { canonical: "/connect/contact" },
  openGraph: {
    title: "Contact",
    description: "Contact EDC CITK for general questions and communication.",
    url: "/connect/contact",
  },
};

export default async function ContactPage() {
  requireRoute("/connect/contact");
  const option = await getConnectOption("contact");
  if (!option) notFound();

  return (
    <article>
      <PageHeader title={option.title} intro={option.audience} />
      <div className="container-page py-8">
        <Breadcrumbs
          items={[
            { label: "Connect", href: "/connect" },
            { label: option.title, href: "/connect/contact" },
          ]}
        />
        <div className="mt-8">
          <FormShell kind="contact" />
        </div>
      </div>
    </article>
  );
}
