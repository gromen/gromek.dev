import type { ImageMetadata } from 'astro';
import { getCollection } from 'astro:content';
import { getLocalizedPath } from '../i18n/utils';
import type { Locale } from '../i18n/utils';

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/work/*.webp', { eager: true });

/** Screens of a case study: src/assets/work/<id>-desktop.webp and <id>-mobile.webp. */
export const getWorkImage = (id: string, device: 'desktop' | 'mobile'): ImageMetadata => {
  const image = images[`../assets/work/${id}-${device}.webp`];
  if (!image) throw new Error(`Missing image: src/assets/work/${id}-${device}.webp`);
  return image.default;
};

/** Published case studies in display order; entries with `draft: true` are left out. */
export const getCaseStudies = async () =>
  (await getCollection('caseStudies', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order,
  );

export const getCaseStudyPath = (locale: Locale, id: string): string =>
  getLocalizedPath(locale, locale === 'pl' ? `/realizacje/${id}` : `/case-studies/${id}`);
