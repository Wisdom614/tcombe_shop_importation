'use client';

import { useLanguage } from '@/lib/i18n/language-provider';
import type { Lang } from '@/lib/i18n/types';

export function LanguageSwitcher({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { lang, setLang } = useLanguage();
  const base =
    tone === 'dark'
      ? 'border-charcoal/25 text-charcoal'
      : 'border-paper/40 text-paper';

  const btn = (target: Lang, label: string) => {
    const active = lang === target;
    return (
      <button
        type="button"
        onClick={() => setLang(target)}
        aria-pressed={active}
        className={`px-2.5 py-1 font-tech text-[11px] tracking-label uppercase transition-colors duration-200 ${
          active
            ? 'bg-tsi-green text-white'
            : tone === 'dark'
              ? 'text-charcoal/70 hover:text-charcoal'
              : 'text-paper/70 hover:text-paper'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div
      className={`flex items-center overflow-hidden rounded-full border ${base}`}
      role="group"
      aria-label="Language switcher"
    >
      {btn('fr', 'FR')}
      <span className="w-px self-stretch bg-current opacity-25" aria-hidden />
      {btn('en', 'EN')}
    </div>
  );
}
