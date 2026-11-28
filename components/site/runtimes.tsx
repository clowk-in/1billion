import type { LucideIcon } from 'lucide-react';
import { AppWindow, Braces, Cloud, CodeXml, Gem, Hexagon } from 'lucide-react';
import Link from 'next/link';

import { copy, type Locale } from '@/lib/i18n';

// The icon and the guide of each runtime, in the order of copy.runtimes.items.
const extras: { icon: LucideIcon; href: string }[] = [
  { icon: Gem, href: '/docs/sdks/ruby' },
  { icon: Hexagon, href: '/docs/sdks/javascript' },
  { icon: CodeXml, href: '/docs/sdks/go' },
  { icon: Cloud, href: '/docs/sdks/aws-lambda' },
  { icon: Braces, href: '/docs/api' },
  { icon: AppWindow, href: '/docs/sdks/javascript#front-end-apps' },
];

// One band under the send example: each runtime is a link to its guide.
export function Runtimes({ locale }: { locale: Locale }) {
  const t = copy[locale].runtimes;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-14 md:px-6 md:pb-24">
      <p className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-sub">{t.title}</p>

      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {t.items.map((item, index) => {
          const { icon: Icon, href } = extras[index];

          return (
            <li key={item.name} className="min-w-0">
              <Link href={href} className="flex items-center gap-3 rounded-xl border border-line bg-panel px-4 py-3 transition-colors hover:border-line2">
                <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-brandwash text-brandtext">
                  <Icon size={17} aria-hidden="true" />
                </span>

                <span className="flex min-w-0 flex-col">
                  <span className="text-[15px] font-semibold text-ink">{item.name}</span>

                  <span className="truncate font-mono text-[12px] text-sub">{item.how}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
