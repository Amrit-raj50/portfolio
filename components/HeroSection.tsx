import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, FileText, MapPin } from 'lucide-react';
import { HERO_STATS, SITE_CONFIG } from '@/data/portfolio';
import { SocialLinksRow } from './SocialIcons';
import TypingRoles from './TypingRoles';
import ContributionGrid from './ContributionGrid';

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="mono-label">$ whoami</p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight text-[#e6edf3] sm:text-6xl lg:text-7xl">
            {SITE_CONFIG.name}
          </h1>
          <p className="mt-4 min-h-[1.6em] text-xl sm:text-2xl">
            <TypingRoles />
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#a8b3bf] sm:text-base sm:leading-relaxed">
            {SITE_CONFIG.tagline}
          </p>

          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#3fb950]/40 bg-[#3fb950]/10 px-4 py-1.5 text-xs font-semibold text-[#3fb950]">
            <span className="h-2 w-2 rounded-full bg-[#00c853]" aria-hidden="true" />
            {SITE_CONFIG.availability}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn-primary">
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
          </div>

          <div className="mt-7">
            <SocialLinksRow size="md" />
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[#30363d] pt-6 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <dd className="font-mono text-2xl font-bold text-[#39d353]">{stat.num}</dd>
                <dt className="mt-0.5 text-[11px] font-medium tracking-wider text-[#8b949e] uppercase">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        {/* GitHub-profile-style card */}
        <div className="mx-auto w-full max-w-sm rounded-xl border border-[#30363d] bg-[#161b22] p-6">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#30363d]">
              <Image
                src={SITE_CONFIG.profileImage}
                alt="Portrait of Amrit Raj"
                fill
                priority
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-bold text-[#e6edf3]">{SITE_CONFIG.name}</p>
              <p className="truncate font-mono text-sm text-[#8b949e]">Amrit-raj50</p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#a8b3bf]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#a8b3bf]">
            {SITE_CONFIG.education.degree} · {SITE_CONFIG.education.period}
            <br />
            {SITE_CONFIG.education.institution}
          </p>

          <div className="mt-5 border-t border-[#30363d] pt-4">
            <p className="mb-2 font-mono text-[11px] tracking-wider text-[#8b949e] uppercase">
              Contribution activity
            </p>
            <ContributionGrid rows={7} cols={26} />
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#8b949e]">
              <span>Less</span>
              <span className="flex gap-[3px]" aria-hidden="true">
                {['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'].map((c) => (
                  <span key={c} className="h-[9px] w-[9px] rounded-[2px]" style={{ backgroundColor: c }} />
                ))}
              </span>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
