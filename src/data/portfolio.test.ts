import { describe, expect, it } from "vite-plus/test";

import {
  article,
  contact,
  contactWhatsAppHref,
  pathItems,
  practiceAreas,
  proofCredits,
  videos,
  whatsappUrl,
} from "./portfolio";

describe("portfolio", () => {
  it("whatsappUrl uses the confirmed number and encodes the message", () => {
    const url = whatsappUrl("Olá teste");
    expect(url).toContain("https://wa.me/5567998410556");
    expect(url).toContain(encodeURIComponent("Olá teste"));
  });

  it("exposes the confirmed practice areas", () => {
    expect(practiceAreas.map((item) => item.title)).toEqual([
      "Direito Civil",
      "Direito Empresarial",
      "Direito do Consumidor",
      "Direito Trabalhista",
      "Direito Administrativo",
      "Direito Médico",
    ]);
  });

  it("keeps contact on the confirmed phone and Instagram", () => {
    expect(contact.phone).toBe("(67) 99841-0556");
    expect(contact.instagramHref).toBe("https://www.instagram.com/renantoledo.adv/");
    expect(contactWhatsAppHref).toContain("5567998410556");
  });

  it("lists the academic article and the two public videos", () => {
    expect(article.href).toContain("4DNJ.pdf");
    expect(videos.items).toHaveLength(2);
    expect(videos.items.map((item) => item.youtubeId)).toEqual(["7CKms9zziOs", "nVFKR6Y1UHk"]);
    expect(videos.items[0]?.poster).toBe("/photos/oab-por-todos.jpg");
    expect(proofCredits.length).toBeGreaterThanOrEqual(3);
  });

  it("keeps graduation copy without the city and places the academic photo on the pos card", () => {
    const graduation = pathItems.find((item) => item.id === "uniesp");
    const pos = pathItems.find((item) => item.id === "pos");
    expect(graduation?.detail).toBe("Graduação em Direito na Uniesp.");
    expect(pos?.image?.src).toBe("/photos/formacao-complementar.jpg");
  });
});
