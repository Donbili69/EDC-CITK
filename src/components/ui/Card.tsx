import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  featured?: boolean;
}

export function Card({ featured = false, className = "", children, ...props }: CardProps) {
  return (
    <div
      className={`border border-line bg-paper ${featured ? "border-t-2 border-t-signal" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
