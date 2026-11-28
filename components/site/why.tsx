import type { ReactNode } from 'react';

import { copy, type Locale } from '@/lib/i18n';

type Copy = (typeof copy)['en']['why'];

// The color of each result in the two mono tables, and of each step of the journey.
const checkTones = ['text-ok', 'text-amber', 'text-[#ff8a8a]', 'text-[#ff8a8a]'];
const retryTones = ['text-ok', 'text-ok', 'text-amber', 'text-sub'];
const journeyTones = ['bg-brandtext', 'bg-brandtext', 'bg-amber', 'bg-ok'];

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
