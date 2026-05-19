"use client";

import { VscClose } from "react-icons/vsc";
import { SiReact, SiTypescript, SiCss, SiHtml5, SiJavascript } from "react-icons/si";
import { VscJson, VscMarkdown } from "react-icons/vsc";
import type { FileItem } from "./Sidebar";

interface TabBarProps {
  openTabs: FileItem[];
  activeTab: string;
  onTabSelect: (tabId: string) => void;
  onTabClose: (tabId: string) => void;
}

function getFileIcon(ext: string) {
  switch (ext) {
    case "tsx":
      return <SiReact className="w-4 h-4 text-[#61dafb]" />;
    case "ts":
      return <SiTypescript className="w-4 h-4 text-[#3178c6]" />;
    case "js":
      return <SiJavascript className="w-4 h-4 text-[#f7df1e]" />;
    case "json":
      return <VscJson className="w-4 h-4 text-[#cbcb41]" />;
    case "md":
      return <VscMarkdown className="w-4 h-4 text-[#519aba]" />;
    case "html":
      return <SiHtml5 className="w-4 h-4 text-[#e34f26]" />;
    case "css":
      return <SiCss className="w-4 h-4 text-[#1572b6]" />;
    default:
      return <SiTypescript className="w-4 h-4 text-[#3178c6]" />;
  }
}

export default function TabBar({ openTabs, activeTab, onTabSelect, onTabClose }: TabBarProps) {
  return (
    <div className="h-10 bg-[#0d0d1a] flex items-end overflow-x-auto shrink-0">
      {openTabs.map((tab) => (
        <div
          key={tab.id}
          className={`group flex items-center gap-2.5 h-10 px-4 cursor-pointer shrink-0 transition-colors duration-75 border-r border-[#2a2a4a] ${
            activeTab === tab.id
              ? "bg-[#1a1a2e] text-[#d4d4d4] border-t-2 border-t-[#007acc]"
              : "bg-[#0d0d1a] text-[#6a6a6a] hover:bg-[#1a1a2e]/60 border-t-2 border-t-transparent"
          }`}
          onClick={() => onTabSelect(tab.id)}
        >
          {getFileIcon(tab.extension)}
          <span className="text-[13px] whitespace-nowrap font-mono">{tab.name}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTabClose(tab.id);
            }}
            className="w-5 h-5 flex items-center justify-center rounded opacity-0 group-hover:opacity-100 hover:bg-white/10 transition-opacity duration-100 ml-1"
            aria-label={`Close ${tab.name}`}
          >
            <VscClose className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
