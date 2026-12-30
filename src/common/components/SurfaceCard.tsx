import type { ReactNode } from "react";

interface SurfaceCardProperties {
  children: ReactNode;
  as?: "div" | "article";
  className?: string;
}

export function SurfaceCard({ children, as: CardElement = "div", className = "" }: SurfaceCardProperties) {
  return <CardElement className={`card-shadow border border-outline bg-surface-card ${className}`}>{children}</CardElement>;
}
