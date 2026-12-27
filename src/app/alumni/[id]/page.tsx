import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAlumni, getAlumniById } from "@/lib/api/alumni";
import { requireRoute } from "@/lib/config/route-guard";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const alumni = await getAlumni();
  return alumni.map((profile) => ({ id: profile.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const profile = await getAlumniById(id);
  if (!profile) return { title: "Alumni profile not found" };

  const description = `${profile.currentPosition} at ${profile.organization}. Class of ${profile.graduationYear}.`;
  return {
    title: profile.name,
    description,
    alternates: { canonical: `/alumni/${profile.id}` },
    openGraph: { title: profile.name, description, url: `/alumni/${profile.id}` },
  };
}

export default async function AlumniProfilePage({ params }: Props) {
  requireRoute("/alumni/[id]");
  const { id } = await params;
  const profile = await getAlumniById(id);
  if (!profile) notFound();

  return (
    <article>
      <PageHeader title={profile.name} eyebrow="Alumni profile" />
      <div className="container-page py-8 md:py-12">
        <Breadcrumbs
          items={[
            { label: "Alumni", href: "/alumni" },
            { label: profile.name, href: `/alumni/${profile.id}` },
          ]}
        />
        <dl className="mt-8 grid gap-6 border-y border-line py-6 sm:grid-cols-2">
          <div>
            <dt className="text-micro text-ink-600">Graduation year</dt>
            <dd className="mt-1 font-medium">{profile.graduationYear}</dd>
          </div>
          <div>
            <dt className="text-micro text-ink-600">Department</dt>
            <dd className="mt-1 font-medium">{profile.department}</dd>
          </div>
          <div>
            <dt className="text-micro text-ink-600">EDC role and tenure</dt>
            <dd className="mt-1 font-medium">{profile.edcRole}</dd>
          </div>
          <div>
            <dt className="text-micro text-ink-600">Current position</dt>
            <dd className="mt-1 font-medium">{profile.currentPosition}</dd>
          </div>
          <div>
            <dt className="text-micro text-ink-600">Organization</dt>
            <dd className="mt-1 font-medium">{profile.organization}</dd>
          </div>
          {profile.linkedin && (
            <div>
              <dt className="text-micro text-ink-600">Professional profile</dt>
              <dd className="mt-1">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-signal underline underline-offset-4"
                >
                  LinkedIn
                </a>
              </dd>
            </div>
          )}
        </dl>
        {profile.message && (
          <section className="mt-8 max-w-prose border-l-2 border-signal pl-5">
            <h2 className="text-display-md font-medium">Alumni message</h2>
            <p className="mt-3 text-ink-600">{profile.message}</p>
          </section>
        )}
      </div>
    </article>
  );
}
