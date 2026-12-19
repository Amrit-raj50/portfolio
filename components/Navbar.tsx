'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/data/portfolio';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? 'border-[#30363d] bg-[#0d1117]/95 backdrop-blur-md' : 'border-transparent bg-[#0d1117] backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="shrink-0 font-mono text-base font-bold text-[#e6edf3]"
          aria-label="Amrit Raj — home"
        >
          amrit@raj:<span className="text-[#7aa2f7]">~</span>
          <span className="text-[#00c853]">$</span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`font-mono text-sm transition-colors ${
                  isActive(link.href)
                    ? 'text-[#39d353]'
                    : 'text-[#a8b3bf] hover:text-[#e6edf3]'
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md border border-[#30363d] bg-[#21262d] px-4 py-1.5 text-xs font-semibold text-[#e6edf3] transition hover:border-[#3fb950] hover:text-[#39d353] md:inline-flex"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center rounded-md border border-[#30363d] bg-[#161b22] p-2 text-[#e6edf3] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[#30363d] bg-[#0d1117] px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-md px-3 py-2 font-mono text-sm ${
                    isActive(link.href) ? 'text-[#39d353]' : 'text-[#a8b3bf]'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-md px-3 py-2 font-mono text-sm text-[#a8b3bf]"
              >
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
