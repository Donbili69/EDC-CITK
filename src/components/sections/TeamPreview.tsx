import type { Member } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { MediaImage } from "@/components/ui/MediaImage";
import { Section } from "@/components/ui/Section";
import { isRouteEnabled } from "@/lib/config/navigation";

export function TeamPreview({ members }: { members: Member[] }) {
  const teamEnabled = isRouteEnabled("/team");

  return (
    <Section>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-display-md font-medium">Core team</h2>
          {teamEnabled && (
            <Button href="/team" variant="ghost" className="hidden px-0 md:inline-flex">
              Meet the full team
            </Button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-5">
          {members.map((member) => (
            <div key={member.id}>
              <div className="w-20">
                <MediaImage src={member.photo} alt="" aspect="1/1" />
              </div>
              <div className="mt-3 text-small font-medium">{member.name}</div>
              <div className="text-micro text-ink-600">{member.role}</div>
            </div>
          ))}
        </div>

        {teamEnabled && (
          <Button href="/team" variant="ghost" className="mt-6 w-full md:hidden">
            Meet the full team
          </Button>
        )}
      </div>
    </Section>
  );
}

export function FinalCta() {
  const joinEnabled = isRouteEnabled("/connect/join");
  const contactEnabled = isRouteEnabled("/connect/contact");

  if (!joinEnabled && !contactEnabled) return null;

  return (
    <section className="border-t border-line py-16 md:py-20">
      <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-display-md font-medium">Get involved</h2>
          <p className="mt-2 max-w-prose text-small text-ink-600">
            Join the club, collaborate with us, or invite us to your campus.
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          {joinEnabled && (
            <Button href="/connect/join" variant="primary">
              Join EDC
            </Button>
          )}
          {contactEnabled && (
            <Button href="/connect/contact" variant="secondary">
              Contact us
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
