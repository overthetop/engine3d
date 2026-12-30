/** Put the choices of the user in the address, so that a reload or a shared link opens the same page. */
export function setAddress({ engine, lang }: { engine?: string; lang?: string }): void {
  const url = new URL(location.href);
  if (engine) url.hash = engine;
  if (lang) url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}
