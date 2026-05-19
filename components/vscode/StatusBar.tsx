"use client";

import { VscSourceControl } from "react-icons/vsc";
import { BsStars } from "react-icons/bs";
import { useEffect, useState } from "react";

export default function StatusBar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-7 bg-[#1a1a2e] flex items-center justify-between px-4 text-[12px] text-[#858585] shrink-0 border-t border-[#2a2a4a]">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 hover:text-[#d4d4d4] cursor-pointer transition-colors">
          <span>⚠ 0</span>
        </div>
        <div className="flex items-center gap-1.5 hover:text-[#d4d4d4] cursor-pointer transition-colors">
          <VscSourceControl className="w-3.5 h-3.5" />
          <span>main</span>
        </div>
      </div>

      {/* Center */}
      <div className="flex items-center gap-2 text-[#007acc]">
        <BsStars className="w-3.5 h-3.5" />
        <span className="font-medium">Boitumelo&apos;s Portfolio</span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-5">
        <span className="hover:text-[#d4d4d4] cursor-pointer transition-colors">Copilot</span>
        <span className="hover:text-[#d4d4d4] cursor-pointer transition-colors">Markdown</span>
        <span className="hover:text-[#d4d4d4] cursor-pointer transition-colors">UTF-8</span>
        <span className="hover:text-[#d4d4d4] cursor-pointer transition-colors">Prettier</span>
        <span className="px-2 py-0.5 bg-[#007acc]/20 text-[#007acc] rounded text-[11px] font-medium">
          Dark Theme ✦
        </span>
        <span>{time}</span>
      </div>
    </div>
  );
}
