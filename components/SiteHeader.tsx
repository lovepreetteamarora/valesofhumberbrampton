"use client";

import Link from "next/link";
import { useState } from "react";
import { trackPhoneClick } from "@/components/AnalyticsPageViews";
import { CONTACT, NAV_LINKS, PROJECT } from "@/lib/project";

function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      className="h-9 w-9 shrink-0"
      fill="none"
    >
      <rect width="40" height="40" rx="6" fill="#252B29" />
      <path d="M7 29L15 12L20 22L25 12L33 29H7Z" fill="#78C9D8" />
      <path d="M7 29L16 17L22 29H7Z" fill="#F69371" />
      <path d="M18 29L25.5 16L33 29H18Z" fill="#D5E386" />
    </svg>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-tp-obsidian/15 bg-tp-coral/96 text-tp-obsidian backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${PROJECT.longName} — Home`}
          className="flex items-center gap-3 transition-opacity hover:opacity-85"
        >
          <BrandMark />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-bold tracking-wide text-tp-obsidian sm:text-xl">
              Vales of the Humber
            </span>
            <span className="mt-1 text-[10px] font-bold tracking-[0.16em] text-tp-obsidian/80 uppercase">
              by Trinity Point · Brampton
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-semibold text-tp-obsidian/90 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${CONTACT.phone}`}
            onClick={() => trackPhoneClick("header")}
            className="hidden items-center gap-1.5 text-[13px] font-bold text-tp-obsidian transition-colors hover:text-white sm:inline-flex"
          >
            <span>{CONTACT.phoneDisplay}</span>
          </a>
          <Link
            href="/#register"
            className="inline-flex items-center gap-1.5 rounded-none bg-tp-charcoal px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-tp-obsidian"
          >
            <span>VIP Access</span>
            <span aria-hidden="true" className="text-tp-cyan">
              ↗
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex cursor-pointer items-center justify-center rounded-none border border-tp-obsidian/40 px-3 py-2 text-xs font-bold text-tp-obsidian transition-colors hover:bg-tp-charcoal hover:text-white lg:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-tp-charcoal px-5 py-6 text-white lg:hidden"
        >
          <ul className="space-y-3.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-base font-medium text-white/90 hover:text-tp-cyan"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5">
            <a
              href={`tel:${CONTACT.phone}`}
              onClick={() => trackPhoneClick("mobile_menu")}
              className="text-sm font-semibold text-tp-coral"
            >
              Call Team Arora: {CONTACT.phoneDisplay}
            </a>
            <Link
              href="/#register"
              onClick={() => setMenuOpen(false)}
              className="inline-flex justify-center rounded-none bg-tp-cyan px-4 py-3 text-xs font-bold tracking-[0.14em] text-tp-obsidian uppercase"
            >
              Register for Floor Plans &amp; Pricing ↗
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
