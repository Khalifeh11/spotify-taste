"use client";

import type { TabId } from "@/types/spotify";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "roast", label: "Roast" },
  { id: "personality", label: "Personality" },
  { id: "dna", label: "Music DNA" },
  { id: "share", label: "Share" },
];

export function TabNav({
  activeTab,
  onTabChange,
}: {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}) {
  return (
    <div className="scrollbar-hide flex gap-2 overflow-x-auto pb-1">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all ${
            activeTab === tab.id
              ? "bg-[#1DB954] text-black"
              : "bg-[#282828] text-[#B3B3B3] hover:bg-[#333] hover:text-white"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
