import React from 'react';
import { GraduationCap, Gamepad2 } from 'lucide-react';
import { SITE_CONFIG, SKILL_GROUPS } from '@/data/portfolio';
import SectionHeader from './SectionHeader';

export default function AboutSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          as={headingAs}
          eyebrow="// about"
          title="Builder,"
          highlight="in public"
          subtitle="B.E. Computer Engineering student shipping full-stack web, React Native mobile, and open-source contributions — sprint by sprint."
        />

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-6 sm:p-8">
            <p className="font-mono text-sm text-[#7aa2f7]">$ cat about.md</p>
            <p className="mt-4 text-sm leading-relaxed text-[#a8b3bf] sm:text-base">
              I started by recreating interfaces in HTML, CSS, and JavaScript — and
              building small games along the way — then grew into end-to-end
              TypeScript, React, Next.js, Express, Node.js, and React Native
              applications. From an online multi-language code compiler to an AI
              repository analyzer and an offline-first train planner, I focus on
              shipping systems that solve concrete problems.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#a8b3bf] sm:text-base">
              Outside personal builds, I reached the{' '}
              <strong className="text-[#e6edf3]">WCE National Level Hackathon 2026 Finals</strong>{' '}
              with <strong className="text-[#39d353]">Sanjeevani</strong>, and I contribute
              documentation, UI fixes, and developer-workflow improvements upstream to{' '}
              <strong className="text-[#e6edf3]">Git</strong> and{' '}
              <strong className="text-[#e6edf3]">FOSSASIA</strong>.
            </p>

            <div className="mt-6 flex items-start gap-3 border-t border-[#30363d] pt-5">
              <Gamepad2 className="mt-0.5 h-5 w-5 shrink-0 text-[#f7768e]" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-[#a8b3bf]">
                Still a JavaScript game builder at heart — snake, ping pong, and
                brick-breaker live on my GitHub next to the production apps.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="h-5 w-5 text-[#39d353]" aria-hidden="true" />
                <h3 className="font-bold text-[#e6edf3]">Education</h3>
              </div>
              <p className="mt-3 text-sm font-medium text-[#e6edf3]">
                {SITE_CONFIG.education.degree}
              </p>
              <p className="mt-1 text-sm text-[#a8b3bf]">
                {SITE_CONFIG.education.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-[#8b949e]">
                {SITE_CONFIG.education.period} · {SITE_CONFIG.education.focus}
              </p>
            </div>

            <div className="flex-1 rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <p className="font-mono text-sm text-[#7aa2f7]">$ ls skills/</p>
              <div className="mt-4 space-y-4">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category}>
                    <h3 className="font-mono text-xs font-semibold tracking-wider text-[#bb9af7] uppercase">
                      {group.category}
                    </h3>
                    <p className="mt-1.5 font-mono text-[13px] leading-relaxed text-[#a8b3bf]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
