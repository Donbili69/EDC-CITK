import type { ReactNode } from "react";

type AlertVariant = "info" | "success" | "warning" | "error";

interface AlertProps {
  variant: AlertVariant;
  children: ReactNode;
}

const variantClasses: Record<AlertVariant, string> = {
  info: "border-signal",
  success: "border-signal",
  warning: "border-spark",
  error: "border-ink",
};

const variantLabels: Record<AlertVariant, string> = {
  info: "Information",
  success: "Success",
  warning: "Warning",
  error: "Error",
};

/** Usage: <Alert variant="warning">Review the details before continuing.</Alert> */
export function Alert({ variant, children }: AlertProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`border-l-2 bg-paper-dim px-4 py-3 ${variantClasses[variant]}`}
    >
      <p className="text-small font-medium">{variantLabels[variant]}</p>
      <div className="mt-1 text-small text-ink-600">{children}</div>
    </div>
  );
}
