import type { FileNode } from "@/types";
import { SEED_NODES } from "@/lib/seed";
import { getChildren, isMandatoryFile } from "@/lib/tree";

export interface DeskScore {
  deskMoves: number;
  deskWon: boolean;
  deskStreak: number;
  deskBest: number | null;
}

/** Fresh seed copy so a deal never mutates a student’s live packet. */
export function copyDeal(): FileNode[] {
  return SEED_NODES.map((node) => ({ ...node }));
}

/** Optional files still sitting at Home — the cards left on the desk. */
export function looseAtHome(nodes: FileNode[]): FileNode[] {
  return getChildren(nodes, null).filter((node) => node.type === "file" && !isMandatoryFile(node));
}

export function deskCleared(nodes: FileNode[]): boolean {
  return looseAtHome(nodes).length === 0;
}

/** One successful filing move. Required-file refusals never reach this. */
export function afterDeskMove(score: DeskScore, nodes: FileNode[]): DeskScore {
  if (score.deskWon) return score;

  const deskMoves = score.deskMoves + 1;
  if (!deskCleared(nodes)) {
    return { ...score, deskMoves };
  }

  const deskBest =
    score.deskBest === null || deskMoves < score.deskBest ? deskMoves : score.deskBest;

  return {
    deskMoves,
    deskWon: true,
    deskStreak: score.deskStreak + 1,
    deskBest,
  };
}
