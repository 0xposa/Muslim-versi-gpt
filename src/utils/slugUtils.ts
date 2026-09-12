/**
 * Utility functions for generating and matching URL-safe slugs for Surahs.
 */
export function toSurahSlug(input: string | number): string {
  if (typeof input === 'number') return String(input);
  if (!input) return '';
  return input.replace(/\.json$/i, '').toLowerCase().replace(/[’`'ʻʼ]/g, '').replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '');
}
export function matchesSurahSlug(candidateNameOrFile: string, searchSlug: string): boolean {
  if (!candidateNameOrFile || !searchSlug) return false;
  return toSurahSlug(candidateNameOrFile) === toSurahSlug(searchSlug);
}
