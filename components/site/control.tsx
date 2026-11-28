import { copy, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

// The console, shown: the overview page (with made-up data) rises from the
// bottom of a purple card, under the promise and the way in. On a phone the
// picture keeps a width that can be read, and the card cuts its right side.
const cardClass = [
  'relative flex flex-col gap-8 overflow-hidden rounded-[28px] border border-white/10 px-6 pt-8 md:gap-12 md:px-14 md:pt-14',
  'bg-[radial-gradient(ellipse_at_80%_0%,rgba(185,162,255,0.28),transparent_55%),linear-gradient(135deg,#2a1268_0%,#4320ad_50%,#6a35e6_100%)]',
].join(' ');

export function Control({ locale }: { locale: Locale }) {
  const t = copy[locale].control;

  return (
    <section className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6 md:py-24">
        <div className={cardClass}>
          <div className="flex flex-col items-start gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="flex max-w-2xl flex-col gap-3">
              <p className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-white/80">{t.eyebrow}</p>

              <h2 className="font-display text-[30px] font-extrabold leading-[1.05] tracking-[-0.035em] text-white md:text-[48px]">{t.title}</h2>

              <p className="text-[16px] leading-relaxed text-white/85 md:text-[17px]">{t.text}</p>
            </div>

            <a href={site.app} className="btn-buy flex-none whitespace-nowrap rounded-xl px-6 py-3.5 text-center text-[16px] font-bold">
              {t.cta}
            </a>
          </div>

          <img
            src="/screens/overview-1440.webp"
            srcSet="/screens/overview-1440.webp 1440w, /screens/overview-2880.webp 2880w"
            sizes="(min-width: 1152px) 1040px, 92vw"
            alt={t.alt}
            width={1440}
            height={1000}
            loading="lazy"
            className="-mb-px block h-auto w-[680px] max-w-none rounded-t-xl border border-b-0 border-white/15 shadow-[0_-18px_60px_-20px_rgba(12,4,40,0.7)] md:w-full"
          />
        </div>
      </div>
    </section>
  );
}
