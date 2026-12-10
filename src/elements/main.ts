import { ApplicationRef, provideZonelessChangeDetection } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { Carpeta, carpetaDe } from './carpetas.generated';
import { defineRamaElement, isInner, markInnerElements, registerSelectors } from './rama-element';

// rama.js es el núcleo: busca en la página las etiquetas <rama-*> y carga solo la carpeta de cada una
// (button/button.js, modal/modal.js…), la misma división que @medialab-proyectos/rama/<carpeta> en Angular.
// Las etiquetas que se agregan después (innerHTML, appendChild) se cargan al aparecer.
const selectors = Object.keys(carpetaDe);
const all = selectors.join(',');
const loading = new Map<Carpeta, Promise<void>>();

function load(app: ApplicationRef, root: ParentNode): Promise<void>[] {
  const found = [...root.querySelectorAll(all)];
  if (root instanceof Element && root.matches(all)) found.unshift(root);
  const out: Promise<void>[] = [];
  for (const el of found) {
    const tag = el.localName;
    if (customElements.get(tag) || isInner(el)) continue;
    const carpeta = carpetaDe[tag];
    let p = loading.get(carpeta);
    if (!p) {
      p = carpeta().then(m => { for (const c of m.components) defineRamaElement(c, app); });
      p.catch(err => console.error(`Rama: no se pudo cargar <${tag}>.`, err));
      loading.set(carpeta, p);
    }
    out.push(p);
  }
  return out;
}

createApplication({ providers: [provideZonelessChangeDetection()] })
  .then(async app => {
    markInnerElements(app);
    registerSelectors(selectors);
    new MutationObserver(records => {
      for (const r of records) for (const n of r.addedNodes) if (n instanceof Element) load(app, n);
    }).observe(document.documentElement, { childList: true, subtree: true });
    await Promise.allSettled(load(app, document));
    document.dispatchEvent(new CustomEvent('rama:ready'));
  })
  .catch(err => console.error(err));
