import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FileExplorer } from "./FileExplorer";
import App from "@/App";
import { clonePackets } from "@/lib/caseload";
import { useExplorerStore } from "@/store/explorerStore";
import { SEED_NODES } from "@/lib/seed";

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
  Toaster: () => null,
}));

beforeEach(() => {
  useExplorerStore.setState({
    screen: "packet",
    activeStudentId: "maya",
    focusedAdviseeId: "maya",
    packets: clonePackets(),
    nodes: SEED_NODES,
    panes: [{ id: "p0", folderId: null }],
    selectedIds: new Set<string>(),
    draggedId: null,
    dropTarget: null,
    reorderTarget: null,
    dialog: null,
    lastClick: null,
    moveDestination: "root",
    deskMoves: 0,
    deskWon: false,
    deskStreak: 0,
    deskBest: null,
  });
});

describe("FileExplorer", () => {
  it("lists the contents of the root folder", () => {
    render(<FileExplorer />);
    expect(screen.getByTestId("row-folder-1")).toHaveTextContent("Stanford");
    expect(screen.getByTestId("row-file-7")).toHaveTextContent("Official_Transcript.pdf");
  });

  it("navigates into a folder on double click", async () => {
    const user = userEvent.setup();
    render(<FileExplorer />);

    await user.dblClick(screen.getByTestId("row-folder-1"));

    expect(screen.getByTestId("row-file-4")).toHaveTextContent("Why_Stanford.pdf");
    expect(screen.queryByTestId("row-file-7")).not.toBeInTheDocument();
    expect(
      within(screen.getByRole("navigation", { name: "Breadcrumb" })).getByText("Stanford"),
    ).toBeVisible();
  });

  it("selects a row on click and reports the count", async () => {
    const user = userEvent.setup();
    render(<FileExplorer />);

    await user.click(screen.getByTestId("row-file-7"));

    expect(useExplorerStore.getState().selectedIds).toEqual(new Set(["7"]));
    expect(screen.getByText("1 items selected")).toBeInTheDocument();
  });

  it("creates a folder through the dialog", async () => {
    const user = userEvent.setup();
    render(<FileExplorer />);

    await user.click(screen.getByRole("button", { name: /folder/i }));
    await user.type(screen.getByTestId("input-create"), "Invoices");
    await user.click(screen.getByTestId("button-create-submit"));

    expect(screen.getAllByText("Invoices").length).toBeGreaterThanOrEqual(1);
  });

  it("rejects an empty name and keeps the dialog open", async () => {
    const user = userEvent.setup();
    render(<FileExplorer />);

    await user.click(screen.getByRole("button", { name: /folder/i }));
    await user.click(screen.getByTestId("button-create-submit"));

    expect(await screen.findByRole("alert")).toHaveTextContent("Name is required");
    expect(screen.getByTestId("input-create")).toBeVisible();
  });

  it("shows a required badge on mandatory files", () => {
    render(<FileExplorer />);
    expect(screen.getByTestId("row-file-7")).toHaveAttribute("data-mandatory", "true");
    expect(screen.getByTestId("row-file-7")).toHaveTextContent("Required");
  });

  it("opens a second pane", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTestId("nav-packet"));
    await user.click(screen.getByTestId("button-add-pane"));

    expect(useExplorerStore.getState().panes).toHaveLength(2);
  });

  it("shows author contact under the window", () => {
    render(<App />);
    const credit = screen.getByTestId("author-credit");
    expect(credit).toHaveTextContent("Alghisi Alessandro Paolo");
    expect(credit).toHaveTextContent("alessandro@onlineparentingprograms.com");
  });

  it("opens a desk deal from the toolbar", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTestId("nav-desk"));

    expect(useExplorerStore.getState().screen).toBe("desk");
    expect(screen.getByTestId("desk-status")).toHaveTextContent("2 left");
    expect(screen.getByTestId("button-new-deal")).toBeInTheDocument();
  });

  it("opens a student packet from the caseload", async () => {
    const user = userEvent.setup();
    useExplorerStore.setState({ screen: "caseload", focusedAdviseeId: "jordan" });
    render(<App />);

    expect(screen.getByTestId("caseload-row-jordan")).toBeInTheDocument();
    expect(screen.getByText(/1 required item missing/)).toBeInTheDocument();
    await user.dblClick(screen.getByTestId("caseload-row-maya"));

    expect(screen.getByTestId("row-file-7")).toHaveTextContent("Official_Transcript.pdf");
  });

  it("deletes a selected file from the keyboard", async () => {
    const user = userEvent.setup();
    render(<FileExplorer />);

    await user.click(screen.getByTestId("row-file-13"));
    await user.keyboard("{Delete}");

    expect(screen.queryByTestId("row-file-13")).not.toBeInTheDocument();
  });

  it("does not delete a required file from the keyboard", async () => {
    const user = userEvent.setup();
    render(<FileExplorer />);

    await user.click(screen.getByTestId("row-file-7"));
    await user.keyboard("{Delete}");

    expect(screen.getByTestId("row-file-7")).toBeInTheDocument();
  });
});
