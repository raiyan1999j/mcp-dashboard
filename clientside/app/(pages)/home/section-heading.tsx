"use client";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
};

export default function SectionHeading({ eyebrow, title, children }: SectionHeadingProps) {
  return (
    <div>
      <div className="ornament" aria-hidden="true">❧</div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-heading">{title}</h2>
      {children}
    </div>
  );
}