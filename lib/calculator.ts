// The arithmetic of the pricing calculator: the credits of a month of use, the
// setup, and the pack that fits. The numbers come from public/pricing.json,
// a copy of the price file of the service.

export type Pack = { id: string; name: string; credits: number; price_cents: number };

export type Pricing = {
  currency: string;
  validity_months: number;
  free: { daily_credits: number; domains: number };
  costs: { send: number; receive: number; forward: number; webhook: number; validation: number; domain: number; receiving: number };
  packs: Pack[];
};

export type Use = { send: number; receive: number; validation: number; domains: number };

export type Estimate = {
  sums: { send: number; receive: number; validation: number };
  month: number;
  setup: number;
  // True when the free credits of each day pay for this use.
  free: boolean;
  // Each pack with the months it lasts after the setup; Infinity with no use.
  rows: { pack: Pack; months: number }[];
  // The smallest pack that lasts FIT_MONTHS, or the biggest one; null when free.
  pick: Pack | null;
};

// The smallest pack that lasts this long is the one we point to.
export const FIT_MONTHS = 3;

export function estimate(pricing: Pricing, use: Use): Estimate {
  const { costs, free, packs } = pricing;

  const sums = {
    send: use.send * costs.send,
    receive: use.receive * costs.receive,
    validation: use.validation * costs.validation,
  };

  const month = sums.send + sums.receive + sums.validation;
  const extra = Math.max(0, use.domains - free.domains);
  const setup = extra * (costs.domain + costs.receiving);

  const rows = packs.map(pack => ({ pack, months: month > 0 ? (pack.credits - setup) / month : Infinity }));
  const fits = setup === 0 && month <= free.daily_credits * 30;
  const pick = fits ? null : (rows.find(row => row.months >= FIT_MONTHS) ?? rows[rows.length - 1]).pack;

  return { sums, month, setup, free: fits, rows, pick };
}
