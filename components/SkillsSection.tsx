import React from 'react';
import { Code2, Smartphone, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '@/data/portfolio';
import SectionHeader from './SectionHeader';

const ICONS = [Code2, Smartphone, Server, Wrench];

export default function SkillsSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  return (
    <section id="skills" className="py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          as={headingAs}
          eyebrow="// skills"
          title="Technical"
          highlight="Skills"
          subtitle="Core technologies drawn directly from shipped React, React Native, FastAPI, Node.js, and hackathon repositories."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={group.category}
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-6 transition-colors hover:border-[#3fb950]/60"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#30363d] bg-[#0d1117] text-[#39d353]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-bold text-[#e6edf3]">{group.category}</h3>
                    <p className="text-xs text-[#8b949e]">{group.subtitle}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#30363d] bg-[#0d1117] px-3 py-1 font-mono text-xs text-[#a8b3bf]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
