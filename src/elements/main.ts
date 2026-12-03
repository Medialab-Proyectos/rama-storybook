import { provideZonelessChangeDetection } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { components } from './components.generated';
import { defineRamaElement, markInnerElements, registerNames } from './rama-element';

// rama.js: las etiquetas <rama-*> para páginas HTML sin Angular.
createApplication({ providers: [provideZonelessChangeDetection()] })
  .then(app => {
    markInnerElements(app);
    registerNames(components);
    for (const c of components) defineRamaElement(c, app);
    document.dispatchEvent(new CustomEvent('rama:ready'));
  })
  .catch(err => console.error(err));
