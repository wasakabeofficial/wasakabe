import type { ReactNode } from "react";

interface SurfaceCardProperties {
  children: ReactNode;
  as?: "div" | "article";
  className?: string;
}

export function SurfaceCard({ children, as: CardElement = "div", className = "" }: SurfaceCardProperties) {
  return <CardElement className={`shadow-card hover:shadow-card-hover border border-outline bg-surface-card ${className}`}>{children}</CardElement>;
}
