import { html, nothing } from "lit";
import { customElement } from "../../lib/define";
import { LightElement } from "../../lib/light-element";
import { StoreController } from "../../lib/store";
import { language } from "../../state/language";
import { privacyContent } from "./content";

export class PrivacyPolicy extends LightElement {
  constructor() {
    super();
    new StoreController(this, language);
  }

  render() {
    const { title, updated, sections } = privacyContent[language.value];

    return html`
      <article class="max-w-3xl mx-auto px-4 pt-28 pb-16 text-gray-600 dark:text-gray-300 leading-relaxed">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white break-words hyphens-auto">${title}</h1>
        <p class="mt-2 text-sm">${updated}</p>
        ${sections.map(
          (s) => html`
            <section class="mt-8 space-y-3">
              <h2 class="text-xl font-semibold text-gray-900 dark:text-white">${s.title}</h2>
              ${s.paragraphs.map((p) => html`<p>${p}</p>`)}
              ${s.list ? html`<ul class="list-disc pl-6 space-y-1">${s.list.map((i) => html`<li>${i}</li>`)}</ul>` : nothing}
              ${s.links?.map(
                (l) => html`
                  <p>
                    <a href=${l.url} target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-gray-900 dark:hover:text-white">${l.label}</a>
                  </p>
                `,
              )}
            </section>
          `,
        )}
      </article>
    `;
  }
}
customElement("privacy-policy", PrivacyPolicy);
