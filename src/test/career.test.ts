import { describe, expect, it } from "vitest";
import { careerTimeline } from "@/lib/profile";

describe("Career periods supplied by José Cabral", () => {
  it("preserves the Portugal specialization dates", () => {
    expect(careerTimeline.find(item => item.kind === "education")?.period).toBe("jun 2026 — em andamento");
  });
  it.each([
    ["Stanley Black & Decker, Inc.", "2017 — 2025"],
    ["Newell Brands", "2012 — 2017"],
    ["Kimberly-Clark", "2006 — 2012"],
    ["Bristol-Myers Squibb", "2005 — 2006"],
  ])("preserves %s tenure", (company, period) => {
    expect(careerTimeline.find(item => item.company === company)?.period).toBe(period);
  });
  it("preserves the three Stanley career cycles", () => {
    expect(careerTimeline.find(item => item.company === "Stanley Black & Decker, Inc.")?.roles.map(role => role.period)).toEqual(["2023 — 2025", "2020 — 2023", "2017 — 2020"]);
  });
});