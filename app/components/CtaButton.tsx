import type { ReactNode } from "react";

type CtaButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "light";
};

export function CtaButton({
  children,
  href = "https://t.me/fh_harizma_bot",
  variant = "primary",
}: CtaButtonProps) {
  return (
    <a className={`button button--${variant}`} href={href}>
      {children}
    </a>
  );
}
