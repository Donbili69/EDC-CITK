"use client";

import { useRef, useState, useId, useEffect } from "react";
import { Input } from "@/components/ui/Input";

interface SearchInputProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
}

/** Usage: <SearchInput label="Search events" onChange={setQuery} /> */
export function SearchInput({
  label,
  value,
  defaultValue,
  onChange,
  placeholder,
  debounceMs = 250,
}: SearchInputProps) {
  const id = useId();
  const [previousValue, setPreviousValue] = useState(value);
  const [inputValue, setInputValue] = useState(value ?? defaultValue ?? "");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  if (value !== previousValue) {
    setPreviousValue(value);
    if (value !== undefined) {
      setInputValue(value);
    }
  }

  useEffect(
    () => () => {
      if (timeoutRef.current !== undefined) {
        clearTimeout(timeoutRef.current);
      }
    },
    [],
  );

  function updateValue(nextValue: string) {
    setInputValue(nextValue);

    if (timeoutRef.current !== undefined) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => onChange(nextValue), debounceMs);
  }

  return (
    <div className="flex items-end gap-2">
      <div className="min-w-0 flex-1">
        <Input
          id={id}
          label={label}
          type="search"
          value={inputValue}
          placeholder={placeholder}
          onChange={(event) => updateValue(event.currentTarget.value)}
        />
      </div>
      {inputValue !== "" && (
        <button
          type="button"
          onClick={() => updateValue("")}
          className="min-h-11 px-3 text-small text-signal underline transition-colors duration-150 hover:text-signal-600"
        >
          Clear
        </button>
      )}
    </div>
  );
}
