import type { ReactNode } from 'react';

import { copy, type Locale } from '@/lib/i18n';

type Copy = (typeof copy)['en']['why'];

// The color of each result in the two mono tables, and of each step of the journey.
const checkTones = ['text-ok', 'text-amber', 'text-[#ff8a8a]', 'text-[#ff8a8a]'];
const retryTones = ['text-ok', 'text-ok', 'text-amber', 'text-sub'];
const journeyTones = ['bg-brandtext', 'bg-brandtext', 'bg-amber', 'bg-ok'];

// Why the price is low: our own servers (the two routes side by side), no
// monthly fee, and a balance that stays.
export function Cheaper({ locale }: { locale: Locale }) {
  const t = copy[locale].why;

  return (
    <section className="border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 md:px-6 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-ok">{t.cheaper.eyebrow}</p>

            <h2 className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-ink md:text-[40px]">{t.cheaper.title}</h2>

            <p className="text-[16px] leading-relaxed text-sub md:text-[17px]">{t.cheaper.text}</p>
          </div>

          <ul className="flex flex-col gap-4">
            {t.cheaper.points.map(point => (
              <li key={point.title} className="flex flex-col gap-1 border-l-2 border-brandtext/60 pl-4">
                <span className="text-[16px] font-semibold text-ink">{point.title}</span>

                <span className="text-[15px] leading-relaxed text-sub">{point.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
          <RouteCard title={t.relay.title} note={t.relay.note} hops={t.relay.hops} />

          <RouteCard title={t.ours.title} note={t.ours.note} hops={t.ours.hops} strong />
        </div>
      </div>
    </section>
  );
}

// What makes the mail arrive, and what tells you when it did not: three
// cards, each with a small proof under its text.
export function Reliable({ locale }: { locale: Locale }) {
  const t = copy[locale].why;

  const proofs: ReactNode[] = [
    <MonoTable key="checks" rows={t.checks} tones={checkTones} />,
    <Timeline key="journey" steps={t.journey} />,
    <MonoTable key="retries" rows={t.retries} tones={retryTones} />,
  ];

  return (
    <section className="border-t border-line bg-deep/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6 md:py-24">
        <div className="flex max-w-3xl flex-col gap-3">
          <p className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-amber">{t.reliable.eyebrow}</p>

          <h2 className="font-display text-[30px] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink md:text-[48px]">
            {t.reliable.title} <span className="text-brandtext">{t.reliable.accent}</span>
          </h2>

          <p className="text-[16px] leading-relaxed text-sub md:text-[17px]">{t.reliable.text}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {t.reliable.cards.map((card, index) => (
            <div key={card.title} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line bg-panel p-6">
              <div className="flex flex-col gap-2">
                <h3 className="text-[18px] font-semibold leading-snug text-ink">{card.title}</h3>

                <p className="text-[15px] leading-relaxed text-sub">{card.text}</p>
              </div>

              <div className="mt-auto border-t border-line pt-4">{proofs[index]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RouteCard({ title, note, hops, strong }: { title: string; note: string; hops: string[]; strong?: boolean }) {
  const frame = strong
    ? 'border-brandtext/60 shadow-[0_0_0_1px_rgba(185,162,255,0.25),0_18px_40px_-18px_rgba(106,53,230,0.6)]'
    : 'border-line';

  const titleTone = strong ? 'text-brandtext' : 'text-ink';

  return (
    <div className={`flex flex-col items-center gap-5 rounded-2xl border bg-panel px-5 py-6 ${frame}`}>
      <ol className="flex w-full flex-col items-center">
        {hops.map((hop, index) => (
          <Hop key={hop} label={hop} first={index === 0} strong={strong && index === 1} />
        ))}
      </ol>

      <div className="flex flex-col items-center gap-1 text-center">
        <span className={`text-[16px] font-semibold ${titleTone}`}>{title}</span>

        <span className="text-[13px] text-sub">{note}</span>
      </div>
    </div>
  );
}

function Hop({ label, first, strong }: { label: string; first: boolean; strong?: boolean }) {
  const box = strong ? 'border-brandtext/70 bg-brandwash text-ink' : 'border-line2 bg-panel2 text-sub';

  return (
    <li className="flex flex-col items-center">
      {!first && <span className="h-5 w-px bg-line2" aria-hidden="true" />}

      <span className={`rounded-lg border px-3 py-1.5 font-mono text-[12px] ${box}`}>{label}</span>
    </li>
  );
}

type MonoRow = { left: string; right: string };

function MonoTable({ rows, tones }: { rows: MonoRow[]; tones: string[] }) {
  return (
    <ul className="flex flex-col">
      {rows.map((row, index) => (
        <li key={row.left} className={`flex flex-col gap-0.5 py-2.5 font-mono text-[12.5px] ${index > 0 ? 'border-t border-line' : ''}`}>
          <span className="text-ink">{row.left}</span>

          <span className={tones[index]}>{row.right}</span>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ steps }: { steps: Copy['journey'] }) {
  return (
    <ol className="flex flex-col">
      {steps.map((step, index) => (
        <li key={step.status} className="flex gap-3.5">
          <div className="flex flex-col items-center">
            <span className={`mt-1.5 size-2.5 flex-none rounded-full ${journeyTones[index]}`} aria-hidden="true" />

            {index < steps.length - 1 && <span className="w-px flex-1 bg-line2" aria-hidden="true" />}
          </div>

          <div className="flex flex-col gap-0.5 pb-4">
            <span className="font-mono text-[13px] text-ink">{step.status}</span>

            <span className="text-[13px] text-sub">{step.text}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
