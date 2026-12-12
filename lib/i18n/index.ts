import { Dictionary, Lang } from './types';
import { fr } from './fr';
import { en } from './en';

export const dictionaries: Record<Lang, Dictionary> = { fr, en };
export type { Lang, Dictionary };
export * from './types';

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang] ?? fr;
}
