"use client";

import { useState, type FormEvent } from "react";
import type { FormSubmission } from "@/lib/types";
import { submitForm } from "@/lib/api/forms";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";

type FormKind = FormSubmission["kind"];
type FieldType = "text" | "email" | "tel" | "url" | "date" | "number";

interface FormField {
  name: string;
  label: string;
  required?: boolean;
  type?: FieldType;
  multiline?: boolean;
  options?: string[];
}

interface FormSpec {
  fields: FormField[];
}

const formSpecs: Record<FormKind, FormSpec> = {
  join: {
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "department", label: "Department", required: true },
      { name: "year", label: "Year of study", required: true },
      { name: "whyJoin", label: "Why would you like to join?", required: true, multiline: true },
    ],
  },
  collaborate: {
    fields: [
      { name: "organization", label: "Organization", required: true },
      { name: "contactName", label: "Contact name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      {
        name: "collaborationType",
        label: "Collaboration type",
        required: true,
        options: ["Event", "Workshop", "Other"],
      },
      {
        name: "message",
        label: "How would you like to collaborate?",
        required: true,
        multiline: true,
      },
    ],
  },
  invite: {
    fields: [
      { name: "institution", label: "Institution", required: true },
      { name: "contactName", label: "Contact name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "topic", label: "Proposed topic", required: true },
      { name: "proposedDate", label: "Proposed date", type: "date" },
      { name: "audienceSize", label: "Audience size", type: "number" },
      { name: "message", label: "Additional details", required: true, multiline: true },
    ],
  },
  mentor: {
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "expertise", label: "Area of expertise", required: true },
      { name: "organization", label: "Organization" },
      { name: "linkedin", label: "LinkedIn profile", type: "url" },
      { name: "availability", label: "Availability", required: true },
      { name: "message", label: "Additional details", required: true, multiline: true },
    ],
  },
  contact: {
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "subject", label: "Subject", required: true },
      { name: "message", label: "Message", required: true, multiline: true },
    ],
  },
};

function getValue(values: Record<string, string>, key: string): string {
  return values[key] ?? "";
}

function toSubmission(kind: FormKind, values: Record<string, string>): FormSubmission {
  switch (kind) {
    case "join": {
      const phone = getValue(values, "phone").trim();
      return {
        kind,
        payload: {
          name: getValue(values, "name").trim(),
          email: getValue(values, "email").trim(),
          department: getValue(values, "department").trim(),
          year: getValue(values, "year").trim(),
          whyJoin: getValue(values, "whyJoin").trim(),
          ...(phone ? { phone } : {}),
        },
      };
    }
    case "collaborate":
      return {
        kind,
        payload: {
          organization: getValue(values, "organization").trim(),
          contactName: getValue(values, "contactName").trim(),
          email: getValue(values, "email").trim(),
          collaborationType: getValue(values, "collaborationType").trim(),
          message: getValue(values, "message").trim(),
        },
      };
    case "invite": {
      const proposedDate = getValue(values, "proposedDate").trim();
      const audienceSizeValue = getValue(values, "audienceSize").trim();
      return {
        kind,
        payload: {
          institution: getValue(values, "institution").trim(),
          contactName: getValue(values, "contactName").trim(),
          email: getValue(values, "email").trim(),
          topic: getValue(values, "topic").trim(),
          message: getValue(values, "message").trim(),
          ...(proposedDate ? { proposedDate } : {}),
          ...(audienceSizeValue ? { audienceSize: Number(audienceSizeValue) } : {}),
        },
      };
    }
    case "mentor": {
      const organization = getValue(values, "organization").trim();
      const linkedin = getValue(values, "linkedin").trim();
      return {
        kind,
        payload: {
          name: getValue(values, "name").trim(),
          email: getValue(values, "email").trim(),
          expertise: getValue(values, "expertise").trim(),
          availability: getValue(values, "availability").trim(),
          message: getValue(values, "message").trim(),
          ...(organization ? { organization } : {}),
          ...(linkedin ? { linkedin } : {}),
        },
      };
    }
    case "contact":
      return {
        kind,
        payload: {
          name: getValue(values, "name").trim(),
          email: getValue(values, "email").trim(),
          subject: getValue(values, "subject").trim(),
          message: getValue(values, "message").trim(),
        },
      };
  }
}

export function FormShell({ kind }: { kind: FormKind }) {
  const spec = formSpecs[kind];
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "not-sent" | "error">("idle");

  function validate(): Record<string, string> {
    const nextErrors: Record<string, string> = {};
    for (const field of spec.fields) {
      const value = getValue(values, field.name).trim();
      if (field.required && !value) {
        nextErrors[field.name] = "This field is required.";
      } else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        nextErrors[field.name] = "Enter a valid email address.";
      } else if (field.type === "tel" && value && !/^\+?[0-9 ()-]{7,20}$/.test(value)) {
        nextErrors[field.name] = "Enter a valid phone number.";
      } else if (field.type === "url" && value) {
        try {
          const url = new URL(value);
          if (url.protocol !== "https:") {
            nextErrors[field.name] = "Enter a secure https URL.";
          }
        } catch {
          nextErrors[field.name] = "Enter a valid URL.";
        }
      } else if (
        field.type === "number" &&
        value &&
        (!Number.isFinite(Number(value)) || Number(value) < 1)
      ) {
        nextErrors[field.name] = "Enter a number greater than zero.";
      }
    }
    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setStatus("idle");
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = spec.fields.find((field) => nextErrors[field.name]);
      if (firstInvalid) {
        document.getElementById(`connect-${kind}-${firstInvalid.name}`)?.focus();
      }
      return;
    }

    setPending(true);
    try {
      const result = await submitForm(toSubmission(kind, values));
      if (result.ok) setStatus("not-sent");
    } catch (error) {
      console.error("Connect form preview failed.", error);
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <form noValidate onSubmit={handleSubmit} className="space-y-5">
        {spec.fields.map((field) => {
          const id = `connect-${kind}-${field.name}`;
          const errorId = `${id}-error`;
          const error = errors[field.name];
          const commonProps = {
            id,
            label: field.label,
            required: field.required,
            value: getValue(values, field.name),
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? errorId : undefined,
            onChange: (
              event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
            ) => {
              const value = event.currentTarget.value;
              setValues((current) => ({ ...current, [field.name]: value }));
              setErrors((current) => {
                const next = { ...current };
                delete next[field.name];
                return next;
              });
            },
          };

          return (
            <div key={field.name}>
              {field.options ? (
                <Select {...commonProps}>
                  <option value="">Choose an option</option>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </Select>
              ) : field.multiline ? (
                <Textarea {...commonProps} />
              ) : (
                <Input {...commonProps} type={field.type ?? "text"} />
              )}
              {error && (
                <p id={errorId} className="mt-1 text-small text-ink-600">
                  {error}
                </p>
              )}
            </div>
          );
        })}
        <Button type="submit" disabled={pending}>
          {pending ? "Checking…" : "Continue"}
        </Button>
      </form>
      <div className="mt-6" aria-live="polite">
        {status === "not-sent" && (
          <Alert variant="info">
            This preview does not send or save submissions. The club&apos;s approved contact email
            is pending confirmation.
          </Alert>
        )}
        {status === "error" && (
          <Alert variant="error">
            The form preview could not be completed. Your entries remain in the form; try again.
          </Alert>
        )}
      </div>
    </div>
  );
}
