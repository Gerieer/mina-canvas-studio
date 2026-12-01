import { describe, expect, it } from "vitest";
import { featuredPaintings, individualPaintings } from "@/components/CollectionNuevaSection";
import { paintings as projects } from "@/components/GallerySection";
import { exhibitionsByYear } from "@/components/ExhibitionsSection";

describe("artwork classification and exhibition chronology", () => {
  it("keeps Citta featured and the five independent works in their requested order", () => {
    expect(featuredPaintings.map((work) => work.title)).toEqual(["Citta: Arquitectura Interior"]);
    expect(individualPaintings.map((work) => work.title)).toEqual([
      "Como el Sol", "Mi Mente", "Anatomía de la Resiliencia", "Huesos y Flores", "Sakura",
    ]);
  });

  it("keeps only the three project works in their requested order", () => {
    expect(projects.map((work) => work.title)).toEqual([
      "Proyecto Arte", "Proyecto Mina", "Proyecto Verde",
    ]);
    expect(projects.some((project) => individualPaintings.some((work) => work.title === project.title))).toBe(false);
  });

  it("groups seven exhibitions in 2026 and preserves the two in 2025", () => {
    expect(exhibitionsByYear.map((group) => [group.year, group.exhibitions.map((event) => event.title)])).toEqual([
      ["2026", ["ArtQro 2026", "Arte Libre 2026", "Feria del Arte y el Vino, Tequisquiapan",
        "Arteza Mictlan", "Expo Arquitectura CAEQ 2026", "Happy Soul Project", "Exposición Colectiva Arte y Arquitectura"]],
      ["2025", ["ArtQro 2025", "Arteza Mictlan"]],
    ]);
  });
});