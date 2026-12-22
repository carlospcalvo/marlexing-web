import { describe, expect, it } from "vitest";
import { content } from "../data/content";
import { getLanguageSwitch, getNavItems } from "./navigation";

describe("navigation", () => {
  it("builds the four section links", () => {
    expect(getNavItems(content.es)).toEqual([
      { label: "Empresa", href: "#empresa" },
      { label: "Servicios", href: "#servicios" },
      { label: "Equipo", href: "#equipo" },
      { label: "Contacto", href: "#contacto" },
    ]);
  });

  it("switches to the opposite locale", () => {
    expect(getLanguageSwitch("es", content.es)).toMatchObject({
      href: "/en/",
      code: "en",
      shortLabel: "EN",
    });

    expect(getLanguageSwitch("en", content.en)).toMatchObject({
      href: "/",
      code: "es",
      shortLabel: "ES",
    });
  });
});
