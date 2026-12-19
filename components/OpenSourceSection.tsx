import React from 'react';
import { GitMerge, ArrowUpRight } from 'lucide-react';
import { OPEN_SOURCE_PRS } from '@/data/portfolio';
import SectionHeader from './SectionHeader';

export default function OpenSourceSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  const totalMergedPRs = OPEN_SOURCE_PRS.reduce((sum, repo) => sum + repo.prs.length, 0);

  return (
    <section id="open-source" className="py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader
          as={headingAs}
          eyebrow="// open-source"
          title="Merged"
          highlight="Upstream"
          subtitle={`${totalMergedPRs} pull requests merged across ${OPEN_SOURCE_PRS.length} repositories in the Git and FOSSASIA organizations.`}
        />

        <div className="overflow-hidden rounded-xl border border-[#30363d]">
          {OPEN_SOURCE_PRS.map((repo, repoIndex) => (
            <div
              key={repo.repo}
              className={repoIndex > 0 ? 'border-t border-[#30363d]' : ''}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-[#161b22] px-5 py-3.5">
                <a
                  href={repo.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm font-semibold text-[#7aa2f7] hover:underline"
                >
                  {repo.repo}
                </a>
                <span className="rounded-full border border-[#30363d] px-2 py-0.5 font-mono text-[11px] text-[#a8b3bf]">
                  {repo.org}
                </span>
                <span className="font-mono text-xs text-[#8b949e]">
                  {repo.stack.join(' · ')}
                </span>
              </div>

              <ul className="divide-y divide-[#21262d] bg-[#0d1117]">
                {repo.prs.map((pr) => (
                  <li key={pr.url} className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#8957e5] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        <GitMerge className="h-3 w-3" aria-hidden="true" />
                        Merged
                      </span>
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 font-medium text-[#e6edf3] hover:text-[#7aa2f7]"
                      >
                        {pr.title}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                    <p className="mt-1.5 font-mono text-xs text-[#8b949e]">
                      {pr.number} · merged {pr.mergedAt}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#a8b3bf]">{pr.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
