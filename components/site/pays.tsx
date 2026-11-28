import type { LucideIcon } from 'lucide-react';
import { BadgeCheck, Globe, Inbox, Send, Webhook } from 'lucide-react';

import { copy, type Locale } from '@/lib/i18n';

// The icon of each thing that the credits pay for, in the order of copy.pays.items.
const icons: LucideIcon[] = [Send, Inbox, BadgeCheck, Webhook, Globe];

// What one balance of credits pays for: the product, told by its prices.
export function Pays({ locale }: { locale: Locale }) {
  const t = copy[locale].pays;

  return (
    <section className="border-t border-line bg-deep/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6 md:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-brandtext">{t.eyebrow}</p>

          <h2 className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-ink md:text-[40px]">{t.title}</h2>

          <p className="text-[16px] leading-relaxed text-sub md:text-[17px]">{t.text}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, index) => (
            <PayCard key={item.title} {...item} icon={icons[index]} />
          ))}

          <div className="flex min-w-0 items-center rounded-2xl border border-dashed border-line2 p-6">
            <p className="text-[15px] leading-relaxed text-sub">{t.free}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PayCard({ title, text, cost, icon: Icon }: { title: string; text: string; cost: string; icon: LucideIcon }) {
  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-line bg-panel p-6">
      <div className="flex items-center gap-3">
        <span className="flex size-10 flex-none items-center justify-center rounded-xl bg-brandwash text-brandtext">
          <Icon size={19} aria-hidden="true" />
        </span>

        <h3 className="text-[17px] font-semibold text-ink">{title}</h3>
      </div>

      <p className="text-[15px] leading-relaxed text-sub">{text}</p>

      <p className="mt-auto border-t border-line pt-3 font-mono text-[12.5px] text-brandtext">{cost}</p>
    </div>
  );
}
