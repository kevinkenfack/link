import { act, fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider, ThemeToggle } from "@/components/links/theme";
import { DEFAULT_PALETTE, defaultPaletteConfig } from "@/data/theme";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  document.documentElement.classList.remove("dark");
  delete document.documentElement.dataset.palette;
});

function mount(dark: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: dark, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    callback(0);
    return 1;
  });
  document.head.innerHTML = `<meta name="theme-color" content="${defaultPaletteConfig.themeColor.light}">`;
  render(
    <ThemeProvider>
      <ThemeToggle language="fr" />
    </ThemeProvider>,
  );
}

describe("Appearance", () => {
  it("uses sand-emerald as the default palette", () => {
    expect(DEFAULT_PALETTE).toBe("sand-emerald");
  });

  it("starts with the system dark preference, active palette and matching browser color", () => {
    mount(true);
    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement.dataset.palette).toBe(DEFAULT_PALETTE);
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      defaultPaletteConfig.themeColor.dark,
    );
    expect(screen.getByRole("button", { name: "Activer le thème clair" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("switches from light to dark and back with the same SVG control", () => {
    mount(false);
    expect(document.documentElement.dataset.palette).toBe(DEFAULT_PALETTE);
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Activer le thème sombre" }));
    });
    expect(document.documentElement).toHaveClass("dark");
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      defaultPaletteConfig.themeColor.dark,
    );
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Activer le thème clair" }));
    });
    expect(document.documentElement).not.toHaveClass("dark");
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      defaultPaletteConfig.themeColor.light,
    );
  });
});
