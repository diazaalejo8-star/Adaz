/* ADAZ terminology guard: normalize legacy wording in visible UI, including dynamically rendered text. */
(() => {
  'use strict';
  const normalize = value => String(value).replace(/\boro\s+lamina\b/gi, match =>
    /^[O]/.test(match) ? 'Oro Laminado' : 'oro laminado'
  );
  const normalizeNode = node => {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const next = normalize(node.nodeValue || '');
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    for (const attr of ['placeholder', 'title', 'aria-label', 'alt', 'value']) {
      if (node.hasAttribute && node.hasAttribute(attr)) {
        const oldValue = node.getAttribute(attr);
        const nextValue = normalize(oldValue);
        if (nextValue !== oldValue) node.setAttribute(attr, nextValue);
      }
    }
    for (const child of node.childNodes) normalizeNode(child);
  };
  const run = () => normalizeNode(document.body);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') normalizeNode(record.target);
      for (const node of record.addedNodes || []) normalizeNode(node);
    }
  });
  const start = () => {
    if (document.body) observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();