import Link from "next/link";
import type { AcademicYear, Member, Module, TeamTier } from "@/lib/types";
import { AcademicYearSwitcher } from "@/components/sections/AcademicYearSwitcher";
import { MemberCard } from "@/components/sections/MemberCard";
import { Section } from "@/components/ui/Section";

interface TeamExplorerProps {
  years: AcademicYear[];
  modules: Module[];
  members: Member[];
  selectedYear: string;
  selectedModule: string;
  profileEnabled: boolean;
}

function MemberBand({
  id,
  title,
  members,
  modules,
  profileEnabled,
  featured = false,
}: {
  id: string;
  title: string;
  members: Member[];
  modules: Module[];
  profileEnabled: boolean;
  featured?: boolean;
}) {
  if (members.length === 0) return null;

  return (
    <Section id={id} title={title} layout="split" className="border-t border-line">
      <ul className={`grid gap-4 ${featured ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {members.map((member) => (
          <li key={member.id}>
            <MemberCard
              member={member}
              moduleName={modules.find((module) => module.slug === member.moduleSlug)?.name}
              profileEnabled={profileEnabled}
              featured={featured}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function belongsToTier(member: Member, tier: TeamTier): boolean {
  return member.tier === tier;
}

export function TeamExplorer({
  years,
  modules,
  members,
  selectedYear,
  selectedModule,
  profileEnabled,
}: TeamExplorerProps) {
  const faculty = members.filter((member) => belongsToTier(member, "faculty-mentor"));
  const advisors = members.filter((member) => belongsToTier(member, "advisor"));
  const chiefs = members.filter((member) => belongsToTier(member, "chief"));
  const conveners = members.filter(
    (member) =>
      belongsToTier(member, "convener") &&
      (!selectedModule || member.moduleSlug === selectedModule),
  );
  const teamMembers = members.filter(
    (member) =>
      (belongsToTier(member, "incharge") || belongsToTier(member, "coordinator")) &&
      (!selectedModule || member.moduleSlug === selectedModule),
  );

  return (
    <>
      <section className="container-page border-b border-line py-8">
        <h2 className="text-small font-medium">Academic year</h2>
        <div className="mt-3">
          <AcademicYearSwitcher
            years={years}
            selectedYear={selectedYear}
            moduleSlug={selectedModule}
          />
        </div>
        <h2 className="mt-8 text-small font-medium">Module</h2>
        <nav aria-label="Filter team by module" className="mt-3 flex flex-wrap gap-2">
          <Link
            href={{ pathname: "/team", query: { year: selectedYear } }}
            aria-current={selectedModule === "" ? "page" : undefined}
            className={`inline-flex min-h-11 items-center border px-3 text-small ${
              selectedModule === "" ? "border-signal text-ink" : "border-line text-ink-600"
            }`}
          >
            All modules
          </Link>
          {modules.map((module) => (
            <Link
              key={module.slug}
              href={{
                pathname: "/team",
                query: { year: selectedYear, module: module.slug },
              }}
              aria-current={selectedModule === module.slug ? "page" : undefined}
              className={`inline-flex min-h-11 items-center border px-3 text-small ${
                selectedModule === module.slug
                  ? "border-signal text-ink"
                  : "border-line text-ink-600"
              }`}
            >
              {module.name}
            </Link>
          ))}
        </nav>
      </section>

      {members.length === 0 ? (
        <p className="container-page py-16 text-ink-600" role="status">
          No team members are listed for this academic year.
        </p>
      ) : (
        <>
          <MemberBand
            id="faculty-mentors"
            title="Faculty mentors"
            members={faculty}
            modules={modules}
            profileEnabled={profileEnabled}
          />
          <MemberBand
            id="advisors"
            title="Club advisors"
            members={advisors}
            modules={modules}
            profileEnabled={profileEnabled}
          />
          <MemberBand
            id="chief-conveners"
            title="Chief and assistant chief conveners"
            members={chiefs}
            modules={modules}
            profileEnabled={profileEnabled}
            featured
          />
          <MemberBand
            id="conveners"
            title="Conveners"
            members={conveners}
            modules={modules}
            profileEnabled={profileEnabled}
          />
          <Section
            id="teams"
            title="In-charges and coordinators"
            layout="split"
            className="border-t border-line"
          >
            {teamMembers.length === 0 ? (
              <p className="text-ink-600" role="status">
                No team members match this module.
              </p>
            ) : (
              <div className="space-y-8">
                {modules.map((module) => {
                  const moduleMembers = teamMembers.filter(
                    (member) => member.moduleSlug === module.slug,
                  );
                  if (moduleMembers.length === 0) return null;

                  return (
                    <section key={module.slug}>
                      <h3 className="mb-4 text-body font-medium">{module.name}</h3>
                      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {moduleMembers.map((member) => (
                          <li key={member.id}>
                            <MemberCard
                              member={member}
                              moduleName={module.name}
                              profileEnabled={profileEnabled}
                            />
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
            )}
          </Section>
        </>
      )}
    </>
  );
}
