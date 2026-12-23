/** Local interface translations. Records, form values and storage are never rewritten. */
export function resolveLanguage(languages = []) {
  for (const value of languages) {
    const code = String(value).toLowerCase().split(/[-_]/)[0];
    if (code === 'es' || code === 'en') return code;
  }
  return languages.length ? 'en' : 'es';
}

// The build renders all interface text as Spanish HTML. Index only translated
// strings once, keeping the original spacing and leaving form values alone.
function collectTranslations(dictionary) {
  const entries = [];
  function register(original, write) {
    const key = original.trim().replace(/\s+/g, ' ');
    if (!Object.hasOwn(dictionary, key)) return;
    const english = original.replace(original.trim(), () => dictionary[key]);
    entries.push({ es: original, en: english, write });
  }

  register(document.title, value => { document.title = value; });
  const skip = 'script, style, textarea, option:not([value]), code, pre, [translate="no"], [data-user-content], [contenteditable]';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.data.trim() && !node.parentElement.closest(skip)) {
        register(node.data, value => { node.data = value; });
      }
    } else if (!node.closest(skip)) {
      for (const attr of ['aria-label', 'title', 'placeholder', 'alt']) {
        if (node.hasAttribute(attr)) register(node.getAttribute(attr), value => node.setAttribute(attr, value));
      }
    }
  }
  return entries;
}

export function startSystemLanguage(dictionary) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  let entries;
  const change = () => {
    const preferences = navigator.languages?.length ? navigator.languages : [navigator.language].filter(Boolean);
    const language = resolveLanguage(preferences);
    document.documentElement.lang = language;
    document.documentElement.dataset.systemLanguage = language;
    if (language === 'en') entries ??= collectTranslations(dictionary);
    for (const entry of entries ?? []) entry.write(entry[language]);
  };
  change();
  window.addEventListener('languagechange', change);
  return () => window.removeEventListener('languagechange', change);
}
