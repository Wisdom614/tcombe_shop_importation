'use client';

import { TsiLogo } from '@/components/brand/tsi-logo';

export function SectionHeader({
  index,
  title,
  lead,
  tone = 'dark',
}: {
  index: string;
  title: string;
  lead?: string;
  tone?: 'dark' | 'light';
}) {
  const text = tone === 'dark' ? 'text-charcoal' : 'text-paper';
  const sub = tone === 'dark' ? 'text-charcoal-muted' : 'text-paper/70';
  const line = tone === 'dark' ? 'bg-charcoal/20' : 'bg-paper/30';
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-tech text-[11px] tracking-label uppercase text-tsi-green font-semibold">
          {index}
        </span>
        <span className={`h-px flex-1 ${line}`} />
        <TsiLogo size={22} tone={tone === 'dark' ? 'dark' : 'light'} className="opacity-60" />
      </div>
      <h2 className={`font-display text-3xl md:text-5xl leading-[1.08] tracking-tightest font-extrabold ${text}`}>
        {title}
      </h2>
      {lead ? <p className={`mt-4 max-w-2xl text-base md:text-lg ${sub}`}>{lead}</p> : null}
    </div>
  );
}
