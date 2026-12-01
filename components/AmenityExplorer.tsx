"use client";

import { useState } from "react";
import { ADDRESS, AMENITY_CATEGORIES } from "@/lib/project";

function CorridorSchematicMap({ activeId }: { activeId: string }) {
  const highlight = (ids: string[]) => ids.includes(activeId);

  return (
    <svg
      viewBox="0 0 760 470"
      role="img"
      aria-label="Schematic area map of Vales of the Humber at Countryside Drive and McVean Drive in Northeast Brampton showing the West Humber River Valley, The Gore Road, Gore Meadows Community Centre, Highway 427, Highway 407, Highway 410, Bolton, and Vaughan"
      className="h-auto w-full rounded-sm bg-[#122417]"
    >
      {/* Background topographic wash */}
      <defs>
        <linearGradient id="valleyGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1B3522" />
          <stop offset="100%" stopColor="#0E1C12" />
        </linearGradient>
        <linearGradient id="riverStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#78C9D8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#3B8EA0" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      <rect width="760" height="470" fill="url(#valleyGlow)" />

      {/* Subtle grid */}
      <g stroke="#2E5A36" strokeOpacity="0.28" strokeWidth="1">
        <line x1="0" y1="95" x2="760" y2="95" />
        <line x1="0" y1="190" x2="760" y2="190" />
        <line x1="0" y1="285" x2="760" y2="285" />
        <line x1="0" y1="380" x2="760" y2="380" />
        <line x1="150" y1="0" x2="150" y2="470" />
        <line x1="300" y1="0" x2="300" y2="470" />
        <line x1="450" y1="0" x2="450" y2="470" />
        <line x1="600" y1="0" x2="600" y2="470" />
      </g>

      {/* Protected greenbelt / valley corridor polygons */}
      <path
        d="M235 20 C260 95, 290 155, 345 235 C385 295, 420 360, 470 465 L540 465 C485 350, 455 280, 415 215 C365 140, 325 85, 295 20 Z"
        fill="#2E5A36"
        fillOpacity={highlight(["parks", "recreation"]) ? "0.62" : "0.35"}
      />

      {/* West Humber River Ribbon */}
      <path
        d="M262 12 C288 90, 322 152, 378 228 C420 286, 458 360, 504 468"
        fill="none"
        stroke="url(#riverStroke)"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Arterial Roads */}
      {/* Mayfield Road (North) */}
      <line
        x1="20"
        y1="112"
        x2="740"
        y2="82"
        stroke="#BAC9B5"
        strokeOpacity="0.45"
        strokeWidth="3"
      />
      <text
        x="48"
        y="99"
        fill="#BAC9B5"
        fontSize="11"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        MAYFIELD RD (TO CALEDON)
      </text>

      {/* Countryside Drive (Horizontal primary) */}
      <line
        x1="20"
        y1="238"
        x2="740"
        y2="208"
        stroke={highlight(["transit"]) ? "#D5E386" : "#E3EE9F"}
        strokeOpacity="0.8"
        strokeWidth="4"
      />
      <text
        x="42"
        y="228"
        fill="#D5E386"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.08em"
      >
        COUNTRYSIDE DR
      </text>

      {/* Bovaird / Castlemore */}
      <line
        x1="20"
        y1="358"
        x2="740"
        y2="328"
        stroke="#BAC9B5"
        strokeOpacity="0.35"
        strokeWidth="2.5"
      />
      <text
        x="42"
        y="349"
        fill="#BAC9B5"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        CASTLEMORE RD / BOVAIRD DR
      </text>

      {/* Highway 407 ETR (South) */}
      <line
        x1="20"
        y1="438"
        x2="740"
        y2="408"
        stroke={highlight(["transit"]) ? "#78C9D8" : "#78C9D8"}
        strokeOpacity={highlight(["transit"]) ? "0.95" : "0.55"}
        strokeWidth="4.5"
        strokeDasharray="10 6"
      />
      <text
        x="520"
        y="404"
        fill="#78C9D8"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.1em"
      >
        HIGHWAY 407 ETR
      </text>

      {/* Highway 410 (West) */}
      <line
        x1="108"
        y1="20"
        x2="78"
        y2="460"
        stroke="#78C9D8"
        strokeOpacity={highlight(["transit"]) ? "0.9" : "0.45"}
        strokeWidth="4"
      />
      <rect x="60" y="395" width="66" height="22" rx="4" fill="#172B1C" stroke="#78C9D8" />
      <text x="93" y="410" textAnchor="middle" fill="#78C9D8" fontSize="11" fontWeight="700">
        HWY 410
      </text>

      {/* McVean Drive (Center-West N-S) */}
      <line
        x1="362"
        y1="20"
        x2="334"
        y2="460"
        stroke="#D5E386"
        strokeOpacity="0.8"
        strokeWidth="3.5"
      />
      <text
        x="342"
        y="448"
        fill="#D5E386"
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.08em"
      >
        MCVEAN DR
      </text>

      {/* The Gore Road (Center-East N-S) */}
      <line
        x1="494"
        y1="20"
        x2="466"
        y2="460"
        stroke="#BAC9B5"
        strokeOpacity="0.55"
        strokeWidth="3"
      />
      <text
        x="474"
        y="175"
        fill="#BAC9B5"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        THE GORE RD
      </text>

      {/* Highway 50 / Highway 427 (East border to Vaughan & Bolton) */}
      <line
        x1="652"
        y1="20"
        x2="624"
        y2="460"
        stroke="#78C9D8"
        strokeOpacity={highlight(["transit"]) ? "0.95" : "0.55"}
        strokeWidth="4.5"
      />
      <rect x="604" y="294" width="118" height="24" rx="4" fill="#172B1C" stroke="#78C9D8" />
      <text x="663" y="310" textAnchor="middle" fill="#78C9D8" fontSize="10.5" fontWeight="700">
        HWY 50 &amp; HWY 427
      </text>

      {/* Regional Direction Badges */}
      <g fontSize="10.5" fontWeight="700" letterSpacing="0.1em">
        <rect x="572" y="22" width="164" height="26" rx="4" fill="#2E5A36" />
        <text x="654" y="39" textAnchor="middle" fill="#D5E386">
          BOLTON / CALEDON ↑
        </text>

        <rect x="612" y="182" width="132" height="26" rx="4" fill="#2E5A36" />
        <text x="678" y="199" textAnchor="middle" fill="#D5E386">
          VAUGHAN →
        </text>
      </g>

      {/* Key Amenity Pins */}
      {/* Gore Meadows */}
      <g>
        <circle
          cx="481"
          cy="245"
          r={highlight(["recreation", "parks"]) ? "8" : "6"}
          fill={highlight(["recreation", "parks"]) ? "#D5E386" : "#BAC9B5"}
        />
        <text x="494" y="249" fill="#FFFFFF" fontSize="11" fontWeight="600">
          Gore Meadows CC &amp; Library
        </text>
      </g>

      {/* Shoppes of Wildfield */}
      <g>
        <circle
          cx="487"
          cy="148"
          r={highlight(["grocery", "dining", "health"]) ? "8" : "5.5"}
          fill={
            highlight(["grocery", "dining", "health"]) ? "#D5E386" : "#BAC9B5"
          }
        />
        <text x="500" y="152" fill="#E3EE9F" fontSize="10.5" fontWeight="600">
          Shoppes of Wildfield
        </text>
      </g>

      {/* Claireville Conservation */}
      <g>
        <circle
          cx="566"
          cy="374"
          r={highlight(["parks"]) ? "8" : "5.5"}
          fill={highlight(["parks"]) ? "#D5E386" : "#78C9D8"}
        />
        <text x="578" y="378" fill="#BAC9B5" fontSize="10.5" fontWeight="600">
          Claireville Conservation
        </text>
      </g>

      {/* Schools pocket */}
      <g>
        <circle
          cx="398"
          cy="286"
          r={highlight(["schools"]) ? "8" : "5.5"}
          fill={highlight(["schools"]) ? "#D5E386" : "#BAC9B5"}
        />
        <text x="410" y="290" fill="#BAC9B5" fontSize="10.5" fontWeight="600">
          Castlemore &amp; Area Schools
        </text>
      </g>

      {/* Navera Sister Community reference west along Countryside */}
      <g>
        <circle cx="195" cy="231" r="5.5" fill="#78C9D8" />
        <text x="150" y="254" fill="#78C9D8" fontSize="10" fontWeight="600">
          Navera (Torbram)
        </text>
      </g>

      {/* Main Focal Pin: Vales of the Humber at Countryside & McVean */}
      <g>
        <circle cx="349" cy="224" r="24" fill="#D5E386" fillOpacity="0.18" />
        <circle cx="349" cy="224" r="13" fill="#D5E386" fillOpacity="0.35" />
        <circle
          cx="349"
          cy="224"
          r="7.5"
          fill="#D5E386"
          stroke="#0E1C12"
          strokeWidth="2.5"
        />
        <rect
          x="212"
          y="160"
          width="244"
          height="46"
          rx="4"
          fill="#0E1C12"
          stroke="#D5E386"
          strokeWidth="1.5"
        />
        <text
          x="334"
          y="180"
          textAnchor="middle"
          fill="#D5E386"
          fontSize="12"
          fontWeight="700"
          letterSpacing="0.08em"
        >
          VALES OF THE HUMBER
        </text>
        <text
          x="334"
          y="196"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="500"
        >
          Countryside Dr &amp; McVean Dr · Trinity Point
        </text>
      </g>

      {/* Map caption legend */}
      <text x="24" y="458" fill="#BAC9B5" fillOpacity="0.7" fontSize="9.5">
        Illustrative northeast Brampton corridor map — not to exact scale.
      </text>
    </svg>
  );
}

