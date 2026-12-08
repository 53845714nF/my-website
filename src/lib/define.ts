/** Registers a custom element once (safe across HMR reloads). */
export function customElement(name: string, ctor: CustomElementConstructor) {
  if (!customElements.get(name)) customElements.define(name, ctor);
}
