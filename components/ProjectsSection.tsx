'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, GitBranch } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '@/data/portfolio';
import SectionHeader from './SectionHeader';

const FILTERS: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'react', label: 'Web / Full-Stack' },
  { id: 'react-native', label: 'React Native' },
  { id: 'hackathon', label: 'Hackathon' },
];

const LANG_DOTS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  'React Native': '#61dafb',
  React: '#61dafb',
  'Next.js 16': '#e6edf3',
};

function langDot(tech: string): string {
  for (const key of Object.keys(LANG_DOTS)) {
    if (tech.startsWith(key)) return LANG_DOTS[key];
  }
  return '#8b949e';
}

export default function ProjectsSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
  const visible = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          as={headingAs}
          eyebrow="// selected-work"
          title="Selected"
          highlight="Work"
          subtitle="Real products and hackathon builds — storefronts, offline-first mobile apps, AI tooling, and civic tech."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const count =
              f.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === f.id).length;
            if (count === 0) return null;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[#3fb950] bg-[#3fb950]/15 text-[#39d353]'
                    : 'border-[#30363d] bg-[#161b22] text-[#a8b3bf] hover:border-[#8b949e] hover:text-[#e6edf3]'
                }`}
              >
                {f.label} <span className="text-[#8b949e]">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {visible.map((project, index) => (
            <article
              key={project.id}
              className={`flex flex-col overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22] transition-colors hover:border-[#3fb950]/60 ${
                index === 0 && filter === 'all' ? 'md:col-span-2' : ''
              }`}
            >
              {/* Terminal-window header panel */}
              <div className="border-b border-[#30363d] bg-[#0d1117] px-5 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f7768e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e0af68]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#39d353]" />
                  <span className="ml-3 truncate font-mono text-xs text-[#8b949e]">
                    ~/projects/{project.id}
                  </span>
                </div>
                <p className="mt-3 font-mono text-xs text-[#7aa2f7]">
                  $ open {project.title}
                  <span className="text-[#8b949e]"> · {project.categoryLabel}</span>
                </p>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-[#e6edf3]">{project.title}</h3>
                  <span className="rounded-full border border-[#30363d] px-2.5 py-0.5 font-mono text-[11px] text-[#bb9af7]">
                    {project.badge}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#a8b3bf]">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#a8b3bf]">
                  {project.description}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm text-[#a8b3bf]">
                      <span className="mt-0.5 font-mono text-[#39d353]" aria-hidden="true">+</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a8b3bf]">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: langDot(t) }}
                        aria-hidden="true"
                      />
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3 border-t border-[#30363d] pt-4">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#39d353] hover:underline"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7aa2f7] hover:underline"
                  >
                    <GitBranch className="h-4 w-4" aria-hidden="true" />
                    Source Code
                  </a>
                  {project.secondaryRepo && (
                    <a
                      href={project.secondaryRepo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7aa2f7] hover:underline"
                    >
                      <GitBranch className="h-4 w-4" aria-hidden="true" />
                      {project.secondaryRepo.label}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
