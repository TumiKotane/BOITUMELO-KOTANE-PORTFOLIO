"use client";

import { SiTypescript, SiReact, SiCss, SiHtml5, SiJavascript } from "react-icons/si";
import { VscJson, VscMarkdown } from "react-icons/vsc";
import { BsStars } from "react-icons/bs";

export interface FileItem {
  id: string;
  name: string;
  extension: string;
  icon: "tsx" | "ts" | "json" | "md" | "html" | "js" | "css";
}

interface SidebarProps {
  files: FileItem[];
  activeFile: string;
  onFileSelect: (fileId: string) => void;
}

function getFileIcon(ext: string) {
  switch (ext) {
    case "tsx":
      return <SiReact className="w-[18px] h-[18px] text-[#61dafb]" />;
    case "ts":
      return <SiTypescript className="w-[18px] h-[18px] text-[#3178c6]" />;
    case "js":
      return <SiJavascript className="w-[18px] h-[18px] text-[#f7df1e]" />;
    case "json":
      return <VscJson className="w-[18px] h-[18px] text-[#cbcb41]" />;
    case "md":
      return <VscMarkdown className="w-[18px] h-[18px] text-[#519aba]" />;
    case "html":
      return <SiHtml5 className="w-[18px] h-[18px] text-[#e34f26]" />;
    case "css":
      return <SiCss className="w-[18px] h-[18px] text-[#1572b6]" />;
    default:
      return <SiTypescript className="w-[18px] h-[18px] text-[#3178c6]" />;
  }
}

export default function Sidebar({ files, activeFile, onFileSelect }: SidebarProps) {
  return (
    <div className="w-56 bg-[#1a1a2e] flex flex-col shrink-0 overflow-hidden border-r border-[#2a2a4a]">
      {/* Sidebar header */}
      <div className="h-10 flex items-center px-5 text-[12px] text-[#858585] uppercase tracking-widest font-sans font-semibold border-b border-[#2a2a4a]">
        Portfolio
      </div>

      {/* File list */}
      <div className="flex-1 overflow-y-auto py-2">
        {files.map((file) => (
          <button
            key={file.id}
            onClick={() => onFileSelect(file.id)}
            className={`w-full flex items-center gap-3 py-2.5 px-5 text-[14px] font-mono transition-all duration-100 ${
              activeFile === file.id
                ? "bg-white/10 text-[#d4d4d4] border-l-[3px] border-l-[#007acc]"
                : "text-[#858585] hover:text-[#d4d4d4] hover:bg-white/5 border-l-[3px] border-l-transparent"
            }`}
          >
            {getFileIcon(file.extension)}
            <span className="truncate">{file.name}</span>
          </button>
        ))}

      </div>

      {/* Copilot button at bottom */}
      <div className="p-4 border-t border-[#2a2a4a]">
        <div className="flex items-center gap-2.5 px-3 py-2.5 bg-[#2a2a4a] rounded-lg text-[13px] text-[#858585]">
          <BsStars className="w-4 h-4 text-[#007acc]" />
          <span>Boitumelo&apos;s Copilot</span>
          <span className="ml-auto text-[11px] text-green-400">auto ✓</span>
        </div>
      </div>
    </div>
  );
}
