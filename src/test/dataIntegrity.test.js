import { describe, it, expect } from "vitest";
import projects from "../json/projects.json";
import skills from "../json/skills.json";
import secondSkills from "../json/secondSkills.json";
import tailwindConfig from "../../tailwind.config.cjs";

describe("Integridade de dados e configuração do Tailwind", () => {
  it("valida todos os projetos em projects.json", () => {
    expect(Array.isArray(projects)).toBe(true);
    expect(projects.length).toBeGreaterThan(0);

    for (const project of projects) {
      expect(project.name?.trim().length).toBeGreaterThan(0);
      expect(project.img?.trim().length).toBeGreaterThan(0);
      expect(project.github_link).toMatch(/^https?:\/\//);
      expect(project.live_link).toMatch(/^https?:\/\//);
    }
  });

  it("valida todas as habilidades em skills.json e secondSkills.json", () => {
    for (const list of [skills, secondSkills]) {
      expect(Array.isArray(list)).toBe(true);
      expect(list.length).toBeGreaterThan(0);

      for (const skill of list) {
        expect(skill.name?.trim().length).toBeGreaterThan(0);
        expect(skill.src?.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("valida escalas de cores light (100-900) e dark (100-500) no tailwind.config.cjs", () => {
    expect(tailwindConfig.darkMode).toBe("class");

    const { light, dark } = tailwindConfig.theme.extend.colors;
    const hexRegex = /^#[0-9a-fA-F]{6}$/;

    for (const shade of [100, 200, 300, 400, 500, 600, 700, 800, 900]) {
      expect(light[shade]).toMatch(hexRegex);
    }

    for (const shade of [100, 200, 300, 400, 500]) {
      expect(dark[shade]).toMatch(hexRegex);
    }
  });
});
