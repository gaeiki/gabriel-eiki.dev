import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import i18n from "../i18n";
import LanguageSelector from "../components/LanguageSelector/LanguageSelector";
import Experience from "../components/Experience/Experience";

describe("Seletor de Idiomas (LanguageSelector) e Seção de Experiência (Experience)", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("pt");
  });

  it("exibe bandeira em SVG no seletor desktop e troca o idioma ao selecionar no dropdown", async () => {
    const user = userEvent.setup();
    render(<LanguageSelector />);

    const triggerButton = screen.getByRole("button", {
      name: /selecionar idioma/i,
    });
    expect(triggerButton).toHaveTextContent("PT");
    expect(triggerButton.querySelector("svg")).not.toBeNull();

    await user.click(triggerButton);

    const englishOption = screen.getByRole("button", { name: /english/i });
    expect(englishOption.querySelector("svg")).not.toBeNull();

    await user.click(englishOption);

    expect(i18n.language).toBe("en");
    expect(triggerButton).toHaveTextContent("EN");
  });

  it("exibe bandeiras SVG e permite trocar de idioma na versão mobile do LanguageSelector", async () => {
    const user = userEvent.setup();
    render(<LanguageSelector isMobile={true} />);

    const esButton = screen.getByRole("button", { name: /es/i });
    expect(esButton.querySelector("svg")).not.toBeNull();

    await user.click(esButton);
    expect(i18n.language).toBe("es");
  });

  it("renderiza as experiências da mais recente para a mais antiga com resumo justificado", async () => {
    const { container } = render(<Experience />);

    const headings = screen.getAllByRole("heading", { level: 4 });
    expect(headings).toHaveLength(3);
    expect(headings[0]).toHaveTextContent("Assistente de P&D");
    expect(headings[1]).toHaveTextContent("Desenvolvedor de Software");
    expect(headings[2]).toHaveTextContent("Analista de Geoprocessamento");

    expect(
      screen.getByText("Reivax Automação e Controle — WEG Group")
    ).toBeInTheDocument();
    expect(screen.getByText("Brametec")).toBeInTheDocument();
    expect(screen.getByText("Horus Smart Detections")).toBeInTheDocument();
    expect(screen.getByText("Atual")).toBeInTheDocument();

    // Verifica que os parágrafos de resumo possuem text-justify
    const justifiedSummaries = container.querySelectorAll("article p.text-justify");
    expect(justifiedSummaries).toHaveLength(3);
  });
});
