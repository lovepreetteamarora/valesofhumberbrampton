import { FAQ } from "@/lib/project";

export function FaqAccordion() {
  return (
    <div className="divide-y divide-valley/20 border-t border-b border-valley/20">
      {FAQ.map((item, idx) => (
        <details key={item.q} open={idx === 0} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
            <span className="font-serif text-xl font-semibold text-ink transition-colors group-hover:text-valley sm:text-2xl">
              {item.q}
            </span>
            <span
              aria-hidden="true"
              className="faq-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-valley/30 text-lg font-medium text-valley transition-transform duration-200 group-hover:border-valley group-hover:bg-valley group-hover:text-white"
            >
              +
            </span>
          </summary>
          <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
