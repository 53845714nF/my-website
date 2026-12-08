import { html } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { customElement } from "../../lib/define";
import { LightElement } from "../../lib/light-element";
import { StoreController } from "../../lib/store";
import { language, t } from "../../state/language";
import projectList from "./list";
import "./Project";

export class ProjectsSection extends LightElement {
  constructor() {
    super();
    new StoreController(this, language);
  }

  render() {
    return html`
      <div class="relative isolate min-h-screen flex flex-col justify-center items-center text-center px-4 py-24">
        <div class="pointer-events-none absolute inset-0 -z-10">
          <div class="absolute -top-40 -left-16 h-80 w-80 rounded-full bg-emerald-400/30 dark:bg-emerald-500/20 blur-3xl"></div>
          <div class="absolute top-1/3 -right-32 h-72 w-72 rounded-full bg-fuchsia-400/30 dark:bg-fuchsia-500/20 blur-3xl"></div>
          <div class="absolute -bottom-24 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-teal-400/30 dark:bg-teal-500/20 blur-3xl"></div>
        </div>

        <h2 class="text-3xl font-bold mb-8">${t().projects.title}</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl w-full">
          ${repeat(projectList, (p) => p.id, (p) => html`<project-card .project=${p}></project-card>`)}
        </div>
      </div>
    `;
  }
}
customElement("projects-section", ProjectsSection);
