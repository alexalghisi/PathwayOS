import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { ADVISEES, caseloadRows, meetingBrief, type CaseloadRow } from "@/lib/caseload";
import { useExplorerStore } from "@/store/explorerStore";

export function CaseloadBoard() {
  const nodes = useExplorerStore((state) => state.nodes);
  const activeStudentId = useExplorerStore((state) => state.activeStudentId);
  const focusedAdviseeId = useExplorerStore((state) => state.focusedAdviseeId);
  const packets = useExplorerStore((state) => state.packets);
  const openStudent = useExplorerStore((state) => state.openStudent);
  const selectAdvisee = useExplorerStore((state) => state.selectAdvisee);

  const rows = caseloadRows(activeStudentId, nodes, packets);
  const focused = rows.find((row) => row.advisee.id === focusedAdviseeId) ?? rows[0]!;

  return (
    <div className="flex min-h-0 flex-1">
      <div className="min-h-0 min-w-0 flex-1 overflow-y-auto px-2 py-2">
        <div className="grid grid-cols-12 gap-3 border-b border-black/5 px-3 pb-1.5 text-[11px] font-medium tracking-wide text-muted-foreground">
          <div className="col-span-4">Student</div>
          <div className="col-span-1">Gr</div>
          <div className="col-span-2">Fit</div>
          <div className="col-span-2">Packet</div>
          <div className="col-span-3">Next</div>
        </div>
        <ul className="mt-1 flex flex-col">
          {rows.map((row) => (
            <li key={row.advisee.id}>
              <CaseloadRowView
                row={row}
                selected={row.advisee.id === focusedAdviseeId}
                onSelect={() => selectAdvisee(row.advisee.id)}
                onOpen={() => openStudent(row.advisee.id)}
              />
            </li>
          ))}
        </ul>
      </div>

      <aside
        aria-label="Next actions"
        className="flex w-[196px] shrink-0 flex-col border-l border-black/5 bg-sidebar/90 px-2 py-3 backdrop-blur-md"
      >
        <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground/80">
          Meeting brief
        </p>
        <p className="px-2 pb-2 text-[12px] leading-snug text-foreground/80">
          {meetingBrief(focused)}
        </p>
        <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground/80">
          Next actions
        </p>
        <p className="px-2 pb-2 text-[13px] font-medium">{focused.advisee.name}</p>
        <ol className="flex flex-col gap-1.5 px-1">
          {focused.actions.map((action) => (
            <li
              key={action}
              className="rounded-md bg-white/70 px-2 py-1.5 text-[12px] leading-snug text-foreground/80"
            >
              {action}
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}

function CaseloadRowView({
  row,
  selected,
  onSelect,
  onOpen,
}: {
  row: CaseloadRow;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
}) {
  const incomplete = row.missing.length > 0;

  return (
    <div
      role="button"
      tabIndex={0}
      data-testid={`caseload-row-${row.advisee.id}`}
      className={cn(
        "grid cursor-pointer grid-cols-12 items-center gap-3 rounded-md border border-transparent px-3 py-1.5 text-left transition-colors hover:bg-secondary/80",
        selected && "bg-[#0064D2] text-white hover:bg-[#0064D2]",
      )}
      onClick={onSelect}
      onDoubleClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter") onOpen();
      }}
    >
      <div className="col-span-4 flex min-w-0 items-center gap-2">
        <GraduationCap
          className={cn("h-4 w-4 shrink-0", selected ? "text-white" : "text-sky-700")}
        />
        <span className="truncate text-[13px]">{row.advisee.name}</span>
      </div>
      <div
        className={cn(
          "col-span-1 text-[12px]",
          selected ? "text-white/80" : "text-muted-foreground",
        )}
      >
        {row.advisee.grade}
      </div>
      <div className="col-span-2 truncate text-[12px] tabular-nums" title={row.fitReason}>
        {row.fitName} {String(row.fitScore)}%
      </div>
      <div className="col-span-2">
        <span
          className={cn(
            "inline-flex rounded-full px-1.5 py-0.5 text-[10px] font-medium",
            selected
              ? "bg-white/20 text-white"
              : incomplete
                ? "bg-amber-100 text-amber-800"
                : "bg-emerald-100 text-emerald-800",
          )}
        >
          {incomplete ? `${String(row.missing.length)} missing` : "Complete"}
        </span>
      </div>
      <div
        className={cn(
          "col-span-3 truncate text-[12px]",
          selected ? "text-white/80" : "text-muted-foreground",
        )}
      >
        {row.actions[0]}
      </div>
    </div>
  );
}

export function CaseloadScreen() {
  const nodes = useExplorerStore((state) => state.nodes);
  const activeStudentId = useExplorerStore((state) => state.activeStudentId);
  const packets = useExplorerStore((state) => state.packets);
  const incomplete = caseloadRows(activeStudentId, nodes, packets).filter(
    (row) => row.missing.length > 0,
  ).length;

  return (
    <div className="flex h-full min-h-0 flex-col bg-card">
      <CaseloadBoard />
      <footer className="flex shrink-0 items-center justify-between border-t border-black/5 bg-titlebar px-3 py-1 text-[11px] text-muted-foreground">
        <span>
          {String(ADVISEES.length)} students · {String(incomplete)} packets incomplete
        </span>
        <span>Double-click a student to open their packet</span>
      </footer>
    </div>
  );
}
