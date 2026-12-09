import { describe, expect, it } from "vitest";
import { contact, profileBook, profileAudio, profilePhoto } from "@/lib/profile";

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

describe("Profile media destinations", () => {
  it("uses José's supplied book address", () => {
    expect(profileBook.url).toBe("https://greeneyester-maker.github.io/desvendando-analise-de-dados/");
  });
  it("serves audio and portrait from local media, without external CDN", () => {
    expect(profileAudio.url).toBe(`${import.meta.env.BASE_URL}media/perfil-jose-cabral.m4a`);
    expect(profilePhoto.url).toBe(`${import.meta.env.BASE_URL}media/jose-cabral.webp`);
    expect(profileAudio.url).not.toMatch(/__l5e|lovable|https?:\/\//);
    expect(profilePhoto.url).not.toMatch(/__l5e|lovable|https?:\/\//);
  });
});