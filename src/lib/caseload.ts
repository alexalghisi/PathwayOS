import type { FileNode } from "@/types";
import { DEMO_PROFILE, rankSchools, type StudentProfile } from "@/lib/recommend";
import { SEED_NODES } from "@/lib/seed";
import { isMandatoryFile } from "@/lib/tree";

const REQUIRED_IDS = ["7", "14"] as const;

function copyPacket(nodes: FileNode[]): FileNode[] {
  return nodes.map((node) => ({ ...node }));
}

export interface Advisee {
  id: string;
  name: string;
  grade: number;
  profile: StudentProfile;
  packet: FileNode[];
}

/** Three caseload seats. Maya’s packet is the live explorer seed. */
export const ADVISEES: Advisee[] = [
  {
    id: "maya",
    name: "Maya Ionescu",
    grade: 12,
    profile: DEMO_PROFILE,
    packet: copyPacket(SEED_NODES),
  },
  {
    id: "jordan",
    name: "Jordan Hale",
    grade: 12,
    profile: { gpa: 3.41, sat: 1280, country: "US", interests: ["engineering", "cs"] },
    packet: copyPacket(SEED_NODES).filter((node) => node.id !== "7"),
  },
  {
    id: "priya",
    name: "Priya Shah",
    grade: 11,
    profile: { gpa: 3.7, sat: 1410, country: "US", interests: ["ai", "research"] },
    packet: copyPacket(SEED_NODES).filter((node) => node.id !== "14"),
  },
];

export function findAdvisee(id: string): Advisee {
  return ADVISEES.find((advisee) => advisee.id === id) ?? ADVISEES[0]!;
}

/** Fresh packet copies so the store can persist edits per student. */
export function clonePackets(): Record<string, FileNode[]> {
  return Object.fromEntries(ADVISEES.map((advisee) => [advisee.id, copyPacket(advisee.packet)]));
}

export interface CaseloadRow {
  advisee: Advisee;
  missing: string[];
  requiredCount: number;
  fitName: string;
  fitScore: number;
  fitReason: string;
  actions: string[];
}

/** One-line prep a counselor reads before the meeting — same job as a draft agent. */
export function meetingBrief(row: CaseloadRow): string {
  const n = row.missing.length;
  const status =
    n === 0 ? "packet complete" : `${String(n)} required ${n === 1 ? "item" : "items"} missing`;
  return `${row.advisee.name} · grade ${String(row.advisee.grade)} · ${status} · ${row.fitName} ${String(row.fitScore)}%`;
}

export function missingRequiredIds(nodes: FileNode[]): string[] {
  const present = new Set(nodes.map((node) => node.id));
  return REQUIRED_IDS.filter((id) => !present.has(id));
}

export function requiredOnPacket(nodes: FileNode[]): number {
  return nodes.filter(isMandatoryFile).length;
}

export function nextActions(advisee: Advisee, nodes: FileNode[]): string[] {
  const missing = missingRequiredIds(nodes);
  const resume = nodes.find((node) => node.id === "13");
  const lead = rankSchools(advisee.profile)[0]!;
  const resumeFiled = resume === undefined || resume.parentId !== null;

  if (missing.length === 0 && resumeFiled) {
    return [
      "Packet is complete — prep counselor meeting notes",
      `Lead with ${lead.school.name} (${String(lead.score)}%)`,
    ];
  }

  const actions: string[] = [];
  if (missing.includes("7")) {
    actions.push("Collect Official_Transcript.pdf — required files cannot be deleted");
  }
  if (missing.includes("14")) {
    actions.push("Stanford packet is missing Common_App_Essay.pdf");
  }
  if (resume !== undefined && resume.parentId === null) {
    actions.push("File Resume.pdf into a school packet");
  }
  actions.push(
    `Lead with ${lead.school.name} (${String(lead.score)}%): ${lead.reasons[0] ?? "strong fit"}`,
  );
  return actions;
}

export function caseloadRows(
  activeStudentId: string,
  liveNodes: FileNode[],
  packets: Record<string, FileNode[]> = clonePackets(),
): CaseloadRow[] {
  return sortCaseload(
    ADVISEES.map((advisee) =>
      summarizeAdvisee(advisee, advisee.id === activeStudentId ? liveNodes : packets[advisee.id]!),
    ),
  );
}

export function summarizeAdvisee(advisee: Advisee, nodes: FileNode[]): CaseloadRow {
  const lead = rankSchools(advisee.profile)[0]!;
  return {
    advisee,
    missing: missingRequiredIds(nodes),
    requiredCount: requiredOnPacket(nodes),
    fitName: lead.school.name,
    fitScore: lead.score,
    fitReason: lead.reasons[0] ?? "strong fit",
    actions: nextActions(advisee, nodes),
  };
}

export function sortCaseload(rows: CaseloadRow[]): CaseloadRow[] {
  return [...rows].sort((a, b) => {
    if (a.missing.length !== b.missing.length) return b.missing.length - a.missing.length;
    return a.advisee.name.localeCompare(b.advisee.name);
  });
}
