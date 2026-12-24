import { describe, expect, it } from "vitest";
import { adresseStable } from "../cloudflare/adresse.mjs";

describe("adresse du visiteur chez Cloudflare", () => {
  it("garde une IPv4 telle quelle", () => expect(adresseStable("82.65.1.2")).toBe("82.65.1.2"));
  it("réduit une IPv6 à son réseau /64", () => {
    expect(adresseStable("2a01:e0a:12:3450:aaaa:bbbb:cccc:dddd")).toBe("2a01:e0a:12:3450::");
    expect(adresseStable("2a01:e0a:12:3450::1")).toBe("2a01:e0a:12:3450::");
    expect(adresseStable("2a01:e0a::1")).toBe("2a01:e0a:0:0::");
    expect(adresseStable("::1")).toBe("0:0:0:0::");
  });
  it("rend une chaîne vide sans adresse", () => expect(adresseStable(null)).toBe(""));
});
