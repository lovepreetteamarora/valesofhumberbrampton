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
      className="h-auto w-full bg-[#252B29]"
    >
      <defs>
        <linearGradient id="slateBackdrop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E3532" />
          <stop offset="100%" stopColor="#1B201E" />
        </linearGradient>
        <linearGradient id="humberRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#78C9D8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#50B9CD" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <rect width="760" height="470" fill="url(#slateBackdrop)" />

      {/* Subtle architectural grid */}
      <g stroke="#747B78" strokeOpacity="0.22" strokeWidth="1">
        <line x1="0" y1="95" x2="760" y2="95" />
        <line x1="0" y1="190" x2="760" y2="190" />
        <line x1="0" y1="285" x2="760" y2="285" />
        <line x1="0" y1="380" x2="760" y2="380" />
        <line x1="150" y1="0" x2="150" y2="470" />
        <line x1="300" y1="0" x2="300" y2="470" />
        <line x1="450" y1="0" x2="450" y2="470" />
        <line x1="600" y1="0" x2="600" y2="470" />
      </g>

      {/* Protected Humber valley corridor in Trinity Point chartreuse */}
      <path
        d="M235 20 C260 95, 290 155, 345 235 C385 295, 420 360, 470 465 L540 465 C485 350, 455 280, 415 215 C365 140, 325 85, 295 20 Z"
        fill="#D5E386"
        fillOpacity={highlight(["parks", "recreation"]) ? "0.26" : "0.14"}
      />

      {/* West Humber River Ribbon in Trinity Point cyan */}
      <path
        d="M262 12 C288 90, 322 152, 378 228 C420 286, 458 360, 504 468"
        fill="none"
        stroke="url(#humberRibbon)"
        strokeWidth="9"
        strokeLinecap="round"
      />

      {/* Mayfield Road */}
      <line
        x1="20"
        y1="112"
        x2="740"
        y2="82"
        stroke="#D9D9D8"
        strokeOpacity="0.4"
        strokeWidth="3"
      />
      <text
        x="48"
        y="99"
        fill="#D9D9D8"
        fontSize="11"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        MAYFIELD RD (TO CALEDON)
      </text>

      {/* Countryside Drive in Trinity Point coral */}
      <line
        x1="20"
        y1="238"
        x2="740"
        y2="208"
        stroke={highlight(["transit"]) ? "#F69371" : "#F69371"}
        strokeOpacity={highlight(["transit"]) ? "0.95" : "0.8"}
        strokeWidth="4"
      />
      <text
        x="42"
        y="228"
        fill="#F69371"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.08em"
      >
        COUNTRYSIDE DR
      </text>

      {/* Castlemore / Bovaird */}
      <line
        x1="20"
        y1="358"
        x2="740"
        y2="328"
        stroke="#D9D9D8"
        strokeOpacity="0.32"
        strokeWidth="2.5"
      />
      <text
        x="42"
        y="349"
        fill="#D9D9D8"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        CASTLEMORE RD / BOVAIRD DR
      </text>

      {/* Highway 407 ETR */}
      <line
        x1="20"
        y1="438"
        x2="740"
        y2="408"
        stroke="#78C9D8"
        strokeOpacity={highlight(["transit"]) ? "1" : "0.6"}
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

      {/* Highway 410 */}
      <line
        x1="108"
        y1="20"
        x2="78"
        y2="460"
        stroke="#78C9D8"
        strokeOpacity={highlight(["transit"]) ? "0.95" : "0.5"}
        strokeWidth="4"
      />
      <rect
        x="60"
        y="395"
        width="66"
        height="22"
        fill="#181D1B"
        stroke="#78C9D8"
      />
      <text
        x="93"
        y="410"
        textAnchor="middle"
        fill="#78C9D8"
        fontSize="11"
        fontWeight="700"
      >
        HWY 410
      </text>

      {/* McVean Drive */}
      <line
        x1="362"
        y1="20"
        x2="334"
        y2="460"
        stroke="#F69371"
        strokeOpacity="0.85"
        strokeWidth="3.5"
      />
      <text
        x="342"
        y="448"
        fill="#F69371"
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.08em"
      >
        MCVEAN DR
      </text>

      {/* The Gore Road */}
      <line
        x1="494"
        y1="20"
        x2="466"
        y2="460"
        stroke="#D9D9D8"
        strokeOpacity="0.5"
        strokeWidth="3"
      />
      <text
        x="474"
        y="175"
        fill="#D9D9D8"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.08em"
      >
        THE GORE RD
      </text>

      {/* Highway 50 / Highway 427 */}
      <line
        x1="652"
        y1="20"
        x2="624"
        y2="460"
        stroke="#78C9D8"
        strokeOpacity={highlight(["transit"]) ? "1" : "0.6"}
        strokeWidth="4.5"
      />
      <rect
        x="604"
        y="294"
        width="118"
        height="24"
        fill="#181D1B"
        stroke="#78C9D8"
      />
      <text
        x="663"
        y="310"
        textAnchor="middle"
        fill="#78C9D8"
        fontSize="10.5"
        fontWeight="700"
      >
        HWY 50 &amp; HWY 427
      </text>

      {/* Regional Direction Badges */}
      <g fontSize="10.5" fontWeight="700" letterSpacing="0.1em">
        <rect x="572" y="22" width="164" height="26" fill="#D5E386" />
        <text x="654" y="39" textAnchor="middle" fill="#181D1B">
          BOLTON / CALEDON ↑
        </text>

        <rect x="612" y="182" width="132" height="26" fill="#78C9D8" />
        <text x="678" y="199" textAnchor="middle" fill="#181D1B">
          VAUGHAN →
        </text>
      </g>

      {/* Key Amenity Pins */}
      <g>
        <circle
          cx="481"
          cy="245"
          r={highlight(["recreation", "parks"]) ? "8" : "6"}
          fill={highlight(["recreation", "parks"]) ? "#D5E386" : "#D9D9D8"}
        />
        <text x="494" y="249" fill="#FFFFFF" fontSize="11" fontWeight="600">
          Gore Meadows CC &amp; Library
        </text>
      </g>

      <g>
        <circle
          cx="487"
          cy="148"
          r={highlight(["grocery", "dining", "health"]) ? "8" : "5.5"}
          fill={
            highlight(["grocery", "dining", "health"]) ? "#F69371" : "#D9D9D8"
          }
        />
        <text x="500" y="152" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
          Shoppes of Wildfield
        </text>
      </g>

      <g>
        <circle
          cx="566"
          cy="374"
          r={highlight(["parks"]) ? "8" : "5.5"}
          fill={highlight(["parks"]) ? "#D5E386" : "#78C9D8"}
        />
        <text x="578" y="378" fill="#D9D9D8" fontSize="10.5" fontWeight="600">
          Claireville Conservation
        </text>
      </g>

      <g>
        <circle
          cx="398"
          cy="286"
          r={highlight(["schools"]) ? "8" : "5.5"}
          fill={highlight(["schools"]) ? "#F69371" : "#D9D9D8"}
        />
        <text x="410" y="290" fill="#D9D9D8" fontSize="10.5" fontWeight="600">
          Castlemore &amp; Area Schools
        </text>
      </g>

      <g>
        <circle cx="195" cy="231" r="5.5" fill="#78C9D8" />
        <text x="150" y="254" fill="#78C9D8" fontSize="10" fontWeight="600">
          Navera (Torbram)
        </text>
      </g>

      {/* Main Focal Pin: Vales of the Humber */}
      <g>
        <circle cx="349" cy="224" r="24" fill="#F69371" fillOpacity="0.22" />
        <circle cx="349" cy="224" r="13" fill="#F69371" fillOpacity="0.4" />
        <circle
          cx="349"
          cy="224"
          r="7.5"
          fill="#F69371"
          stroke="#181D1B"
          strokeWidth="2.5"
        />
        <rect
          x="212"
          y="160"
          width="244"
          height="46"
          fill="#181D1B"
          stroke="#F69371"
          strokeWidth="1.5"
        />
        <text
          x="334"
          y="180"
          textAnchor="middle"
          fill="#F69371"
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

      <text x="24" y="458" fill="#D9D9D8" fillOpacity="0.65" fontSize="9.5">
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
      <div className="rounded-none border border-tp-stone bg-white p-4 shadow-sm sm:p-5">
        <CorridorSchematicMap activeId={activeCategory.id} />

        <div className="mt-4 flex flex-col justify-between gap-4 border-t border-tp-stone pt-4 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow text-tp-coral-deep">
              Northeast Brampton Corridor Map
            </p>
            <p className="mt-1 text-xs text-tp-muted">
              {ADDRESS.intersection} · Minutes to Gore Meadows, Highway 427,
              Highway 407, Bolton &amp; Vaughan.
            </p>
          </div>
          <a
            href={ADDRESS.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-none bg-tp-cyan px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-tp-obsidian uppercase transition-colors hover:bg-tp-cyan-hover"
          >
            <span>Open in Google Maps</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      {/* Interactive tabbed directory */}
      <div className="rounded-none border border-tp-stone bg-white p-6 shadow-sm sm:p-7">
        <p className="eyebrow text-tp-cyan-deep">Neighbourhood Directory</p>
        <h3 className="mt-2 font-serif text-3xl font-semibold text-tp-ink">
          Around Countryside &amp; McVean
        </h3>
        <p className="mt-2 text-sm text-tp-muted">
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
                className={`cursor-pointer rounded-none px-3.5 py-2 text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-tp-charcoal text-tp-cyan"
                    : "bg-tp-mist text-tp-ink hover:bg-tp-coral/25"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Tab panel */}
        <div role="tabpanel" className="mt-6 border-t border-tp-stone pt-5">
          <p className="text-sm font-medium text-tp-ink">
            {activeCategory.summary}
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {activeCategory.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-tp-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tp-coral"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {activeCategory.note && (
            <p className="mt-5 rounded-none border-l-4 border-tp-coral bg-tp-mist p-3 text-xs leading-relaxed text-tp-muted">
              {activeCategory.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
