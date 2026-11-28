'use client';

import { Check } from 'lucide-react';
import { type CSSProperties, useState } from 'react';

import { estimate, type Pack, type Pricing, type Use } from '@/lib/calculator';
import { copy, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';
import pricingFile from '@/public/pricing.json';

const pricing = pricingFile as Pricing;

type Field = keyof Use;
type Preset = 'start' | 'indie' | 'grow' | 'valid';

const presets: Record<Preset, Use> = {
  start: { send: 900, receive: 100, validation: 0, domains: 1 },
  indie: { send: 18_000, receive: 3_600, validation: 0, domains: 6 },
  grow: { send: 54_000, receive: 10_800, validation: 5_000, domains: 8 },
  valid: { send: 0, receive: 0, validation: 500_000, domains: 1 },
};

// The ends and the step of each slider. The number field takes more than max.
const ranges: Record<Field, { min: number; max: number; step: number }> = {
  send: { min: 0, max: 300_000, step: 500 },
  receive: { min: 0, max: 100_000, step: 100 },
  validation: { min: 0, max: 2_000_000, step: 1_000 },
  domains: { min: 1, max: 20, step: 1 },
};

const fields: Field[] = ['send', 'receive', 'validation', 'domains'];

export function Calculator({ locale }: { locale: Locale }) {
  const t = copy[locale].pricing;

  const [use, setUse] = useState<Use>(presets.indie);
  const [preset, setPreset] = useState<Preset | null>('indie');

  const result = estimate(pricing, use);
  const number = (value: number) => Math.round(value).toLocaleString(t.numbers);
  const money = (cents: number) => `R$ ${(cents / 100).toLocaleString(t.numbers, { minimumFractionDigits: cents % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;
  const nameOf = (pack: Pack) => t.packNames[pack.id] ?? pack.name;

  const lasts = (months: number) => {
    if (!Number.isFinite(months)) return t.lasts.forever;

    if (months < 1) return t.lasts.under;

    if (months >= 120) return t.lasts.over;

    if (months >= 24) return t.lasts.years(Math.round(months / 12));

    const rounded = months < 10 ? Math.round(months * 10) / 10 : Math.round(months);

    return t.lasts.months(rounded.toLocaleString(t.numbers), rounded === 1);
  };

  const change = (field: Field, value: number) => {
    setUse({ ...use, [field]: Math.max(ranges[field].min, Number.isFinite(value) ? value : 0) });
    setPreset(null);
  };

  const pick = (name: Preset) => {
    setUse(presets[name]);
    setPreset(name);
  };

  const notes: Record<Field, string> = {
    send: t.fields.send.note(number(pricing.costs.send)),
    receive: t.fields.receive.note(number(pricing.costs.receive), number(pricing.costs.forward)),
    validation: t.fields.validation.note(number(pricing.costs.validation)),
    domains: t.fields.domains.note(String(pricing.free.domains)),
  };

  const picked = result.rows.find(row => row.pack.id === result.pick?.id);

  const verdict = picked
    ? t.verdict(nameOf(picked.pack), lasts(picked.months))
    : t.freeFits(number(pricing.free.daily_credits));

  return (
    <div className="flex flex-col gap-4">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-6">
        <div className="overflow-hidden rounded-2xl border border-line2 bg-panel shadow-[0_0_0_1px_rgba(185,162,255,0.1),0_30px_90px_-40px_rgba(106,53,230,0.55)]">
          <div role="group" aria-label={t.scenarios} className="flex flex-wrap gap-2 border-b border-line p-4 md:px-6">
            {(Object.keys(presets) as Preset[]).map(name => (
              <button
                key={name}
                type="button"
                aria-pressed={preset === name}
                onClick={() => pick(name)}
                className="calc-preset rounded-full border border-line2 px-3.5 py-1.5 text-[13px] font-medium text-ink hover:bg-panel2"
              >
                {t.presets[name]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)_minmax(0,0.85fr)]">
            <div className="flex min-w-0 flex-col gap-4 border-b border-line p-4 md:border-r md:p-6 xl:border-b-0">
              {fields.map(field => (
                <Slider
                  key={field}
                  id={`calc-${field}`}
                  label={t.fields[field].label}
                  note={notes[field]}
                  value={use[field]}
                  range={ranges[field]}
                  number={number}
                  onChange={value => change(field, value)}
                />
              ))}
            </div>

            <div aria-live="polite" className="flex min-w-0 flex-col gap-2.5 border-b border-line bg-panel2/60 p-4 md:p-6 xl:border-b-0 xl:border-r">
              <b className="text-[15px] text-ink">{t.estimate}</b>

              <Sum label={t.sums.send} value={number(result.sums.send)} />
              <Sum label={t.sums.receive} value={number(result.sums.receive)} />
              <Sum label={t.sums.validation} value={number(result.sums.validation)} />

              <div className="flex justify-between gap-3 border-t border-line2 pt-2.5 text-[15px] font-semibold text-ink">
                <span>{t.month}</span>
                <span className="font-mono tabular-nums">{number(result.month)}</span>
              </div>

              <div className="flex justify-between gap-3 text-[14px] text-sub">
                <span>{t.setup}</span>
                <span className="font-mono tabular-nums">{number(result.setup)}</span>
              </div>

              <p className="mt-auto pt-3 text-[12.5px] text-sub">{t.estimateNote}</p>
            </div>

            <div aria-live="polite" className="flex min-w-0 flex-col gap-3 bg-ok/[0.07] p-4 md:col-span-2 md:p-6 xl:col-span-1">
              <span className="inline-flex w-fit items-center gap-1 rounded-full border border-ok/50 bg-ok/10 px-2.5 py-0.5 text-[12px] font-semibold text-ok">
                <Check size={13} aria-hidden="true" />
                {t.recommended}
              </span>

              <h2 className="text-[20px] font-semibold text-ink">{picked ? nameOf(picked.pack) : t.free.title}</h2>

              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-[44px] font-extrabold leading-none tracking-[-0.03em] text-ink">{money(picked ? picked.pack.price_cents : 0)}</span>
                <span className="text-[13px] text-sub">{picked ? t.once : ''}</span>
              </div>

              <p className="font-mono text-[14px] tabular-nums text-ink">
                {picked ? t.credits(number(picked.pack.credits)) : t.freeDaily(number(pricing.free.daily_credits))}
              </p>

              <p className="text-[14.5px] leading-relaxed text-sub">{verdict}</p>

              <a
                href={picked ? `${site.app}/buy?pack=${picked.pack.id}` : site.app}
                className="btn-buy mt-auto rounded-md px-5 py-3.5 text-center text-[16px] font-bold"
              >
                {picked ? t.buy(nameOf(picked.pack)) : t.free.cta}
              </a>
            </div>
          </div>
        </div>
      </div>

      <p className="mx-auto w-full max-w-3xl px-4 py-2 text-center text-[15.5px] leading-relaxed text-sub md:px-6 md:py-4 md:text-[17px]">{t.text}</p>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 px-4 md:grid-cols-3 md:px-6">
        {result.rows.map(({ pack, months }) => {
          const on = pack.id === result.pick?.id;
          const frame = on ? 'border-ok/50 bg-ok/[0.07]' : 'border-line bg-panel';

          return (
            <div key={pack.id} className={`flex min-w-0 flex-col gap-3 rounded-xl border p-5 ${frame}`}>
              <div className="flex min-h-[26px] items-center justify-between gap-3">
                <h3 className="text-[16px] font-semibold text-ink">{nameOf(pack)}</h3>

                {on && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-ok/50 bg-ok/10 px-2.5 py-0.5 text-[12px] font-semibold text-ok">
                    <Check size={13} aria-hidden="true" />
                    {t.recommended}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-[28px] font-extrabold tracking-[-0.03em] text-ink">{money(pack.price_cents)}</span>
                <span className="text-[13px] text-sub">{t.once}</span>
              </div>

              <p className="font-mono text-[13.5px] tabular-nums text-ink">{t.credits(number(pack.credits))}</p>

              <ul className="flex flex-col gap-1.5 text-[14px] text-sub">
                <li>{t.sends(number(pack.credits / pricing.costs.send))}</li>
                <li>{t.validations(number(pack.credits / pricing.costs.validation))}</li>
                <li>{t.perMillion(money(Math.round((pack.price_cents * 1_000_000) / pack.credits)))}</li>
              </ul>

              <p className="min-h-[20px] text-[13px] text-sub">{months <= 0 ? t.packShort : t.packLasts(lasts(months))}</p>

              <a
                href={`${site.app}/buy?pack=${pack.id}`}
                className="mt-auto rounded-md border border-line2 px-5 py-2.5 text-center text-[15px] font-semibold text-ink hover:bg-panel2"
              >
                {t.buy(nameOf(pack))}
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}

type SliderProps = {
  id: string;
  label: string;
  note: string;
  value: number;
  range: { min: number; max: number; step: number };
  number: (value: number) => string;
  onChange: (value: number) => void;
};

function Slider({ id, label, note, value, range, number, onChange }: SliderProps) {
  const share = ((Math.min(value, range.max) - range.min) / (range.max - range.min)) * 100;
  const fill = { '--fill': `${Math.max(0, Math.min(100, share))}%` } as CSSProperties;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_104px] items-center gap-x-3 gap-y-1">
      <label htmlFor={id} className="col-span-2 flex flex-wrap justify-between gap-x-3 text-[14px] text-ink">
        {label}
        <span className="font-mono text-[12px] text-sub">{note}</span>
      </label>

      <input
        id={id}
        type="range"
        className="calc-range"
        style={fill}
        min={range.min}
        max={range.max}
        step={range.step}
        value={Math.min(value, range.max)}
        onChange={event => onChange(Number(event.target.value))}
      />

      <input
        type="number"
        inputMode="numeric"
        aria-label={label}
        className="h-9 w-full rounded-md border border-line2 bg-bg px-2.5 text-right font-mono text-[13.5px] tabular-nums text-ink outline-none focus:border-brandtext"
        min={range.min}
        step={range.step}
        value={value}
        onChange={event => onChange(Number(event.target.value))}
      />

      <div aria-hidden="true" className="-mt-1 flex justify-between font-mono text-[11px] text-sub/70">
        <span>{number(range.min)}</span>
        <span>{number(range.max)}</span>
      </div>
    </div>
  );
}

function Sum({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 text-[14.5px] text-ink">
      <span>{label}</span>
      <span className="font-mono tabular-nums">{value}</span>
    </div>
  );
}
