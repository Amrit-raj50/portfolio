import React from 'react';
import Link from 'next/link';
import { NAV_LINKS, SITE_CONFIG } from '@/data/portfolio';
import { SocialLinksRow } from './SocialIcons';

export default function Footer() {
  return (
    <footer className="border-t border-[#30363d] bg-[#0d1117]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-sm font-bold text-[#e6edf3]">
            amrit@raj:<span className="text-[#7aa2f7]">~</span>
            <span className="text-[#00c853]">$</span>
            <span className="ml-2 font-normal text-[#8b949e]">exit</span>
          </p>
          <p className="mt-2 text-sm text-[#8b949e]">
            © 2026 {SITE_CONFIG.name} · {SITE_CONFIG.location}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-mono text-sm text-[#a8b3bf] transition-colors hover:text-[#39d353]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <SocialLinksRow size="sm" />
      </div>
    </footer>
  );
}
