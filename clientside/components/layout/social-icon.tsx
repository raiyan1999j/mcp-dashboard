import type { ReactNode } from "react";

type SocialIconProps = { href: string; label: string; children: ReactNode };

export default function SocialIcon({ href, label, children }: SocialIconProps) {
  return (
    <a href={href} aria-label={label} target="_blank" rel="noreferrer" className="grid size-9 place-items-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-all hover:border-[var(--terracotta)] hover:bg-[var(--terracotta)] hover:text-white">
      {children}
    </a>
  );
}
