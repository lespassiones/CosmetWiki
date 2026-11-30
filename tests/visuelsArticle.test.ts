import { describe, expect, it } from "vitest";

import type { Bloc } from "@/contenu/articles";
import { couleurDeNote, nombreFr, placesDesAppels, textesDuBloc, texteValeur } from "@/lib/article";

/**
 * Les visuels d'article (30/11/2026) : ce qu'ils affichent est aussi ce que
 * relit `seo:verifier`. Une note dessinée doit donc s'écrire exactement comme
 * une note écrite (« 11,32/20 »), sinon elle échapperait au contrôle des notes.
 */
describe("visuels d'article", () => {
  it("écrit les nombres à la française", () => {
    expect(nombreFr(6236)).toBe("6 236");
    expect(nombreFr(11.32)).toBe("11,32");
    expect(nombreFr(7.229)).toBe("7,23");
    expect(nombreFr(20)).toBe("20");
  });

  it("écrit une note sur 20 comme le vérificateur la cherche", () => {
    expect(texteValeur(11.32, undefined, 20)).toBe("11,32/20");
    expect(texteValeur(22, "%")).toBe("22 %");
    expect(texteValeur(708, "produits", 3281)).toBe("708 produits");
    expect(texteValeur(708)).toBe("708");
  });

  it("colore une note avec les seuils de l'app", () => {
    expect(couleurDeNote(16)).toBe("vert");
    expect(couleurDeNote(13)).toBe("vert");
    expect(couleurDeNote(11.32)).toBe("jaune");
    expect(couleurDeNote(7.23)).toBe("orange");
    expect(couleurDeNote(1)).toBe("rouge");
  });

  it("donne au vérificateur le texte affiché, valeurs comprises", () => {
    const barres: Bloc = {
      type: "barres",
      titre: "Cinq notes",
      sur: 20,
      barres: [{ libelle: "Nivea, Crème", valeur: 11.32 }],
      legende: "Base Cosme Check, relevé du 30/11/2026.",
    };
    expect(textesDuBloc(barres)).toEqual(["Cinq notes", "Nivea, Crème", "11,32/20", "Base Cosme Check, relevé du 30/11/2026."]);
    const appli: Bloc = {
      type: "appli",
      titre: "L'app le repère pour toi",
      points: ["Scanne le code-barres.", "Lis la note."],
      ecran: { produit: "Baume", note: 2.45, lignes: [{ nom: "BHT", couleur: "rouge" }] },
    };
    expect(textesDuBloc(appli)).toContain("2,45/20");
  });

  it("le bloc appli prend la place de l'appel du milieu", () => {
    const h2 = (texte: string): Bloc => ({ type: "h2", texte });
    const p: Bloc = { type: "p", texte: "Texte." };
    const sans: Bloc[] = [h2("Un"), p, h2("Deux"), p, h2("Trois"), p];
    expect(placesDesAppels(sans)).toEqual({ haut: 0, milieu: 2 });
    const avec: Bloc[] = [...sans, { type: "appli", titre: "L'app", points: ["Un.", "Deux."] }];
    expect(placesDesAppels(avec)).toEqual({ haut: 0, milieu: null });
  });
});
