import { html, nothing } from "lit";
import { customElement } from "../../lib/define";
import { icon } from "../../lib/icons";
import { LightElement } from "../../lib/light-element";
import { StoreController } from "../../lib/store";
import { language, t } from "../../state/language";
import { localize } from "../../i18n/translations";
import { experience, publications, volunteer, type ExperienceEntry } from "./data";

function entryTemplate(entry: ExperienceEntry) {
  const lang = language.value;
  const tx = t().experience;

  return html`
    <li class="relative pl-12 md:pl-14">
      <span
        class="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 ring-4 ring-white dark:ring-gray-900"
        aria-hidden="true"
      >
        ${icon(entry.kind === "work" ? "briefcase" : "graduationCap", { size: 15 })}
      </span>

      <article class="card-3d p-6 text-left">
        <div class="flex flex-wrap items-center gap-2 mb-1">
          <span class="text-xs font-medium uppercase tracking-wide text-gray-600 dark:text-gray-400">
            ${entry.kind === "work" ? tx.work : tx.education}
          </span>
          ${entry.period
            ? html`<span class="text-xs text-gray-600 dark:text-gray-400">· ${localize(entry.period, lang)}</span>`
            : nothing}
          ${entry.current
            ? html`<span class="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                ${tx.current}
              </span>`
            : nothing}
        </div>

        <h3 class="text-lg md:text-xl font-bold">${entry.title[lang]}</h3>
        <p class="mb-4 text-gray-700 dark:text-gray-300">
          ${entry.orgUrl
            ? html`<a href=${entry.orgUrl} target="_blank" rel="noopener noreferrer" class="underline-offset-4 hover:underline">${entry.org[lang]}</a>`
            : entry.org[lang]}
        </p>

        <ul class="mb-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-300 marker:text-gray-400">
          ${entry.highlights.map((h) => html`<li>${h[lang]}</li>`)}
        </ul>

        <div class="flex flex-wrap gap-2">
          ${entry.tags.map(
            (tag) => html`<span class="rounded-md bg-gray-200 px-2 py-1 text-xs text-gray-800 dark:bg-gray-700 dark:text-gray-200">${tag}</span>`,
          )}
        </div>

        ${entry.links
          ? html`<div class="mt-4 flex flex-wrap gap-4 text-sm">
              ${entry.links.map(
                (link) => html`
                  <a
                    href=${localize(link.url, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline"
                  >
                    ${icon("externalLink", { size: 11 })} ${link.label[lang]}
                  </a>
                `,
              )}
            </div>`
          : nothing}
      </article>
    </li>
  `;
}

export class ExperienceSection extends LightElement {
  constructor() {
    super();
    new StoreController(this, language);
  }

  render() {
    const lang = language.value;
    const tx = t().experience;

    return html`
      <div class="relative isolate min-h-screen flex flex-col items-center px-4 py-24">
        <div class="pointer-events-none absolute inset-0 -z-10">
          <div class="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-amber-400/25 dark:bg-amber-500/15 blur-3xl"></div>
          <div class="absolute top-1/2 -left-32 h-72 w-72 rounded-full bg-violet-400/25 dark:bg-violet-500/15 blur-3xl"></div>
          <div class="absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-cyan-400/25 dark:bg-cyan-500/15 blur-3xl"></div>
        </div>

        <h2 class="text-3xl font-bold mb-10 text-center">${tx.title}</h2>

        <ol class="relative w-full max-w-3xl space-y-8 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-gray-300 dark:before:bg-gray-700">
          ${experience.map(entryTemplate)}
        </ol>

        <div class="mt-12 grid w-full max-w-3xl grid-cols-1 gap-6 md:grid-cols-3 text-left">
          <section class="card-3d p-6 md:col-span-2" aria-labelledby="publications-heading">
            <h3 id="publications-heading" class="mb-3 flex items-center gap-2 font-semibold">
              ${icon("bookOpen")} ${tx.publicationsTitle}
            </h3>
            <ul class="space-y-2 text-sm">
              ${publications.map(
                (p) => html`
                  <li>
                    <a href=${localize(p.url, lang)} target="_blank" rel="noopener noreferrer" class="text-gray-700 underline-offset-4 hover:underline dark:text-gray-300">
                      ${p.label[lang]}
                    </a>
                  </li>
                `,
              )}
            </ul>
          </section>

          <section class="card-3d p-6" aria-labelledby="volunteer-heading">
            <h3 id="volunteer-heading" class="mb-3 flex items-center gap-2 font-semibold">
              ${icon("users")} ${tx.volunteerTitle}
            </h3>
            <p class="text-sm font-medium">${volunteer.title[lang]}</p>
            <p class="text-sm text-gray-700 dark:text-gray-300">
              <a href=${volunteer.url} target="_blank" rel="noopener noreferrer" class="underline-offset-4 hover:underline">
                ${volunteer.org[lang]}
              </a>
            </p>
          </section>
        </div>
      </div>
    `;
  }
}
customElement("experience-section", ExperienceSection);
