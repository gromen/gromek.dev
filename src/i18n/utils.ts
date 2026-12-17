import pl from './pl.json';
import en from './en.json';

export type Locale = 'pl' | 'en';

/** Polish typography: keeps one-letter words ("w", "i", "z"...) and "10 lat" together on one line. */
export const nbsp = (text: string): string =>
  text.replace(/(?<![\p{L}\p{N}])([aiouwz]) /giu, '$1\u00a0').replace(/(\d) (?=lat|minut)/g, '$1\u00a0');

const withNbsp = <T>(messages: T): T =>
  JSON.parse(JSON.stringify(messages), (_key, value) => (typeof value === 'string' ? nbsp(value) : value));

const translations = { pl: withNbsp(pl), en };

export function getTranslations(locale: Locale) {
  return translations[locale];
}

export const defaultLocale: Locale = 'pl';

export function getLocalizedPath(locale: Locale, path: string = ''): string {
  // Polish is the default locale (root), English has /en/ prefix.
  // The trailing slash matches the canonical URLs and saves a redirect on every click.
  const fullPath = locale === 'pl' ? path : `/en${path}`;
  return fullPath.endsWith('/') ? fullPath : `${fullPath}/`;
}

const staticPathPairs: ReadonlyArray<readonly [pl: string, en: string]> = [
  ['/', '/en/'],
  ['/portfolio', '/en/portfolio'],
  ['/kontakt', '/en/contact'],
  ['/uslugi', '/en/services'],
  ['/polityka-prywatnosci', '/en/privacy-policy'],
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
    if (path === pl) return getLocalizedPath('en', en.replace(/^\/en/, ''));
    if (path === en) return getLocalizedPath('pl', pl);
  }

  const plCase = path.match(/^\/realizacje\/([^/]+)$/);
  if (plCase) return `/en/case-studies/${plCase[1]}/`;
  const enCase = path.match(/^\/en\/case-studies\/([^/]+)$/);
  if (enCase) return `/realizacje/${enCase[1]}/`;

  return null;
}

/** True for case-study detail pages in either locale. */
export const isCaseStudyPath = (pathname: string): boolean =>
  /^\/(en\/case-studies|realizacje)\/[^/]+\/?$/.test(pathname);
