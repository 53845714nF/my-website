import { html } from "lit";
import { customElement } from "../lib/define";
import { LightElement } from "../lib/light-element";
import { StoreController } from "../lib/store";
import { language, t } from "../state/language";

export class SkipLink extends LightElement {
  constructor() {
    super();
    new StoreController(this, language);
  }

  render() {
    return html`
      <a
        href="#main"
        class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-gray-900 focus:px-4 focus:py-2 focus:text-white dark:focus:bg-white dark:focus:text-gray-900"
      >
        ${t().nav.skipToContent}
      </a>
    `;
  }
}
customElement("skip-link", SkipLink);
