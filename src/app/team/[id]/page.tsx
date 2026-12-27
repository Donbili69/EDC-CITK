import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MediaImage } from "@/components/ui/MediaImage";
import { getAcademicYears } from "@/lib/api/academic-years";
import { getMemberById, getModules, getTeam } from "@/lib/api/team";
import { requireRoute } from "@/lib/config/route-guard";
import { formatAcademicYear } from "@/lib/utils/format";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const years = await getAcademicYears();
  const teams = await Promise.all(years.map((year) => getTeam(year.id)));
  return teams.flat().map((member) => ({ id: member.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const member = await getMemberById(id);
  if (!member) return { title: "Team profile not found" };

  const description = `${member.role} for the ${formatAcademicYear(member.academicYear)} academic year.`;
  return {
    title: member.name,
    description,
    alternates: { canonical: `/team/${member.id}` },
    openGraph: { title: member.name, description, url: `/team/${member.id}` },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  requireRoute("/team/[id]");
  const { id } = await params;
  const [member, modules] = await Promise.all([getMemberById(id), getModules()]);
  if (!member) notFound();
  const moduleName = modules.find((module) => module.slug === member.moduleSlug)?.name;
  const linkedin = member.social?.linkedin ?? member.linkedin;

  return (
    <article className="container-page py-10 md:py-14">
      <Breadcrumbs
        items={[
          { label: "Team", href: "/team" },
          { label: member.name, href: `/team/${member.id}` },
        ]}
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_2fr] md:gap-12">
        <MediaImage
          src={member.photo}
          alt={member.name}
          aspect="3/4"
          className="max-w-sm"
          sizes="(min-width: 768px) 33vw, 100vw"
        />
        <div>
          <p className="text-small text-ink-600">{member.role}</p>
          <h1 className="mt-2 text-display-lg font-medium">{member.name}</h1>
          <dl className="mt-6 grid gap-4 border-y border-line py-5 sm:grid-cols-2">
            <div>
              <dt className="text-micro text-ink-600">Academic year</dt>
              <dd className="mt-1 font-medium">{formatAcademicYear(member.academicYear)}</dd>
            </div>
            {moduleName && (
              <div>
                <dt className="text-micro text-ink-600">Module</dt>
                <dd className="mt-1 font-medium">{moduleName}</dd>
              </div>
            )}
            {member.department && (
              <div>
                <dt className="text-micro text-ink-600">Department</dt>
                <dd className="mt-1 font-medium">{member.department}</dd>
              </div>
            )}
            {member.year && (
              <div>
                <dt className="text-micro text-ink-600">Year</dt>
                <dd className="mt-1 font-medium">{member.year}</dd>
              </div>
            )}
          </dl>
          {member.bio && <p className="mt-6 max-w-prose text-ink-600">{member.bio}</p>}
          {(linkedin || member.social?.instagram) && (
            <nav aria-label="Professional and social links" className="mt-6 flex flex-wrap gap-5">
              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 text-small text-signal underline underline-offset-4"
                >
                  LinkedIn
                </a>
              )}
              {member.social?.instagram && (
                <a
                  href={member.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 text-small text-signal underline underline-offset-4"
                >
                  Instagram
                </a>
              )}
            </nav>
          )}
          <Link
            href={`/team?year=${member.academicYear}`}
            className="mt-8 inline-flex min-h-11 items-center text-small text-signal underline underline-offset-4"
          >
            Back to this academic year&apos;s team
          </Link>
        </div>
      </div>
    </article>
  );
}
