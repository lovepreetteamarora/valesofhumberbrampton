import { FAQ } from "@/lib/project";

export function FaqAccordion() {
  return (
    <div className="divide-y divide-tp-stone border-t border-b border-tp-stone">
      {FAQ.map((item, idx) => (
        <details key={item.q} open={idx === 0} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
            <span className="font-serif text-xl font-semibold text-tp-ink transition-colors group-hover:text-tp-cyan-deep sm:text-2xl">
              {item.q}
            </span>
            <span
              aria-hidden="true"
              className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-tp-slate/40 text-lg font-medium text-tp-ink transition-transform duration-200 group-hover:border-tp-coral group-hover:bg-tp-coral group-hover:text-tp-obsidian"
            >
              +
            </span>
          </summary>
          <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-tp-muted sm:text-base">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
