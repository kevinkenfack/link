import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { DEFAULT_PALETTE, defaultPaletteConfig, getThemeColor } from "@/data/theme";
import { translate, type Language } from "./site-data";

const ThemeContext = createContext({ dark: false, toggle: () => {} });

// Runs before hydration; applies the configured palette, system dark mode and browser theme-color.
// No storage or account is needed for appearance.
export const themeBootstrap = `(()=>{const d=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.palette=${JSON.stringify(DEFAULT_PALETTE)};document.documentElement.classList.toggle('dark',d);document.querySelector('meta[name="theme-color"]')?.setAttribute('content',d?${JSON.stringify(defaultPaletteConfig.themeColor.dark)}:${JSON.stringify(defaultPaletteConfig.themeColor.light)});})();`;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.palette = DEFAULT_PALETTE;
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    if (manual) return;
    const sync = () => {
      document.documentElement.classList.toggle("dark", preference.matches);
      setDark(preference.matches);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, [manual]);

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", getThemeColor(dark));
  }, [dark]);

  function toggle() {
    const next = !dark;
    const suppression = document.createElement("style");
    suppression.textContent = "*,*::before,*::after{transition:none !important}";
    document.head.append(suppression);
    document.documentElement.classList.toggle("dark", next);
    // Flush the palette change before restoring transitions on the next frame.
    void document.documentElement.offsetHeight;
    requestAnimationFrame(() => {
      suppression.remove();
      setDark(next);
    });
    setManual(true);
  }

  return <ThemeContext.Provider value={{ dark, toggle }}>{children}</ThemeContext.Provider>;
}

export function ThemeToggle({ language }: { language: Language }) {
  const { dark, toggle } = useContext(ThemeContext);
  const label = translate(language, dark ? "themeLight" : "themeDark");
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="e6-theme-toggle e6-card"
      aria-label={label}
      title={label}
      aria-pressed={dark}
      onClick={toggle}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16V21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3V8ZM12 8C14.2091 8 16 9.79086 16 12C16 14.2091 14.2091 16 12 16V8Z"
          fill="currentColor"
        />
        <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </Button>
  );
}
