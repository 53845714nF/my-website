import { html, nothing } from "lit";
import { customElement } from "../lib/define";
import { icon, type IconName } from "../lib/icons";
import { LightElement } from "../lib/light-element";
import { StoreController } from "../lib/store";
import { language, setLanguage, t } from "../state/language";
import { darkMode, setDarkMode } from "../state/theme";

// Subpages have no sections of their own, so links lead back to the start page.
const isHome = !document.documentElement.dataset.page;
const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

type NavLink = { id: string; label: string; icon: IconName };

export class SiteNavbar extends LightElement {
  static override properties = { active: { state: true } };

  declare active: string;
  #observer?: IntersectionObserver;

  constructor() {
    super();
    this.active = isHome ? "home" : "";
    new StoreController(this, language, darkMode);
  }

  #links(): NavLink[] {
    const { nav } = t();
    return [
      { id: "home", label: nav.home, icon: "home" },
      { id: "about", label: nav.about, icon: "user" },
      { id: "experience", label: nav.experience, icon: "briefcase" },
      { id: "skills", label: nav.skills, icon: "code" },
      { id: "projects", label: nav.projects, icon: "folderOpen" },
    ];
  }

  override connectedCallback() {
    super.connectedCallback();
    // Track which section is currently in the middle band of the viewport.
    this.#observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.active = entry.target.id;
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of this.#links()) {
      const section = document.getElementById(id);
      if (section) this.#observer.observe(section);
    }
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    this.#observer?.disconnect();
  }

  render() {
    const { nav } = t();
    const lang = language.value;
    const dark = darkMode.value;
    const links = this.#links();
    const current = (id: string) => (this.active === id ? "location" : nothing);
    const themeLabel = dark ? nav.toLight : nav.toDark;

    return html`
      <!-- Top bar: name, desktop links, language + theme controls -->
      <nav class="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md z-50" aria-label="Main">
        <div class="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <a href=${sectionHref("home")} class="font-bold text-lg">Sebastian Feustel</a>

          <div class="flex items-center gap-6">
            <div class="hidden md:flex items-center gap-6">
              ${links.map(
                (l) => html`
                  <a href=${sectionHref(l.id)} aria-current=${current(l.id)} class="hover:underline underline-offset-4 aria-[current]:underline">
                    ${l.label}
                  </a>
                `,
              )}
            </div>
            <div class="flex items-center gap-1">
              <button
                type="button"
                @click=${() => setLanguage(lang === "de" ? "en" : "de")}
                aria-label=${nav.switchLanguage}
                title=${nav.switchLanguage}
                class="px-2.5 py-1.5 text-sm font-semibold rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                ${lang === "de" ? "EN" : "DE"}
              </button>
              <button
                type="button"
                @click=${() => setDarkMode(!dark)}
                aria-label=${themeLabel}
                title=${themeLabel}
                class="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                ${icon(dark ? "sun" : "moon")}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Mobile bottom tab bar -->
      <nav
        aria-label="Sections"
        class="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      >
        <ul class="grid grid-cols-5">
          ${links.map((l) => {
            const isActive = this.active === l.id;
            return html`
              <li>
                <a
                  href=${sectionHref(l.id)}
                  aria-current=${current(l.id)}
                  class="flex flex-col items-center gap-1 py-2 text-[11px] font-medium transition-colors ${isActive
                    ? "text-gray-900 dark:text-white"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"}"
                >
                  <span class="flex h-7 w-12 items-center justify-center rounded-full transition-colors ${isActive ? "bg-gray-200 dark:bg-gray-700" : ""}">
                    ${icon(l.icon, { class: "text-base" })}
                  </span>
                  <span class="leading-none whitespace-nowrap">${l.label}</span>
                </a>
              </li>
            `;
          })}
        </ul>
      </nav>
    `;
  }
}
customElement("site-navbar", SiteNavbar);
