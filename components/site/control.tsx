import { copy, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

// The console, shown: the promise and the way in, then the overview page
// (with made-up data) as wide as the screen allows, in a rounded frame with
// a soft glow. No colored ground: the picture is the highlight.
const frameClass = [
  'overflow-hidden rounded-2xl border border-line2 bg-panel p-1.5 md:rounded-[22px] md:p-2.5',
  'shadow-[0_0_0_1px_rgba(185,162,255,0.12),0_30px_90px_-30px_rgba(106,53,230,0.55)]',
].join(' ');

export function Control({ locale }: { locale: Locale }) {
  const t = copy[locale].control;

  return (
    <section className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-4 pt-14 md:flex-row md:items-end md:justify-between md:gap-10 md:px-6 md:pt-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-brandtext">{t.eyebrow}</p>

          <h2 className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-ink md:text-[40px]">{t.title}</h2>

          <p className="text-[16px] leading-relaxed text-sub md:text-[17px]">{t.text}</p>
        </div>

        <a href={site.app} className="btn-buy flex-none whitespace-nowrap rounded-xl px-6 py-3.5 text-center text-[16px] font-bold">
          {t.cta}
        </a>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 pb-14 pt-8 md:px-6 md:pb-24 md:pt-12">
        <div className={frameClass}>
          <img
            src="/screens/overview-1440.webp"
            srcSet="/screens/overview-1440.webp 1440w, /screens/overview-2880.webp 2880w"
            sizes="(min-width: 1440px) 1380px, 96vw"
            alt={t.alt}
            width={1440}
            height={1000}
            loading="lazy"
            className="block h-auto w-full rounded-xl md:rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
