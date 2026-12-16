import pl from './pl.json';
import en from './en.json';

export type Locale = 'pl' | 'en';

const translations = { pl, en };

export function getTranslations(locale: Locale) {
  return translations[locale];
}

export const defaultLocale: Locale = 'pl';

export function getLocalizedPath(locale: Locale, path: string = ''): string {
  // Polish is the default locale (root), English has /en/ prefix
  if (locale === 'pl') {
    return path || '/';
  }
  return `/en${path}`;
}

const staticPathPairs: ReadonlyArray<readonly [pl: string, en: string]> = [
  ['/', '/en/'],
  ['/portfolio', '/en/portfolio'],
  ['/kontakt', '/en/contact'],
  ['/uslugi', '/en/services'],
  ['/trening-personalny', '/en/personal-training'],
];

const normalizePath = (path: string): string => {
  const trimmed = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return trimmed === '/en' ? '/en/' : trimmed;
};

/**
 * Returns the full path of the page's counterpart in the other locale,
 * or null when the page has none.
 */
export function getCounterpartPath(pathname: string): string | null {
  const path = normalizePath(pathname);

  for (const [pl, en] of staticPathPairs) {
    if (path === pl) return en;
    if (path === en) return pl;
  }

  const plCase = path.match(/^\/realizacje\/([^/]+)$/);
  if (plCase) return `/en/case-studies/${plCase[1]}`;
  const enCase = path.match(/^\/en\/case-studies\/([^/]+)$/);
  if (enCase) return `/realizacje/${enCase[1]}`;

  return null;
}

/** True for case-study detail pages in either locale. */
export const isCaseStudyPath = (pathname: string): boolean =>
  /^\/(en\/case-studies|realizacje)\/[^/]+\/?$/.test(pathname);
