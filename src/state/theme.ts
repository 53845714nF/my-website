import { Store } from "../lib/store";

function applyToDocument(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#111827" : "#ffffff");
}

// The inline script in index.html already applied the stored / system theme
// before first paint, so the class on <html> is the source of truth.
export const darkMode = new Store<boolean>(document.documentElement.classList.contains("dark"));
darkMode.subscribe(() => applyToDocument(darkMode.value));
applyToDocument(darkMode.value);

export function setDarkMode(value: boolean) {
  darkMode.set(value);
  try {
    localStorage.setItem("theme", value ? "dark" : "light");
  } catch {
    /* storage unavailable */
  }
}
