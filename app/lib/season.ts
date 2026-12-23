/**
 * Temporary seasonal decoration (Christmas 2026, approved by the founder 23 Dec 2026).
 *
 * Pages are pre-rendered at build time, so the build cannot decide whether the
 * decoration shows: it would stay up until the next deploy. Instead the decoration
 * is always in the HTML but hidden by CSS, and this small script in <head> sets
 * <html data-season="christmas"> in the visitor's browser, before the page paints,
 * when the current time is inside the window. No flash, no hydration mismatch
 * (root.tsx marks <html> with suppressHydrationWarning for this attribute).
 *
 * Window: shown until the end of 6 January 2027, South African time (UTC+2).
 * Times are absolute (UTC), so the visitor's own time zone does not matter.
 *
 * For checking: add ?season=on or ?season=off to any URL to force it either way.
 *
 * After the window the code can be removed: this file, app/components/Seasonal.tsx,
 * the "Seasonal decoration" block in site.css, and the uses in root.tsx,
 * SiteChrome.tsx and home.tsx.
 */
export const SEASON_NAME = 'christmas';
export const SEASON_START = Date.parse('2026-12-01T00:00:00+02:00');
export const SEASON_END = Date.parse('2027-01-07T00:00:00+02:00'); // exclusive: through 6 January

/** True when the decoration should show at the given time. */
export function isSeasonActive(now: number, override?: string | null): boolean {
  if (override === 'on') return true;
  if (override === 'off') return false;
  return now >= SEASON_START && now < SEASON_END;
}

/** Inline <head> script. Same rule as isSeasonActive, with no imports, so it runs before paint. */
export const seasonScript = `(function(){try{var q=new URLSearchParams(location.search).get('season');var n=Date.now();if(q==='on'||(q!=='off'&&n>=${SEASON_START}&&n<${SEASON_END}))document.documentElement.setAttribute('data-season','${SEASON_NAME}');}catch(e){}})();`;
