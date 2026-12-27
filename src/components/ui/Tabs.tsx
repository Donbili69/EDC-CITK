"use client";

import { useRef, useState, type KeyboardEvent } from "react";

export interface TabItem {
  value: string;
  label: string;
}

interface TabsProps {
  idPrefix: string;
  label: string;
  panelId: string;
  items: TabItem[];
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Controlled mode: pass value + onChange together if the parent owns state
   *  (e.g. Events page syncing tabs with URL filters). Otherwise Tabs manages
   *  its own state internally. */
  value?: string;
}

// Renders the tab strip only. Pair with your own conditional render below it
// (see Events listing page) rather than baking panel content in here — pages
// need the active tab value for filtering data too, not just showing content.
export function Tabs({
  idPrefix,
  label,
  panelId,
  items,
  defaultValue,
  value,
  onChange,
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? items[0]?.value);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = value ?? internalValue;

  const select = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = items.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    const nextItem = items[nextIndex];
    if (!nextItem) return;
    select(nextItem.value);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation="horizontal"
      className="flex flex-wrap gap-1 border-b border-line"
    >
      {items.map((item, index) => {
        const isActive = item.value === active;
        const id = `${idPrefix}-tab-${item.value}`;
        return (
          <button
            key={item.value}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            id={id}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls={panelId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => select(item.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`relative min-h-11 px-4 py-2.5 text-small font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal ${
              isActive ? "text-ink" : "text-ink-600 hover:text-ink"
            }`}
          >
            {item.label}
            {isActive && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-signal" />}
          </button>
        );
      })}
    </div>
  );
}
