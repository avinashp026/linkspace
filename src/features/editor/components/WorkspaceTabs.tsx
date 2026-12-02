
"use client";

import { Link2, Palette, UserRound } from "lucide-react";

export type WorkspaceTab = "profile" | "links" | "appearance";

type WorkspaceTabsProps = {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
};

const tabs = [
  {
    id: "profile",
    label: "Profile",
    icon: UserRound,
  },
  {
    id: "links",
    label: "Links",
    icon: Link2,
  },
  {
    id: "appearance",
    label: "Appearance",
    icon: Palette,
  },
] as const;

export default function WorkspaceTabs({
  activeTab,
  onTabChange,
}: WorkspaceTabsProps) {
  return (
    <div className="border-b border-border bg-background px-4 sm:px-8 lg:border-0 lg:bg-transparent lg:px-0">
      <div className="grid grid-cols-3 border-b border-border lg:flex">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-pressed={isActive}
              className={`relative flex min-h-12 min-w-0 items-center justify-center gap-1 px-1 text-xs font-medium transition sm:gap-2 sm:text-sm lg:min-h-12 lg:shrink-0 lg:justify-start lg:px-4 lg:pb-3 lg:text-sm lg:first:pl-1 ${
                isActive
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Icon size={17} strokeWidth={1.8} className="shrink-0" />

              <span className="truncate">{tab.label}</span>

              {isActive && (
                <span className="absolute inset-x-0 bottom-[-1px] h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
