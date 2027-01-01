/** Remembers, per browser, that the logo opening was already shown. */
export const SITE_ENTRY_COOKIE = 'stacklyst_entry';
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function hasPlayedEntry() {
  return (
    typeof document !== 'undefined' &&
    document.cookie.split('; ').includes(`${SITE_ENTRY_COOKIE}=1`)
  );
}

export function markEntryPlayed() {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${SITE_ENTRY_COOKIE}=1; Path=/; Max-Age=${ONE_YEAR_SECONDS}; SameSite=Lax${secure}`;
}
