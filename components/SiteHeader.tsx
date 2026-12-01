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
      <rect width="40" height="40" rx="8" fill="#2E5A36" />
      <path
        d="M6 27C11 20.5 16 17 21 18.2C25.5 19.3 29.5 15.8 34 12V30C34 32.2 32.2 34 30 34H10C7.8 34 6 32.2 6 30V27Z"
        fill="#172B1C"
      />
      <path
        d="M6 29C12.5 24.5 18.5 23.5 24 26C27.8 27.6 31 26.2 34 23.5V30C34 32.2 32.2 34 30 34H10C7.8 34 6 32.2 6 30V29Z"
        fill="#D5E386"
      />
      <path
        d="M12 14.5L20 8.5L28 14.5"
        stroke="#D5E386"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 13.5V19M24.5 13.5V17"
        stroke="#78C9D8"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-canopy/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${PROJECT.longName} — Home`}
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <BrandMark />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-wide text-white sm:text-xl">
              Vales of the Humber
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.16em] text-meadow uppercase">
              by Trinity Point · Brampton
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-white/85 transition-colors hover:text-meadow"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${CONTACT.phone}`}
            onClick={() => trackPhoneClick("header")}
            className="hidden items-center gap-1.5 text-[13px] font-semibold text-sage transition-colors hover:text-white sm:inline-flex"
          >
            <span>{CONTACT.phoneDisplay}</span>
          </a>
          <Link
            href="/#register"
            className="inline-flex items-center gap-1.5 rounded-sm bg-meadow px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] text-forest uppercase transition-colors hover:bg-meadow-bright"
          >
            <span>VIP Access</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex items-center justify-center rounded-sm border border-white/30 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-meadow hover:text-meadow lg:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-forest px-5 py-6 lg:hidden"
        >
          <ul className="space-y-3.5">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-base font-medium text-white/90 hover:text-meadow"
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
              className="text-sm font-semibold text-meadow"
            >
              Call Team Arora: {CONTACT.phoneDisplay}
            </a>
            <Link
              href="/#register"
              onClick={() => setMenuOpen(false)}
              className="inline-flex justify-center rounded-sm bg-meadow px-4 py-3 text-xs font-bold tracking-[0.14em] text-forest uppercase"
            >
              Register for Floor Plans & Pricing ↗
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
