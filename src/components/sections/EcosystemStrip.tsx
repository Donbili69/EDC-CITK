import type { EcosystemNode } from "@/lib/types";
import { Section } from "@/components/ui/Section";

export function EcosystemStrip({ nodes }: { nodes: EcosystemNode[] }) {
  return (
    <Section title="The EDC ecosystem" tone="panel">
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-3">
        {nodes.map((node, index) => (
          <li key={node.id} className="flex items-center gap-3 text-small">
            <span>{node.label}</span>
            {index < nodes.length - 1 && <span aria-hidden="true">&rarr;</span>}
          </li>
        ))}
      </ol>
    </Section>
  );
}
