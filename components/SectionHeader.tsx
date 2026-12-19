import React from 'react';

interface SectionHeaderProps {
  title: string;
  highlight: string;
  subtitle?: string;
  eyebrow?: string;
  as?: 'h1' | 'h2';
}

export default function SectionHeader({
  title,
  highlight,
  subtitle,
  eyebrow,
  as = 'h2',
}: SectionHeaderProps) {
  const Heading = as;
  const label =
    eyebrow ?? `// ${(title + ' ' + highlight).toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className="mb-10">
      <p className="mono-label" aria-hidden="true">{label}</p>
      <Heading className="mt-2 text-3xl font-bold tracking-tight text-[#e6edf3] sm:text-4xl">
        {title} <span className="title-gradient">{highlight}</span>
      </Heading>
      <div className="glow-line" aria-hidden="true" />
      {subtitle && (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a8b3bf] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
