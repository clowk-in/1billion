import { Calculator } from '@/components/site/calculator';
import { copy, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

// The first screen of the landing page, almost a hero: the promise in one
// line, then the calculator, wider than the text, with the pack for that use
// beside the estimate, and the row of the packs under it. A visitor from a
// post on a phone sees the price before anything else. The top padding
// leaves room for the fixed header.
export function Pricing({ locale }: { locale: Locale }) {
  const t = copy[locale].pricing;

  return (
    <section id="pricing" className="flex scroll-mt-20 flex-col gap-6 pb-14 pt-[calc(env(safe-area-inset-top)+96px)] md:gap-8 md:pb-20 md:pt-[calc(env(safe-area-inset-top)+112px)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 md:px-6">
        <p className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-brandtext">{t.eyebrow}</p>

        <h1 className="max-w-3xl font-display text-[30px] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink md:text-[48px]">{t.title}</h1>

        <p className="max-w-3xl text-[15.5px] leading-relaxed text-sub md:text-[17px]">{t.text}</p>
      </div>

      <Calculator locale={locale} />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 md:gap-8 md:px-6">
        <p className="text-center text-[14.5px] leading-relaxed text-sub">
          <b className="font-semibold text-ink">{t.validity.strong}</b> {t.validity.rest}
          <br />
          {t.validity.card}
        </p>

        <div className="flex flex-col items-start gap-4 rounded-xl border border-brand bg-brandwash/40 p-5 md:flex-row md:items-center md:justify-between md:p-6">
          <div className="flex min-w-0 flex-col gap-1">
            <h2 className="text-[17px] font-semibold text-ink">{t.free.title}</h2>

            <p className="text-[14.5px] leading-relaxed text-sub">{t.free.text}</p>
          </div>

          <a href={site.app} className="btn-buy w-full flex-none rounded-md px-5 py-3 text-center text-[15px] font-semibold md:w-auto">
            {t.free.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