export function AmenityExplorer() {
  const [activeId, setActiveId] = useState<string>(AMENITY_CATEGORIES[0].id);

  const activeCategory =
    AMENITY_CATEGORIES.find((cat) => cat.id === activeId) ??
    AMENITY_CATEGORIES[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
      {/* Interactive Northeast Brampton Corridor Map */}
      <div className="rounded-sm border border-valley/20 bg-white p-4 shadow-sm sm:p-5">
        <CorridorSchematicMap activeId={activeCategory.id} />

        <div className="mt-4 flex flex-col justify-between gap-4 border-t border-valley/15 pt-4 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-valley">
              Northeast Brampton Corridor Map
            </p>
            <p className="mt-1 text-xs text-muted">
              {ADDRESS.intersection} · Minutes to Gore Meadows, Highway 427,
              Highway 407, Bolton &amp; Vaughan.
            </p>
          </div>
          <a
            href={ADDRESS.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-valley px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-white uppercase transition-colors hover:bg-canopy"
          >
            <span>Open in Google Maps</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* Interactive tabbed directory */}
      <div className="rounded-sm border border-valley/20 bg-white p-6 shadow-sm sm:p-7">
        <p className="eyebrow text-valley">Neighbourhood Directory</p>
        <h3 className="mt-2 font-serif text-3xl font-semibold text-ink">
          Around Countryside &amp; McVean
        </h3>
        <p className="mt-2 text-sm text-muted">
          Select a category to highlight key landmarks around Vales of the
          Humber across Brampton, Bolton, and Vaughan.
        </p>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="Nearby Vales of the Humber amenity categories"
          className="mt-5 flex flex-wrap gap-2"
        >
          {AMENITY_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`cursor-pointer rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-canopy text-meadow"
                    : "bg-mist text-ink hover:bg-sage/45"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Tab panel */}
        <div role="tabpanel" className="mt-6 border-t border-valley/15 pt-5">
          <p className="text-sm font-medium text-ink">
            {activeCategory.summary}
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {activeCategory.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-valley"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {activeCategory.note && (
            <p className="mt-5 rounded-sm border-l-2 border-valley bg-mist/80 p-3 text-xs leading-relaxed text-muted">
              {activeCategory.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
