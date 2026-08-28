export interface StudentProfile {
  gpa: number;
  sat: number;
  country: string;
  interests: string[];
}

export interface School {
  id: string;
  folderId: string;
  name: string;
  country: string;
  focus: string[];
  /** 0–1. Higher means harder to get in, so GPA/SAT matter more. */
  selectivity: number;
}

export interface RankedSchool {
  school: School;
  score: number;
  reasons: string[];
}

export const DEMO_PROFILE: StudentProfile = {
  gpa: 3.92,
  sat: 1520,
  country: "RO",
  interests: ["cs", "ai", "research"],
};

export const SCHOOLS: School[] = [
  {
    id: "stanford",
    folderId: "1",
    name: "Stanford",
    country: "US",
    focus: ["cs", "ai", "research"],
    selectivity: 0.96,
  },
  {
    id: "mit",
    folderId: "2",
    name: "MIT",
    country: "US",
    focus: ["cs", "research", "engineering"],
    selectivity: 0.95,
  },
  {
    id: "utcn",
    folderId: "10",
    name: "UTCN",
    country: "RO",
    focus: ["cs", "engineering"],
    selectivity: 0.62,
  },
];

/**
 * Deterministic match score in 0–100. The number is a teaching tool, not an
 * admissions prediction: every point is backed by a reason string.
 */
export function scoreSchool(profile: StudentProfile, school: School): RankedSchool {
  const reasons: string[] = [];
  let score = 40;

  const overlap = school.focus.filter((tag) => profile.interests.includes(tag));
  if (overlap.length > 0) {
    score += overlap.length * 12;
    reasons.push(`Interests overlap: ${overlap.join(", ")}`);
  }

  const gpaLift = Math.max(0, Math.min(20, Math.round((profile.gpa - 3.2) * 25)));
  if (gpaLift > 0) {
    score += gpaLift;
    reasons.push(`GPA ${profile.gpa.toFixed(2)} is in range`);
  }

  const satLift = Math.max(0, Math.min(18, Math.round((profile.sat - 1200) / 20)));
  if (satLift > 0) {
    score += satLift;
    reasons.push(`SAT ${String(profile.sat)} supports a selective read`);
  }

  if (profile.country === school.country) {
    score += 8;
    reasons.push("Same-country application is simpler to file");
  } else if (school.selectivity > 0.9) {
    reasons.push("International applicant — packet must stay complete");
  }

  return {
    school,
    score: Math.max(0, Math.min(99, score)),
    reasons,
  };
}

export function rankSchools(profile: StudentProfile, schools: School[] = SCHOOLS): RankedSchool[] {
  return [...schools]
    .map((school) => scoreSchool(profile, school))
    .sort((a, b) => b.score - a.score || a.school.name.localeCompare(b.school.name));
}
