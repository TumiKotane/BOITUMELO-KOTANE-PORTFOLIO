"use client";

import { VscFiles, VscSearch, VscSourceControl, VscDebugAlt, VscExtensions, VscSettingsGear } from "react-icons/vsc";
import { BsStars } from "react-icons/bs";

interface ActivityBarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const topIcons = [
  { id: "explorer", icon: VscFiles, label: "Explorer" },
  { id: "search", icon: VscSearch, label: "Search" },
  { id: "source-control", icon: VscSourceControl, label: "Source Control" },
  { id: "debug", icon: VscDebugAlt, label: "Run and Debug" },
  { id: "extensions", icon: VscExtensions, label: "Extensions" },
];

const bottomIcons = [
  { id: "copilot", icon: BsStars, label: "Copilot" },
  { id: "settings", icon: VscSettingsGear, label: "Settings" },
];

export default function ActivityBar({ activeView, onViewChange }: ActivityBarProps) {
  return (
    <div className="w-14 bg-[#1a1a2e] flex flex-col items-center justify-between py-2 shrink-0 border-r border-[#2a2a4a]">
      {/* Top icons */}
      <div className="flex flex-col items-center gap-1">
        {topIcons.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onViewChange(id)}
            className={`w-12 h-12 flex items-center justify-center rounded-lg relative transition-all duration-150 ${
              activeView === id
                ? "text-[#d4d4d4] bg-white/10"
                : "text-[#6a6a6a] hover:text-[#d4d4d4] hover:bg-white/5"
            }`}
            aria-label={label}
            title={label}
          >
            {activeView === id && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-[#007acc] rounded-r" />
            )}
            <Icon className="w-6 h-6" />
          </button>
        ))}
      </div>

      {/* Bottom icons */}
      <div className="flex flex-col items-center gap-1">
        {bottomIcons.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onViewChange(id)}
            className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all duration-150 ${
              id === "copilot"
                ? "text-[#ff2d95] hover:text-[#ff6bb5] hover:bg-white/5"
                : "text-[#6a6a6a] hover:text-[#d4d4d4] hover:bg-white/5"
            }`}
            aria-label={label}
            title={label}
          >
            <Icon className="w-6 h-6" />
          </button>
        ))}
      </div>
    </div>
  );
}
