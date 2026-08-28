import type { ReactNode } from "react";
import { GraduationCap, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { findAdvisee } from "@/lib/caseload";
import { rankSchools } from "@/lib/recommend";
import { useExplorerStore } from "@/store/explorerStore";

interface SidebarProps {
  paneId: string;
}

export function Sidebar({ paneId }: SidebarProps) {
  const panes = useExplorerStore((state) => state.panes);
  const openFolder = useExplorerStore((state) => state.openFolder);
  const activeStudentId = useExplorerStore((state) => state.activeStudentId);

  const currentId = panes.find((pane) => pane.id === paneId)?.folderId ?? null;
  const ranked = rankSchools(findAdvisee(activeStudentId).profile);

  return (
    <nav
      aria-label="Recommended schools"
      className="flex w-[196px] shrink-0 flex-col border-r border-black/5 bg-sidebar/90 px-2 py-3 backdrop-blur-md"
    >
      <p className="px-2 pb-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground/80">
        Matches
      </p>
      <SidebarButton
        label="All files"
        active={currentId === null}
        onClick={() => openFolder(paneId, null)}
        icon={<Home className="h-4 w-4 text-sky-600" />}
      />
      {ranked.map((item) => (
        <SidebarButton
          key={item.school.id}
          label={item.school.name}
          meta={`${String(item.score)}%`}
          title={item.reasons.join(" · ")}
          active={currentId === item.school.folderId}
          onClick={() => openFolder(paneId, item.school.folderId)}
          icon={<GraduationCap className="h-4 w-4 text-sky-700" />}
        />
      ))}
    </nav>
  );
}

function SidebarButton({
  label,
  active,
  onClick,
  icon,
  meta,
  title,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  meta?: string;
  title?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={cn(
        "flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] transition-colors",
        active
          ? "bg-primary/90 font-medium text-primary-foreground shadow-sm"
          : "text-foreground/80 hover:bg-black/5",
      )}
    >
      {icon}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {meta !== undefined && (
        <span
          className={cn(
            "text-[11px] tabular-nums",
            active ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {meta}
        </span>
      )}
    </button>
  );
}
