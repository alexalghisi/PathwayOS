import { describe, expect, it } from "vitest";
import { DEMO_PROFILE, SCHOOLS, rankSchools, scoreSchool } from "./recommend";

describe("scoreSchool", () => {
  it("rewards overlapping interests and a strong GPA", () => {
    const stanford = SCHOOLS.find((school) => school.id === "stanford")!;
    const ranked = scoreSchool(DEMO_PROFILE, stanford);

    expect(ranked.score).toBeGreaterThan(70);
    expect(ranked.reasons.some((reason) => reason.includes("cs"))).toBe(true);
    expect(ranked.reasons.some((reason) => reason.includes("GPA"))).toBe(true);
  });

  it("boosts a same-country school even with fewer research tags", () => {
    const utcn = SCHOOLS.find((school) => school.id === "utcn")!;
    const ranked = scoreSchool(DEMO_PROFILE, utcn);

    expect(ranked.reasons).toContain("Same-country application is simpler to file");
  });
});

describe("rankSchools", () => {
  it("returns every school, highest score first", () => {
    const ranked = rankSchools(DEMO_PROFILE);

    expect(ranked.map((item) => item.school.id).sort()).toEqual(["mit", "stanford", "utcn"]);
    expect(ranked[0]!.score).toBeGreaterThanOrEqual(ranked[1]!.score);
    expect(ranked[1]!.score).toBeGreaterThanOrEqual(ranked[2]!.score);
  });
});
