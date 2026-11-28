import { describe, expect, it } from "vitest";
import { getLanguageFromPath, localizePath } from "@/lib/localizedRoutes";

describe("localized site routes", () => {
  it("maps every top-level page to its matching English URL and back", () => {
    const routes = [
      ["/", "/en"],
      ["/acomodacoes", "/en/accommodations"],
      ["/restaurante", "/en/restaurant"],
      ["/lazer", "/en/leisure"],
      ["/galeria", "/en/gallery"],
      ["/contactos", "/en/contact"],
      ["/sobre-nos", "/en/about-us"],
      ["/blog", "/en/blog"],
    ];

    for (const [portuguesePath, englishPath] of routes) {
      expect(localizePath(portuguesePath, "en")).toBe(englishPath);
      expect(localizePath(englishPath, "pt")).toBe(portuguesePath);
    }
  });

  it("keeps blog post pages matched when changing languages", () => {
    expect(localizePath("/blog/atividades-no-bilene", "en")).toBe("/en/blog/atividades-no-bilene");
    expect(localizePath("/en/blog/atividades-no-bilene", "pt")).toBe("/blog/atividades-no-bilene");
  });

  it("detects English from the /en URL prefix only", () => {
    expect(getLanguageFromPath("/en/gallery")).toBe("en");
    expect(getLanguageFromPath("/en")).toBe("en");
    expect(getLanguageFromPath("/acomodacoes")).toBe("pt");
  });
});