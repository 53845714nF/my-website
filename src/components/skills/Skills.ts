import { html } from "lit";
import { customElement } from "../../lib/define";
import { LightElement } from "../../lib/light-element";
import { StoreController } from "../../lib/store";
import { language, t } from "../../state/language";
import { localize } from "../../i18n/translations";
import { skillTiers } from "./categories";

const tierStyle: Record<string, string> = {
  core: "bg-gray-900 text-white dark:bg-white dark:text-gray-900",
  experienced: "bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100",
  familiar: "border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300",
};

export class SkillsSection extends LightElement {
  constructor() {
    super();
    new StoreController(this, language);
  }

  render() {
    const lang = language.value;
    const { skills } = t();

    return html`
      <div class="relative isolate min-h-screen flex flex-col justify-center items-center text-center px-4 py-24">
        <div class="pointer-events-none absolute inset-0 -z-10">
          <div class="absolute -top-30 left-1/3 h-80 w-80 rounded-full bg-rose-400/30 dark:bg-rose-500/20 blur-3xl"></div>
          <div class="absolute top-1/2 -right-24 h-72 w-72 rounded-full bg-sky-400/30 dark:bg-sky-500/20 blur-3xl"></div>
          <div class="absolute -bottom-40 -left-16 h-80 w-80 rounded-full bg-emerald-400/30 dark:bg-emerald-500/20 blur-3xl"></div>
        </div>

        <h2 class="text-3xl font-bold mb-3">${skills.title}</h2>
        <p class="mb-10 text-gray-600 dark:text-gray-300">${skills.intro}</p>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl w-full text-left">
          ${skillTiers.map(
            (tier) => html`
              <section class="card-3d p-6 md:p-8" aria-labelledby="tier-${tier.id}">
                <h3 id="tier-${tier.id}" class="text-lg font-semibold">${tier.title[lang]}</h3>
                <p class="mb-5 text-sm text-gray-600 dark:text-gray-400">${tier.description[lang]}</p>

                <div class="space-y-4">
                  ${tier.groups.map(
                    (group) => html`
                      <div>
                        <h4 class="mb-2 text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-gray-400">
                          ${group.area[lang]}
                        </h4>
                        <ul class="flex flex-wrap gap-2">
                          ${group.skills.map(
                            (skill) => html`<li class="rounded-md px-2.5 py-1 text-sm ${tierStyle[tier.id]}">${localize(skill, lang)}</li>`,
                          )}
                        </ul>
                      </div>
                    `,
                  )}
                </div>
              </section>
            `,
          )}
        </div>
      </div>
    `;
  }
}
customElement("skills-section", SkillsSection);
