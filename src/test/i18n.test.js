import { describe, it, expect, beforeEach } from "vitest";
import i18n from "../i18n";
import pt from "../i18n/locales/pt.json";
import en from "../i18n/locales/en.json";
import es from "../i18n/locales/es.json";

function getFlattenedKeys(obj, prefix = "") {
  return Object.keys(obj)
    .sort()
    .flatMap((key) => {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      const value = obj[key];
      if (value && typeof value === "object" && !Array.isArray(value)) {
        return getFlattenedKeys(value, fullKey);
      }
      return [fullKey];
    });
}

function getValueByPath(obj, path) {
  return path.split(".").reduce((acc, part) => acc?.[part], obj);
}

describe("Internacionalização (i18n) e paridade de traduções", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("pt");
  });

  it("possui exatamente a mesma estrutura de chaves em pt, en e es", () => {
    const ptKeys = getFlattenedKeys(pt);
    const enKeys = getFlattenedKeys(en);
    const esKeys = getFlattenedKeys(es);

    expect(enKeys).toEqual(ptKeys);
    expect(esKeys).toEqual(ptKeys);
  });

  it("não possui textos vazios e mantém arrays com o mesmo tamanho nos 3 idiomas", () => {
    const keys = getFlattenedKeys(pt);

    for (const key of keys) {
      const ptVal = getValueByPath(pt, key);
      const enVal = getValueByPath(en, key);
      const esVal = getValueByPath(es, key);

      if (Array.isArray(ptVal)) {
        expect(Array.isArray(enVal)).toBe(true);
        expect(Array.isArray(esVal)).toBe(true);
        expect(enVal.length).toBe(ptVal.length);
        expect(esVal.length).toBe(ptVal.length);

        ptVal.forEach((item) => expect(item.trim().length).toBeGreaterThan(0));
        enVal.forEach((item) => expect(item.trim().length).toBeGreaterThan(0));
        esVal.forEach((item) => expect(item.trim().length).toBeGreaterThan(0));
      } else {
        expect(typeof ptVal).toBe("string");
        expect(typeof enVal).toBe("string");
        expect(typeof esVal).toBe("string");
        expect(ptVal.trim().length).toBeGreaterThan(0);
        expect(enVal.trim().length).toBeGreaterThan(0);
        expect(esVal.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("altera corretamente as traduções ao trocar o idioma no i18next", async () => {
    expect(i18n.t("nav.experience")).toBe("Experiência");

    await i18n.changeLanguage("en");
    expect(i18n.t("nav.experience")).toBe("Experience");

    await i18n.changeLanguage("es");
    expect(i18n.t("nav.experience")).toBe("Experiencia");
  });
});
