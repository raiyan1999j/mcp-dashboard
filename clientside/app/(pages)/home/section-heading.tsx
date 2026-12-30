"use client";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
};

export default function SectionHeading({ eyebrow, title, children }: SectionHeadingProps) {
  return (
    <div>
      <div className="mb-2 font-[family-name:var(--font-display)] text-[30px] italic text-[#d6b8a5]" aria-hidden="true">❧</div>
      <p className="text-[8px] uppercase tracking-[.25em] text-[var(--terracotta)]">{eyebrow}</p>
      <h2 className="mx-auto mb-3 font-[family-name:var(--font-display)] text-[clamp(25px,3vw,35px)] leading-[1.1] font-medium tracking-[.055em] uppercase">{title}</h2>
      {children}
    </div>
  );
}