import { ChevronDown } from 'lucide-react';

import { copy, type Locale } from '@/lib/i18n';

// The questions of a person who is about to buy. Each one opens in place
// (details), so it works with no script.
export function Faq({ locale }: { locale: Locale }) {
  const t = copy[locale].faq;

  return (
    <section className="border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-14 md:px-6 md:py-24 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-brandtext">{t.eyebrow}</p>

          <h2 className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-ink md:text-[40px]">{t.title}</h2>
        </div>

        <div className="flex min-w-0 flex-col">
          {t.items.map(item => (
            <details key={item.q} className="faq-item border-b border-line py-4 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-semibold text-ink">
                {item.q}

                <ChevronDown size={18} className="faq-chevron flex-none text-sub transition-transform" aria-hidden="true" />
              </summary>

              <p className="mt-3 text-[15px] leading-relaxed text-sub">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
