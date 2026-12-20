import { describe, expect, it } from "vitest";
import { contact, profileBooks, profileAudio, profilePhoto } from "@/lib/profile";

describe("Official contact destinations", () => {
  it("uses José's supplied email address", () => {
    expect(contact.email).toBe("jose.a.cabral@hotmail.com");
  });
  it("uses José's supplied LinkedIn profile without tracking parameters", () => {
    const url = new URL(contact.linkedin);
    expect(url.hostname).toBe("www.linkedin.com");
    expect(decodeURIComponent(url.pathname)).toBe("/in/josé-cabral-81721a8a");
    expect(url.search).toBe("");
  });
});

describe("Profile books", () => {
  it("lists the four published books in order", () => {
    expect(profileBooks).toHaveLength(4);
    expect(profileBooks.map(book => book.url)).toEqual([
      "https://greeneyester-maker.github.io/desvendando-analise-de-dados/#/",
      "https://greeneyester-maker.github.io/revolucao-dos-dados/#/",
      "https://greeneyester-maker.github.io/o-mundo-real-das-analises-de-dados/#/",
      "https://greeneyester-maker.github.io/desvendando-agentes-de-ia/",
    ]);
  });
  it("keeps book titles and descriptions", () => {
    for (const book of profileBooks) {
      expect(book.title.length).toBeGreaterThan(5);
      expect(book.description.length).toBeGreaterThan(20);
    }
    expect(profileBooks[1]?.title).toBe("A Revolução dos Dados na Era da IA");
  });
  it("serves every book from the user's GitHub Pages domain over HTTPS", () => {
    for (const book of profileBooks) {
      const url = new URL(book.url);
      expect(url.hostname).toBe("greeneyester-maker.github.io");
      expect(url.protocol).toBe("https:");
    }
  });
  it("uses local cover images and a CTA per book", () => {
    expect(profileBooks[0]?.cover).toBe(`${import.meta.env.BASE_URL}media/livro-01.jpg`);
    expect(profileBooks[1]?.cover).toBe(`${import.meta.env.BASE_URL}media/livro-02.jpg`);
    expect(profileBooks[2]?.cover).toBe(`${import.meta.env.BASE_URL}media/livro-03.jpg`);
    expect(profileBooks[3]?.cover).toBe(`${import.meta.env.BASE_URL}media/livro-04.jpg`);
    for (const book of profileBooks) {
      expect(book.cta.length).toBeGreaterThan(3);
      expect(book.cover).not.toMatch(/https?:\/\//);
    }
  });
});

describe("Profile media destinations", () => {
  it("serves audio and portrait from local media, without external CDN", () => {
    expect(profileAudio.url).toBe(`${import.meta.env.BASE_URL}media/perfil-jose-cabral.m4a`);
    expect(profilePhoto.url).toBe(`${import.meta.env.BASE_URL}media/jose-cabral-640.webp`);
    expect(profileAudio.url).not.toMatch(/__l5e|lovable|https?:\/\//);
    expect(profilePhoto.url).not.toMatch(/__l5e|lovable|https?:\/\//);
  });
});