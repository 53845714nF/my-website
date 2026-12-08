import { LitElement } from "lit";

/**
 * Base class for all site components. Renders into the light DOM instead of a
 * shadow root, so the global Tailwind stylesheet applies unchanged and the
 * content stays visible to crawlers and in-page anchors.
 * The host elements themselves use `display: contents` (see index.css).
 */
export class LightElement extends LitElement {
  protected override createRenderRoot() {
    return this;
  }
}
