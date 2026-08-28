import { describe, expect, it } from "vitest";
import {
  ADVISEES,
  caseloadRows,
  clonePackets,
  findAdvisee,
  meetingBrief,
  missingRequiredIds,
  nextActions,
  sortCaseload,
  summarizeAdvisee,
} from "./caseload";

describe("missingRequiredIds", () => {
  it("is empty for Maya’s full packet", () => {
    const maya = findAdvisee("maya");
    expect(missingRequiredIds(maya.packet)).toEqual([]);
  });

  it("flags Jordan’s missing transcript", () => {
    const jordan = findAdvisee("jordan");
    expect(missingRequiredIds(jordan.packet)).toEqual(["7"]);
  });
});

describe("nextActions", () => {
  it("asks Jordan to collect the required transcript", () => {
    const jordan = findAdvisee("jordan");
    expect(nextActions(jordan, jordan.packet)[0]).toMatch(/Official_Transcript/);
  });
});

describe("sortCaseload", () => {
  it("puts incomplete packets first", () => {
    const rows = ADVISEES.map((advisee) => summarizeAdvisee(advisee, advisee.packet));
    expect(sortCaseload(rows).map((row) => row.advisee.id)).toEqual(["jordan", "priya", "maya"]);
  });
});

describe("caseloadRows", () => {
  it("uses live nodes for the open student", () => {
    const maya = findAdvisee("maya");
    const withoutEssay = maya.packet.filter((node) => node.id !== "14");
    const rows = caseloadRows("maya", withoutEssay);
    expect(rows.find((row) => row.advisee.id === "maya")?.missing).toEqual(["14"]);
  });

  it("reads inactive students from persisted packets", () => {
    const packets = clonePackets();
    packets["jordan"] = packets["jordan"]!.filter((node) => node.id !== "7" && node.id !== "14");
    const rows = caseloadRows("maya", findAdvisee("maya").packet, packets);
    expect(rows.find((row) => row.advisee.id === "jordan")?.missing).toEqual(["7", "14"]);
  });
});

describe("meetingBrief", () => {
  it("names the student and the missing required count", () => {
    const jordan = findAdvisee("jordan");
    const brief = meetingBrief(summarizeAdvisee(jordan, jordan.packet));
    expect(brief).toContain("Jordan Hale");
    expect(brief).toContain("1 required item missing");
  });
});
