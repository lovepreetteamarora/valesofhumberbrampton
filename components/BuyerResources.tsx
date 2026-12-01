"use client";

import { useEffect, useId, useRef, useState } from "react";
import { trackResourceOpen } from "@/components/AnalyticsPageViews";
import { RegisterForm } from "@/components/RegisterForm";
import { BUYER_RESOURCES, type BuyerResource } from "@/lib/buyer-resources";
import { CONTACT } from "@/lib/project";

function ResourcePreview({ kind }: { kind: BuyerResource["preview"] }) {
  return (
    <div
      aria-hidden="true"
      className="relative grid h-40 place-items-center overflow-hidden border-b border-valley/20 bg-mist"
    >
      <div className="absolute inset-y-3 left-1/2 grid w-40 -translate-x-1/2 place-items-center rounded-sm border border-white/80 bg-white/75 blur-[2px]">
        {kind === "plan" ? (
          <div className="grid h-24 w-28 grid-cols-[1fr_0.65fr] grid-rows-3 border-2 border-valley/45">
            <div className="border-r-2 border-b-2 border-valley/45" />
            <div className="row-span-2 border-b-2 border-valley/45" />
            <div className="border-r-2 border-b-2 border-valley/45" />
            <div className="border-r-2 border-valley/45" />
          </div>
        ) : (
          <div className="w-28 space-y-2.5">
            {[75, 100, 92, 100, 88, 64].map((width, index) => (
              <div
                key={index}
                className="h-1 rounded-full bg-valley/35"
                style={{ width: `${width}%` }}
              />
            ))}
          </div>
        )}
      </div>
      <div className="relative flex flex-col items-center gap-1.5">
        <span className="grid size-10 place-items-center rounded-full bg-canopy text-meadow shadow-sm">
          <span className="relative mt-1 h-2.5 w-3 rounded-[2px] border border-current before:absolute before:bottom-full before:left-1/2 before:h-[5px] before:w-[7px] before:-translate-x-1/2 before:rounded-t-full before:border before:border-b-0 before:border-current before:content-['']" />
        </span>
        <span className="rounded-sm bg-white px-2 py-1 text-[10px] font-bold tracking-wider text-forest uppercase shadow-sm">
          Register to request
        </span>
      </div>
      <span className="absolute bottom-2 left-2 rounded-sm bg-white/95 px-1.5 py-0.5 text-[10px] text-muted">
        Illustrative preview
      </span>
    </div>
  );
}

export function BuyerResources() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<BuyerResource | null>(null);
  const dialogId = useId();
  const dialogHeading = `${dialogId}-heading`;

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [selected]);

  return (
    <section
      id="buyer-resources"
      aria-labelledby="buyer-resources-heading"
      className="border-y border-valley/15 bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="eyebrow text-valley">
              Vales of the Humber buyer package
            </p>
            <h2
              id="buyer-resources-heading"
              className="mt-3 max-w-xl font-serif text-4xl leading-[1.06] font-semibold text-ink sm:text-5xl"
            >
              42′, 45′ &amp; 47′ Floor Plans, Price List &amp; Site Plan
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Evaluating a 42′, 45′ or 47′ detached home by Trinity Point at
            Countryside &amp; McVean? Tell {CONTACT.team} which documents you
            want first — we’ll send them the moment Trinity Point issues the
            release package.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BUYER_RESOURCES.map((resource) => (
            <article
              key={resource.id}
              className="relative flex flex-col overflow-hidden rounded-md border border-valley/25 bg-white transition-colors hover:border-valley/65 focus-within:border-valley"
            >
              <ResourcePreview kind={resource.preview} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-2xl leading-tight font-semibold text-ink">
                  {resource.title}
                </h3>
                <p className="mt-2 grow text-sm leading-relaxed text-muted">
                  {resource.description}
                </p>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-controls={dialogId}
                  onClick={() => {
                    trackResourceOpen(resource.id, resource.title);
                    setSelected(resource);
                  }}
                  className="buyer-resource-action mt-4 flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-sm border border-valley/55 px-3 py-2.5 text-left text-xs font-bold text-forest transition-colors hover:bg-mist after:absolute after:inset-0 after:content-['']"
                >
                  {resource.action}
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        id={dialogId}
        aria-labelledby={dialogHeading}
        onClose={() => setSelected(null)}
        className="buyer-resource-dialog fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto overscroll-contain rounded-md bg-white text-ink shadow-2xl backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-forest/70"
      >
        {selected && (
          <>
            <RegisterForm
              variant="light"
              compact
              formName="buyer_resource"
              requestedResource={selected.id}
              headingId={dialogHeading}
              heading={`Request ${selected.title}`}
              subheading={`Enter your contact details. ${CONTACT.team} will send ${selected.title.toLowerCase()} as soon as Trinity Point releases them.`}
            />
            <button
              type="button"
              aria-label="Close request form"
              onClick={() => dialog.current?.close()}
              className="absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-sm border border-valley/30 bg-white text-xl leading-none text-forest hover:bg-mist"
            >
              <span aria-hidden="true">×</span>
            </button>
          </>
        )}
      </dialog>
    </section>
  );
}
