import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "../i18n";
import { ThemeProvider } from "../context/ThemeContext";
import ToggleTheme from "../components/ToggleTheme/ToggleTheme";
import Navbar from "../components/Navbar/Navbar";

function setupMatchMedia(initialDark = false) {
  const listeners = new Set();
  let matches = initialDark;

  window.matchMedia = vi.fn().mockImplementation((query) => ({
    get matches() {
      return matches;
    },
    media: query,
    onchange: null,
    addListener: (cb) => listeners.add(cb),
    removeListener: (cb) => listeners.delete(cb),
    addEventListener: (_event, cb) => listeners.add(cb),
    removeEventListener: (_event, cb) => listeners.delete(cb),
    dispatchEvent: vi.fn(),
  }));

  return {
    triggerChange(nextDark) {
      matches = nextDark;
      listeners.forEach((cb) => cb({ matches: nextDark }));
    },
  };
}

describe("Gerenciamento de Tema (ThemeContext, ToggleTheme e Navbar mobile)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
  });

  it("reconhece automaticamente a preferência dark do sistema no primeiro acesso", () => {
    setupMatchMedia(true);

    render(
      <ThemeProvider>
        <ToggleTheme />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("reconhece automaticamente a preferência light do sistema no primeiro acesso", () => {
    setupMatchMedia(false);

    render(
      <ThemeProvider>
        <ToggleTheme />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("atualiza o tema em tempo real quando o sistema muda e não há escolha manual salva", () => {
    const media = setupMatchMedia(false);

    render(
      <ThemeProvider>
        <ToggleTheme />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains("dark")).toBe(false);

    act(() => {
      media.triggerChange(true);
    });

    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("alterna manualmente o tema e persiste a escolha no localStorage", async () => {
    const user = userEvent.setup();
    const media = setupMatchMedia(true);

    render(
      <ThemeProvider>
        <ToggleTheme />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains("dark")).toBe(true);

    const button = screen.getByRole("button");
    await user.click(button);

    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(window.localStorage.getItem("theme")).toBe("light");

    // Mudança no SO não deve sobrescrever a escolha manual salva
    act(() => {
      media.triggerChange(true);
    });
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("não altera o tema ao abrir e fechar o menu lateral mobile na Navbar (teste de regressão)", async () => {
    const user = userEvent.setup();
    setupMatchMedia(true);

    const { container } = render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>
    );

    // Inicia em dark (preferência do sistema)
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    // Usuário alterna manualmente para light no botão de tema
    const themeButtons = screen.getAllByRole("button", {
      name: /tema|theme/i,
    });
    await user.click(themeButtons[0]);

    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(window.localStorage.getItem("theme")).toBe("light");

    // Abre e fecha o menu hambúrguer mobile repetidamente
    const mobileMenuToggle = container.querySelector(".md\\:hidden.cursor-pointer");
    expect(mobileMenuToggle).not.toBeNull();

    // Verifica que o drawer mobile possui overflow-hidden para evitar vazamento lateral de ícones
    const mobileDrawer = container.querySelector("div[aria-hidden]");
    expect(mobileDrawer).not.toBeNull();
    expect(mobileDrawer.className).toContain("overflow-hidden");
    expect(mobileDrawer).toHaveAttribute("aria-hidden", "true");

    await user.click(mobileMenuToggle);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(mobileDrawer).toHaveAttribute("aria-hidden", "false");

    await user.click(mobileMenuToggle);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(mobileDrawer).toHaveAttribute("aria-hidden", "true");
  });
});
