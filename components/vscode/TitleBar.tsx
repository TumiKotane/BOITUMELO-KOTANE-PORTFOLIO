"use client";

import { VscChromeMinimize, VscChromeMaximize, VscChromeClose } from "react-icons/vsc";

export default function TitleBar() {
  return (
    <div className="h-9 bg-[#1a1a2e] flex items-center px-3 select-none shrink-0 border-b border-[#2a2a4a]">
      {/* Left - Menu items */}
      <div className="flex items-center gap-0.5">
        <span className="text-[13px] text-[#858585] hover:bg-white/10 px-2.5 py-1 cursor-pointer transition-colors rounded">
          File
        </span>
        <span className="text-[13px] text-[#858585] hover:bg-white/10 px-2.5 py-1 cursor-pointer transition-colors rounded">
          Edit
        </span>
        <span className="text-[13px] text-[#858585] hover:bg-white/10 px-2.5 py-1 cursor-pointer transition-colors rounded">
          View
        </span>
        <span className="text-[13px] text-[#858585] hover:bg-white/10 px-2.5 py-1 cursor-pointer transition-colors rounded">
          Go
        </span>
        <span className="text-[13px] text-[#858585] hover:bg-white/10 px-2.5 py-1 cursor-pointer transition-colors rounded">
          Run
        </span>
        <span className="text-[13px] text-[#858585] hover:bg-white/10 px-2.5 py-1 cursor-pointer transition-colors rounded">
          Terminal
        </span>
        <span className="text-[13px] text-[#858585] hover:bg-white/10 px-2.5 py-1 cursor-pointer transition-colors rounded">
          Help
        </span>
        <span className="text-[13px] text-[#007acc] hover:bg-white/10 px-2.5 py-1 cursor-pointer transition-colors rounded font-medium">
          Copilot
        </span>
      </div>

      {/* Center - Title */}
      <div className="flex-1 flex items-center justify-center gap-2">
        <span className="text-[13px] text-[#858585]">
          <span className="text-[#d4d4d4] font-medium">boitumelo_kotane</span> : portfolio
        </span>
        <span className="px-1.5 py-0.5 text-[10px] bg-[#007acc]/20 text-[#007acc] rounded font-mono font-medium">
          Ctrl
        </span>
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
      </div>

      {/* Right - Windows controls */}
      <div className="flex items-center -mr-3">
        <button className="w-12 h-9 flex items-center justify-center text-[#858585] hover:bg-white/10 transition-colors" aria-label="Minimize">
          <VscChromeMinimize className="w-4 h-4" />
        </button>
        <button className="w-12 h-9 flex items-center justify-center text-[#858585] hover:bg-white/10 transition-colors" aria-label="Maximize">
          <VscChromeMaximize className="w-4 h-4" />
        </button>
        <button className="w-12 h-9 flex items-center justify-center text-[#858585] hover:bg-[#e81123] hover:text-white transition-colors" aria-label="Close">
          <VscChromeClose className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
