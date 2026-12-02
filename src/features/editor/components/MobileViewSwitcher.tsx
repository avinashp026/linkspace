
"use client";

export type MobileView = "edit" | "preview";

type MobileViewSwitcherProps = {
  activeView: MobileView;
  onViewChange: (view: MobileView) => void;
};

export default function MobileViewSwitcher({
  activeView,
  onViewChange,
}: MobileViewSwitcherProps) {
  return (
    <div className="border-b border-border bg-background px-4 py-1.5 sm:px-8">
      <div className="grid h-11 grid-cols-2 rounded-xl bg-muted-background p-1">
        {(["edit", "preview"] as const).map((view) => (
          <button
            key={view}
            type="button"
            onClick={() => onViewChange(view)}
            aria-pressed={activeView === view}
            className={`min-h-9 rounded-lg text-sm font-medium capitalize transition ${
              activeView === view
                ? "bg-card text-foreground shadow-sm"
                : "text-muted hover:text-foreground"
            }`}
          >
            {view}
          </button>
        ))}
      </div>
    </div>
  );
}
