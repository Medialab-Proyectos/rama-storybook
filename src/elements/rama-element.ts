import { ApplicationRef, ComponentRef, Injector, RendererFactory2, Type, createComponent, reflectComponentType } from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';

/** Piezas que dibuja Angular dentro de un componente (p. ej. el ícono de un botón): ya funcionan, no se vuelven a crear. */
const inner = new WeakSet<Element>();
/** Etiqueta dibujada por Angular dentro de otro componente: no necesita su carpeta. */
export function isInner(el: Element): boolean { return inner.has(el); }

export function markInnerElements(app: ApplicationRef): void {
  const factory = app.injector.get(RendererFactory2);
  const create = factory.createRenderer.bind(factory);
  const patched = new WeakSet<object>();
  factory.createRenderer = (host, type) => {
    const renderer = create(host, type);
    if (!patched.has(renderer)) {
      patched.add(renderer);
      const createElement = renderer.createElement.bind(renderer);
      renderer.createElement = (name, ns) => { const el = createElement(name, ns); inner.add(el); return el; };
    }
    return renderer;
  };
}

/** Inputs numéricos sin valor por defecto: su tipo no se puede deducir. */
const NUMERIC = new Set(['rows', 'maxLength', 'maxHeight']);
const kebab = (s: string) => s.replace(/[A-Z]/g, c => '-' + c.toLowerCase());
const refs = new WeakMap<Element, ComponentRef<unknown>>();
/** Etiquetas que otra etiqueta <rama-*> movió a su interior: al quitarse de la página (p. ej. modal cerrado) no se destruyen. */
const projected = new WeakSet<Element>();

/**
 * Publica un componente Angular como etiqueta HTML.
 * - Textos, números y sí/no: como atributos (`lead-icon="add"`, `disabled`) o propiedades.
 * - Listas y objetos: como propiedades (`el.tabs = [...]`).
 * - Salidas: eventos con el mismo nombre; el dato va en `event.detail`.
 * - Campos: `el.value`, evento `change` y valor dentro del <form> si tienen `name`.
 */
