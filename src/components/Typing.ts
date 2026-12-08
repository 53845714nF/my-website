import { html } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { customElement } from "../lib/define";
import { LightElement } from "../lib/light-element";
import { StoreController } from "../lib/store";
import { language, t } from "../state/language";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

export class TypingText extends LightElement {
  static override properties = { index: { state: true } };

  declare index: number;
  #interval?: number;
  #onMotionChange = () => this.#restart();

  constructor() {
    super();
    this.index = 0;
    new StoreController(this, language);
  }

  override connectedCallback() {
    super.connectedCallback();
    reducedMotion.addEventListener("change", this.#onMotionChange);
    this.#restart();
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    reducedMotion.removeEventListener("change", this.#onMotionChange);
    clearInterval(this.#interval);
  }

  #restart() {
    clearInterval(this.#interval);
    this.requestUpdate();
    // With reduced motion, keep a single static word instead of rotating.
    if (reducedMotion.matches) return;
    this.#interval = window.setInterval(() => (this.index += 1), 2800);
  }

  render() {
    const { hero } = t();
    const words = hero.words;
    const word = words[reducedMotion.matches ? 0 : this.index % words.length];

    // Changing the key re-creates the span, which replays the CSS animation.
    return html`
      <p class="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 min-h-[3.5em] md:min-h-[2em]">
        ${hero.lead}
        ${keyed(word, html`<span class="word-in font-semibold text-gray-900 dark:text-white">${word}</span>`)}
      </p>
    `;
  }
}
customElement("typing-text", TypingText);
