import { html } from "lit";
import { PRIVACY_PATH, SOCIAL } from "../config";
import { customElement } from "../lib/define";
import { icon } from "../lib/icons";
import { LightElement } from "../lib/light-element";
import { StoreController } from "../lib/store";
import { language, t } from "../state/language";

export class SiteFooter extends LightElement {
  constructor() {
    super();
    new StoreController(this, language);
  }

  render() {
    const { footer } = t();

    return html`
      <footer class="border-t border-gray-200 dark:border-gray-800 px-4 pt-8 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-8 text-sm text-gray-600 dark:text-gray-400">
        <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center">
          <p>© ${new Date().getFullYear()} Sebastian Feustel</p>
          <a href=${PRIVACY_PATH} class="inline-flex items-center gap-1.5 hover:text-gray-900 dark:hover:text-white">
            ${icon("shield")} ${footer.privacy}
          </a>
          <a
            href=${SOCIAL.repo}
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 hover:text-gray-900 dark:hover:text-white"
          >
            ${icon("github")} ${footer.source}
          </a>
        </div>
      </footer>
    `;
  }
}
customElement("site-footer", SiteFooter);
