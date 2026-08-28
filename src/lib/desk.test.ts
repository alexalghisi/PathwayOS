import { describe, expect, it } from "vitest";
import { afterDeskMove, copyDeal, deskCleared, looseAtHome } from "./desk";
import { moveNodes } from "./tree";

describe("looseAtHome", () => {
  it("names Resume and SAT on a fresh deal", () => {
    expect(
      looseAtHome(copyDeal())
        .map((node) => node.id)
        .sort(),
    ).toEqual(["13", "16"]);
  });
});

describe("deskCleared", () => {
  it("is false until every loose Home file is in a school packet", () => {
    const deal = copyDeal();
    expect(deskCleared(deal)).toBe(false);

    const filed = moveNodes(moveNodes(deal, ["13"], "1"), ["16"], "2");
    expect(deskCleared(filed)).toBe(true);
    expect(filed.find((node) => node.id === "7")?.parentId).toBeNull();
  });
});

describe("afterDeskMove", () => {
  it("counts moves and awards a streak only on the clearing move", () => {
    const deal = copyDeal();
    const mid = afterDeskMove(
      { deskMoves: 0, deskWon: false, deskStreak: 0, deskBest: null },
      moveNodes(deal, ["13"], "1"),
    );
    expect(mid).toEqual({ deskMoves: 1, deskWon: false, deskStreak: 0, deskBest: null });

    const filed = moveNodes(moveNodes(deal, ["13"], "1"), ["16"], "2");
    const won = afterDeskMove(mid, filed);
    expect(won).toEqual({ deskMoves: 2, deskWon: true, deskStreak: 1, deskBest: 2 });
    expect(afterDeskMove(won, filed)).toEqual(won);
  });
});
