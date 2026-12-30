import type { ReactNode } from "react";

interface ButtonLinkProperties {
  destination: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

const VARIANT_CLASSES: Record<
  NonNullable<ButtonLinkProperties["variant"]>,
  string
> = {
  primary: "bg-accent-light text-on-accent-light hover:bg-on-brand",
  secondary:
    "border border-on-brand/25 bg-night/60 text-on-brand hover:border-accent-light hover:text-accent-light",
};

export function ButtonLink({
  destination,
  children,
  variant = "primary",
  className = "inline-flex py-3.5",
}: ButtonLinkProperties) {
  return (
    <a
      href={destination}
      className={`items-center justify-center gap-gutter-sm rounded-full px-gutter-lg font-body text-label-lg transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
