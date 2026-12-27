import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { isRouteEnabled } from "@/lib/config/navigation";

interface HomeIntroductionProps {
  intro: string;
}

export function HomeIntroduction({ intro }: HomeIntroductionProps) {
  return (
    <Section title="About EDC CITK">
      <p className="max-w-prose text-body text-ink-600">{intro}</p>
      {isRouteEnabled("/about") && (
        <Button href="/about" variant="ghost" className="mt-6 px-0">
          Learn about EDC CITK
        </Button>
      )}
    </Section>
  );
}
