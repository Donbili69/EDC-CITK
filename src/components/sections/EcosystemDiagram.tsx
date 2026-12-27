"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import type { EcosystemNode } from "@/lib/types";
import { isRouteEnabled } from "@/lib/config/navigation";

interface EcosystemDiagramProps {
  nodes: EcosystemNode[];
}

export function EcosystemDiagram({ nodes }: EcosystemDiagramProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeNode = nodes[activeIndex];

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const directions = ["ArrowRight", "ArrowDown"];
    const backwards = ["ArrowLeft", "ArrowUp"];
    if (!directions.includes(event.key) && !backwards.includes(event.key)) return;

    event.preventDefault();
    const direction = directions.includes(event.key) ? 1 : -1;
    const nextIndex = (index + direction + nodes.length) % nodes.length;
    setActiveIndex(nextIndex);
    nodeRefs.current[nextIndex]?.focus();
  }

  return (
    <div>
      <ol
        aria-label="Entrepreneurship ecosystem flow"
        className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center"
      >
        {nodes.map((node, index) => (
          <li key={node.id} className="flex flex-col items-center gap-2 lg:flex-1 lg:flex-row">
            <button
              ref={(element) => {
                nodeRefs.current[index] = element;
              }}
              type="button"
              tabIndex={activeIndex === index ? 0 : -1}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onKeyDown={(event) => moveFocus(event, index)}
              className={`min-h-11 w-full border px-3 py-2 text-small focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal ${
                activeIndex === index ? "border-signal text-ink" : "border-line text-ink-600"
              }`}
            >
              {node.label}
            </button>
            {index < nodes.length - 1 && (
              <span aria-hidden="true" className="rotate-90 text-signal lg:rotate-0">
                →
              </span>
            )}
          </li>
        ))}
      </ol>

      <p className="mt-5 text-micro text-ink-600">
        <span aria-hidden="true">Alumni ↶ Students</span>
        <span className="sr-only">Feedback loop from alumni back to students.</span>
      </p>

      {activeNode && (
        <section
          aria-live="polite"
          aria-label={`${activeNode.label} details`}
          className="mt-8 border-t border-line pt-6"
        >
          <h2 className="text-display-md font-medium">{activeNode.label}</h2>
          <p className="mt-2 max-w-prose text-ink-600">{activeNode.summary}</p>
          {isRouteEnabled(activeNode.href) && (
            <Link
              href={activeNode.href}
              className="mt-4 inline-flex min-h-11 items-center text-small text-signal underline underline-offset-4"
            >
              Explore {activeNode.label}
            </Link>
          )}
        </section>
      )}
    </div>
  );
}
