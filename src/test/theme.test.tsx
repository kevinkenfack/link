import { act, fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider, ThemeToggle } from "@/components/links/theme";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  document.documentElement.classList.remove("dark");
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
  document.head.innerHTML = '<meta name="theme-color" content="#e0cef8">';
  render(
    <ThemeProvider>
      <ThemeToggle language="fr" />
    </ThemeProvider>,
  );
}

describe("Appearance", () => {
  it("starts with the system dark preference and matching browser color", () => {
    mount(true);
    expect(document.documentElement).toHaveClass("dark");
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      "#0d0a12",
    );
    expect(screen.getByRole("button", { name: "Activer le thème clair" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
  it("switches from light to dark and back with the same SVG control", () => {
    mount(false);
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Activer le thème sombre" }));
    });
    expect(document.documentElement).toHaveClass("dark");
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      "#0d0a12",
    );
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: "Activer le thème clair" }));
    });
    expect(document.documentElement).not.toHaveClass("dark");
    expect(document.querySelector('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      "#e0cef8",
    );
  });
});
