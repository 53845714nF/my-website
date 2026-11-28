import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { FaBriefcase, FaCode, FaFolderOpen, FaHome, FaMoon, FaSun, FaUser } from "react-icons/fa";
import { useLanguage } from "../i18n/context";

type NavbarProps = {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
};

type NavLink = { id: string; label: string; icon: IconType };

/** Tracks which section is currently in the middle band of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");

  useEffect(() => {
    const sections = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [key]);

  return active;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();

  const links: NavLink[] = [
    { id: "home", label: t.nav.home, icon: FaHome },
    { id: "about", label: t.nav.about, icon: FaUser },
    { id: "experience", label: t.nav.experience, icon: FaBriefcase },
    { id: "skills", label: t.nav.skills, icon: FaCode },
    { id: "projects", label: t.nav.projects, icon: FaFolderOpen },
  ];

  const active = useActiveSection(links.map((l) => l.id));

  return (
    <>
      {/* Top bar: name, desktop links, language + theme controls */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md z-50" aria-label="Main">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <a href="#home" className="font-bold text-lg">Sebastian Feustel</a>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-6">
              {links.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "location" : undefined}
                  className="hover:underline underline-offset-4 aria-[current]:underline"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setLang(lang === "de" ? "en" : "de")}
                aria-label={t.nav.switchLanguage}
                title={t.nav.switchLanguage}
                className="px-2.5 py-1.5 text-sm font-semibold rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                {lang === "de" ? "EN" : "DE"}
              </button>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? t.nav.toLight : t.nav.toDark}
                title={darkMode ? t.nav.toLight : t.nav.toDark}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                {darkMode ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Sections"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      >
        <ul className="grid grid-cols-5">
          {links.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex flex-col items-center gap-1 py-2 text-[11px] font-medium transition-colors ${
                    isActive
                      ? "text-gray-900 dark:text-white"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <span
                    className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
                      isActive ? "bg-gray-200 dark:bg-gray-700" : ""
                    }`}
                  >
                    <Icon aria-hidden="true" className="text-base" />
                  </span>
                  <span className="leading-none whitespace-nowrap">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