export function defineRamaElement(component: Type<unknown>, app: ApplicationRef): void {
  const mirror = reflectComponentType(component)!;
  const inputs = mirror.inputs;
  const selectors = mirror.ngContentSelectors;
  const inputNames = new Set(inputs.map(i => i.propName as string));
  const tags = () => [...registered].join(',');

  class RamaElement extends HTMLElement {
    static formAssociated = true;
    static observedAttributes = inputs.map(i => kebab(i.templateName));

    private ref: ComponentRef<unknown> | null = null;
    private pending: Record<string, unknown> = {};
    private accessor: ControlValueAccessor | null = null;
    private formValue: unknown = undefined;
    private internals = this.attachInternals();

    connectedCallback(): void {
      if (this.ref || inner.has(this)) return;
      // Propiedades asignadas antes de cargar rama.js.
      for (const name of [...inputNames, 'value']) {
        if (Object.prototype.hasOwnProperty.call(this, name)) {
          const v = (this as any)[name];
          delete (this as any)[name];
          this.pending[name] = v;
        }
      }
      const children = [...this.childNodes];
      for (const el of this.querySelectorAll(tags())) projected.add(el);
      const nodes = selectors.map(sel => sel === '*' ? [] as Node[] : children.filter(n => n instanceof Element && n.matches(sel)));
      const taken = new Set(nodes.flat());
      const rest = selectors.indexOf('*');
      if (rest >= 0) nodes[rest] = children.filter(n => !taken.has(n));
      for (const n of children) n.remove();

      const parent = this.parentElement?.closest(tags());
      this.ref = createComponent(component, {
        environmentInjector: app.injector,
        elementInjector: (parent && refs.get(parent)?.injector) ?? Injector.NULL,
        hostElement: this,
        projectableNodes: nodes,
      });
      refs.set(this, this.ref);

      for (const i of inputs) {
        const attr = kebab(i.templateName);
        if (this.hasAttribute(attr)) this.setFromAttribute(i.propName as string, this.getAttribute(attr));
      }
      const accessors = this.ref.injector.get(NG_VALUE_ACCESSOR, null, { self: true, optional: true }) as ControlValueAccessor[] | null;
      this.accessor = accessors?.[0] ?? null;
      if (this.accessor) {
        this.accessor.registerOnChange((v: unknown) => {
          this.setFormValue(v);
          this.dispatchEvent(new CustomEvent('change', { detail: v, bubbles: true }));
        });
        this.accessor.registerOnTouched(() => this.dispatchEvent(new CustomEvent('touched')));
        if (!inputNames.has('value') && this.hasAttribute('value') && !('value' in this.pending)) this.pending['value'] = this.getAttribute('value');
      }
      const pending = this.pending;
      this.pending = {};
      for (const [k, v] of Object.entries(pending)) (this as any)[k] = v;

      for (const o of mirror.outputs) {
        (this.ref.instance as any)[o.propName].subscribe((detail: unknown) => {
          if (o.templateName === 'valueChange' || o.templateName === 'checkedChange') this.setFormValue(detail);
          this.dispatchEvent(new CustomEvent(o.templateName, { detail, cancelable: true }));
        });
      }
      this.detect();
      // `title` como atributo mostraría el globo del navegador sobre todo el componente.
      if (inputNames.has('title')) this.removeAttribute('title');
    }

    private attached = false;
    /** Dibuja cuando ya están todas las propiedades obligatorias (p. ej. las columnas de la tabla). */
    private detect(): void {
      if (!this.ref) return;
      if (!this.attached) {
        try { for (const i of inputs) (this.ref.instance as any)[i.propName](); } catch { return; }
        app.attachView(this.ref.hostView);
        this.attached = true;
      }
      this.ref.changeDetectorRef.detectChanges();
    }

    disconnectedCallback(): void {
      if (projected.has(this)) return;
      queueMicrotask(() => {
        if (this.isConnected || !this.ref) return;
        this.ref.destroy();
        refs.delete(this);
        this.ref = null;
        this.attached = false;
        this.replaceChildren();
      });
    }

    attributeChangedCallback(attr: string, old: string | null, value: string | null): void {
      if (!this.ref || old === value || (attr === 'title' && value === null)) return;
      const input = inputs.find(i => kebab(i.templateName) === attr);
      if (input) this.setFromAttribute(input.propName as string, value);
    }

    formDisabledCallback(disabled: boolean): void {
      if (inputNames.has('disabled') && this.ref) this.setInput('disabled', disabled);
    }

    formResetCallback(): void {
      if (this.accessor) (this as any).value = null;
    }

    setInput(name: string, value: unknown): void {
      if (!this.ref) { this.pending[name] = value; return; }
      this.ref.setInput(inputs.find(i => i.propName === name)!.templateName, value);
      this.detect();
    }

    getInput(name: string): unknown {
      if (!this.ref) return this.pending[name];
      try { return (this.ref.instance as any)[name](); } catch { return undefined; }
    }

    getFormValue(): unknown { return this.ref ? this.formValue : this.pending['value']; }

    writeFormValue(value: unknown): void {
      if (!this.ref) { this.pending['value'] = value; return; }
      this.accessor?.writeValue(value);
      this.setFormValue(value);
      this.detect();
    }

    private setFormValue(v: unknown): void {
      this.formValue = v;
      const toText = (x: unknown) => x instanceof Date ? x.toISOString().slice(0, 10) : typeof x === 'object' ? JSON.stringify(x) : String(x);
      if (v == null || v === false) this.internals.setFormValue(null);
      else if (Array.isArray(v) && this.hasAttribute('name')) {
        const data = new FormData();
        for (const x of v) data.append(this.getAttribute('name')!, toText(x));
        this.internals.setFormValue(data);
      } else this.internals.setFormValue(v === true ? 'on' : toText(v));
    }

    private setFromAttribute(name: string, raw: string | null): void {
      const current = this.getInput(name);
      let value: unknown = raw ?? undefined;
      if (typeof current === 'boolean') value = raw !== null && raw !== 'false';
      else if (raw !== null && (typeof current === 'number' || NUMERIC.has(name))) value = Number(raw);
      else if (raw !== null && /^\s*[[{]/.test(raw)) { try { value = JSON.parse(raw); } catch { /* texto normal */ } }
      else if (raw === null && typeof current === 'number') return;
      this.setInput(name, value);
    }
  }

  for (const name of inputNames) {
    Object.defineProperty(RamaElement.prototype, name, {
      configurable: true,
      get(this: RamaElement) { return this.getInput(name); },
      set(this: RamaElement, v: unknown) { this.setInput(name, v); },
    });
  }
  if (!inputNames.has('value')) {
    Object.defineProperty(RamaElement.prototype, 'value', {
      configurable: true,
      get(this: RamaElement) { return this.getFormValue(); },
      set(this: RamaElement, v: unknown) { this.writeFormValue(v); },
    });
  }
  registered.add(mirror.selector);
  if (!customElements.get(mirror.selector)) customElements.define(mirror.selector, RamaElement);
}

const registered = new Set<string>();
/** Registra primero todos los nombres: un contenedor debe reconocer a sus hijas aunque aún no estén definidas (cada carpeta se carga aparte). */
export function registerSelectors(list: string[]): void {
  for (const s of list) registered.add(s);
}
