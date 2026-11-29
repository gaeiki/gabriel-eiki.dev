import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "../i18n";
import { ThemeProvider } from "../context/ThemeContext";
import Navbar from "../components/Navbar/Navbar";

function dispatchTouchSwipe(target, startX, startY, endX, endY) {
  fireEvent.touchStart(target, {
    touches: [{ clientX: startX, clientY: startY }],
  });
  fireEvent.touchEnd(target, {
    changedTouches: [{ clientX: endX, clientY: endY }],
  });
}

describe("Gestos e interação do menu lateral mobile (Navbar)", () => {
  const originalInnerWidth = window.innerWidth;

  beforeEach(() => {
    window.innerWidth = 390;
  });

  afterEach(() => {
    window.innerWidth = originalInnerWidth;
  });

  function renderNavbar() {
    return render(
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>
    );
  }

  it("abre ao arrastar da direita para a esquerda na zona direita e fecha ao arrastar para a direita", () => {
    const { container } = renderNavbar();
    const drawer = container.querySelector("div[aria-hidden]");
    expect(drawer).toHaveAttribute("aria-hidden", "true");

    // Swipe da direita para a esquerda a partir da zona direita (x=340 em tela 390px)
    dispatchTouchSwipe(window, 340, 200, 230, 205);
    expect(drawer).toHaveAttribute("aria-hidden", "false");

    // Swipe da esquerda para a direita para fechar
    dispatchTouchSwipe(window, 180, 200, 300, 205);
    expect(drawer).toHaveAttribute("aria-hidden", "true");
  });

  it("fecha o menu lateral ao clicar/tocar no backdrop fora do menu ou pressionar Escape", async () => {
    const user = userEvent.setup();
    const { container, getByTestId } = renderNavbar();
    const drawer = container.querySelector("div[aria-hidden]");

    dispatchTouchSwipe(window, 350, 200, 240, 200);
    expect(drawer).toHaveAttribute("aria-hidden", "false");

    await user.click(getByTestId("mobile-menu-backdrop"));
    expect(drawer).toHaveAttribute("aria-hidden", "true");

    // Reabre e testa tecla Escape
    dispatchTouchSwipe(window, 350, 200, 240, 200);
    expect(drawer).toHaveAttribute("aria-hidden", "false");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(drawer).toHaveAttribute("aria-hidden", "true");
  });

  it("não abre o menu em scroll vertical, em telas desktop ou quando iniciado dentro de um carrossel Swiper", () => {
    const { container } = renderNavbar();
    const drawer = container.querySelector("div[aria-hidden]");

    // Scroll vertical com leve desvio lateral não deve abrir
    dispatchTouchSwipe(window, 350, 300, 280, 120);
    expect(drawer).toHaveAttribute("aria-hidden", "true");

    // Swipe iniciado fora da zona direita (ex.: lado esquerdo) não deve abrir
    dispatchTouchSwipe(window, 180, 200, 60, 200);
    expect(drawer).toHaveAttribute("aria-hidden", "true");

    // Swipe iniciado dentro do Swiper não deve abrir o menu
    const swiperEl = document.createElement("div");
    swiperEl.className = "swiper";
    document.body.appendChild(swiperEl);
    dispatchTouchSwipe(swiperEl, 350, 200, 230, 200);
    expect(drawer).toHaveAttribute("aria-hidden", "true");
    document.body.removeChild(swiperEl);

    // Em desktop (>= 768px) gestos touch não abrem o menu mobile
    window.innerWidth = 1024;
    dispatchTouchSwipe(window, 980, 200, 820, 200);
    expect(drawer).toHaveAttribute("aria-hidden", "true");
  });
});
