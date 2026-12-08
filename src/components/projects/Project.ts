import { html, nothing } from "lit";
import { customElement } from "../../lib/define";
import { icon } from "../../lib/icons";
import { LightElement } from "../../lib/light-element";
import { StoreController } from "../../lib/store";
import { language, t } from "../../state/language";
import type { ProjectItem } from "./list";

export class ProjectCard extends LightElement {
  static override properties = { project: { attribute: false } };

  declare project: ProjectItem;

  constructor() {
    super();
    new StoreController(this, language);
  }

  render() {
    if (!this.project) return nothing;
    const lang = language.value;
    const tx = t().projects;
    const { imageUrl, width, height, title, description, technologies, githubUrl, websiteUrl } = this.project;

    return html`
      <article class="card-3d flex flex-col overflow-hidden text-left">
        <div class="w-full h-48 overflow-hidden border-b border-gray-200 dark:border-gray-800">
          <img
            src=${imageUrl}
            alt="Screenshot: ${title}"
            width=${width}
            height=${height}
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover object-top"
          />
        </div>

        <div class="flex flex-1 flex-col p-6">
          <h3 class="text-xl font-bold mb-3">${title}</h3>
          <p class="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">${description[lang]}</p>

          <ul class="flex flex-wrap gap-2 mb-6">
            ${technologies.map(
              (tech) => html`<li class="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md text-xs">${tech}</li>`,
            )}
          </ul>

          <div class="mt-auto flex gap-3">
            <a
              href=${githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${title}: ${tx.code} (GitHub)"
              class="flex items-center px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg transition-colors duration-300 text-sm"
            >
              ${icon("github", { class: "w-4 h-4 mr-2" })} ${tx.code}
            </a>
            ${websiteUrl
              ? html`<a
                  href=${websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="${title}: ${tx.website}"
                  class="flex items-center px-4 py-2 bg-gray-900 dark:bg-white rounded-lg dark:text-gray-900 transition-colors duration-300 text-sm text-white"
                >
                  ${icon("externalLink", { class: "w-4 h-4 mr-2" })} ${tx.website}
                </a>`
              : nothing}
          </div>
        </div>
      </article>
    `;
  }
}
customElement("project-card", ProjectCard);
