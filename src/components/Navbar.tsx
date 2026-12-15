'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Globe, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { LOCALES, LOCALE_SHORT, type Locale } from '@/lib/i18n';
import type { Dictionary } from '@/dictionaries';
import { trackEvent } from '@/lib/analytics';

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Strip current locale prefix to build equivalent path in other languages
  const pathWithoutLocale = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), '') || '';

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/analytics`, label: dict.nav.analytics },
    { href: `/${locale}/crm`, label: dict.nav.crm },
    { href: `/${locale}/content-plan`, label: dict.nav.contentPlan },
    { href: `/${locale}/portfolio-evidence`, label: dict.nav.evidence },
  ];

  const handleLanguageSwitch = (targetLocale: Locale) => {
    trackEvent('language_switch', locale, pathname, {
      from: locale,
      to: targetLocale,
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/95 backdrop-blur">
      {/* Portfolio Demo Disclosure Strip */}
      <div className="border-b border-amber-500/20 bg-amber-500/10 px-4 py-1.5 text-xs text-amber-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-amber-500 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950">
              <ShieldAlert className="h-3 w-3" />
              {dict.demoBanner.badge}
            </span>
            <span className="text-amber-100/90">{dict.demoBanner.text}</span>
          </div>
          <Link
            href={`/${locale}/portfolio-evidence`}
            className="inline-flex items-center gap-1 font-medium text-amber-300 underline decoration-amber-500/50 underline-offset-2 hover:text-amber-200"
          >
            {dict.demoBanner.evidenceLink}
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-amber-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 2v20M7 6l10 4-10 4 10 4-5 4" />
            </svg>
          </div>
          <div>
            <span className="block text-sm font-bold tracking-tight text-white">
              CoreX Drilling
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-widest text-slate-400">
              B2B Exploration Demo
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => {
            const active =
              item.href === `/${locale}`
                ? pathname === `/${locale}`
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? 'bg-slate-800 text-amber-400'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-md border border-slate-800 bg-slate-900 p-0.5"
            role="group"
            aria-label="Language Switcher"
          >
            <Globe className="mx-1.5 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}${pathWithoutLocale}`}
                onClick={() => handleLanguageSwitch(loc)}
                className={`rounded px-2 py-1 font-mono text-xs font-semibold transition ${
                  loc === locale
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {LOCALE_SHORT[loc]}
              </Link>
            ))}
          </div>

          <Link
            href={`/${locale}/contact`}
            onClick={() => trackEvent('cta_click', locale, pathname, { location: 'navbar' })}
            className="hidden rounded-md bg-amber-500 px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 sm:inline-flex"
          >
            {dict.nav.contact}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex items-center justify-center rounded-md border border-slate-800 p-2 text-slate-300 hover:bg-slate-900 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/contact`}
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-amber-500 px-3 py-2 text-center text-sm font-semibold text-slate-950"
            >
              {dict.nav.contact}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
