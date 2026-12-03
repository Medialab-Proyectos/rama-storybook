import type { StoryObj } from '@storybook/angular-vite';

/** Propiedad de Figma: texto, sí/no, número o lista de variantes (la primera es la inicial). */
export type FigmaProp = string | boolean | number | readonly string[];

/** Variantes con un valor inicial distinto del primero. */
export const pick = (initial: string, ...options: string[]) => ({ initial, options });

/** Historia cuyos controles son exactamente las propiedades del componente en Figma, con sus mismos nombres y valores. */
export function figma(props: Record<string, FigmaProp | ReturnType<typeof pick>>, render: (p: any) => { props: Record<string, unknown>; template: string }): StoryObj<any> {
  const args: Record<string, any> = {}, argTypes: Record<string, any> = {};
  for (const [name, v] of Object.entries(props)) {
    const variant = Array.isArray(v) ? { initial: v[0], options: v } : typeof v === 'object' ? v as ReturnType<typeof pick> : null;
    args[name] = variant ? variant.initial : v;
    argTypes[name] = {
      name, table: { category: 'Propiedades de Figma' },
      control: variant ? { type: variant.options.length > 5 ? 'select' : 'inline-radio' } : typeof v === 'boolean' ? 'boolean' : typeof v === 'number' ? 'number' : 'text',
      ...(variant ? { options: variant.options } : {}),
    };
  }
  return { args, argTypes, parameters: { controls: { disable: false, include: Object.keys(props) } }, render: a => render(a) };
}

/** Clase que deja fijo un estado de interacción. */
export const stateClass = (state: string) => ({ Hover: 'is-hover', Hovered: 'is-hover', Pressed: 'is-pressed', Focus: 'is-focus' } as Record<string, string>)[state] ?? '';
export const lower = (s: string) => s.toLowerCase();

/** Abre o cierra el menú de un componente según el control (una sola vez por cambio). */
const last = new WeakMap<object, boolean>();
export function syncOpen(c: any, open: boolean): string {
  if (last.get(c) !== open) {
    last.set(c, open);
    setTimeout(() => open ? (c.openMenu ?? c.openPanel).call(c) : (c.closeMenu ?? c.close).call(c, false));
  }
  return '';
}
