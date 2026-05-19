"use client";

import { useState, useCallback } from "react";
import TitleBar from "./TitleBar";
import ActivityBar from "./ActivityBar";
import Sidebar from "./Sidebar";
import TabBar from "./TabBar";
import EditorContent from "./EditorContent";
import StatusBar from "./StatusBar";
import CopilotPanel from "./CopilotPanel";
import type { FileItem } from "./Sidebar";

const files: FileItem[] = [
  { id: "welcome", name: "home.tsx", extension: "tsx", icon: "tsx" },
  { id: "about", name: "about.html", extension: "html", icon: "html" },
  { id: "projects", name: "projects.js", extension: "js", icon: "js" },
  { id: "skills", name: "skills.json", extension: "json", icon: "json" },
  { id: "experience", name: "experience.ts", extension: "ts", icon: "ts" },
  { id: "contact", name: "contact.css", extension: "css", icon: "css" },
  { id: "resume", name: "README.md", extension: "md", icon: "md" },
];

export default function VSCodeLayout() {
  const [activeView, setActiveView] = useState("explorer");
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [activeTab, setActiveTab] = useState("welcome");
  const [openTabs, setOpenTabs] = useState<FileItem[]>([files[0]]);
  const [copilotOpen, setCopilotOpen] = useState(true);

  const handleViewChange = useCallback((view: string) => {
    if (view === "copilot") {
      setCopilotOpen(!copilotOpen);
      return;
    }
    if (view === activeView) {
      setSidebarVisible(!sidebarVisible);
    } else {
      setActiveView(view);
      setSidebarVisible(true);
    }
  }, [activeView, sidebarVisible, copilotOpen]);

  const handleFileSelect = useCallback((fileId: string) => {
    setActiveTab(fileId);
    const file = files.find((f) => f.id === fileId);
    if (file && !openTabs.find((t) => t.id === fileId)) {
      setOpenTabs((prev) => [...prev, file]);
    }
  }, [openTabs]);

  const handleTabClose = useCallback((tabId: string) => {
    setOpenTabs((prev) => {
      const newTabs = prev.filter((t) => t.id !== tabId);
      if (tabId === activeTab && newTabs.length > 0) {
        setActiveTab(newTabs[newTabs.length - 1].id);
      } else if (newTabs.length === 0) {
        setActiveTab("welcome");
        return [files[0]];
      }
      return newTabs;
    });
  }, [activeTab]);

  return (
    <div className="fixed inset-0 flex flex-col bg-[#0d0d1a]">
      {/* Title Bar */}
      <TitleBar />

      {/* Main content area */}
      <div className="flex-1 flex min-h-0">
        {/* Activity Bar */}
        <ActivityBar activeView={activeView} onViewChange={handleViewChange} />

        {/* Sidebar */}
        {sidebarVisible && (
          <Sidebar
            files={files}
            activeFile={activeTab}
            onFileSelect={handleFileSelect}
          />
        )}

        {/* Editor area */}
        <div className="flex-1 flex flex-col min-h-0 min-w-0">
          {/* Tab Bar */}
          <TabBar
            openTabs={openTabs}
            activeTab={activeTab}
            onTabSelect={setActiveTab}
            onTabClose={handleTabClose}
          />

          {/* Editor Content */}
          <EditorContent activeTab={activeTab} />
        </div>

        {/* Copilot Panel */}
        {copilotOpen && (
          <CopilotPanel onClose={() => setCopilotOpen(false)} />
        )}
      </div>

      {/* Status Bar */}
      <StatusBar />

      {/* Persistent Copilot floating button (always visible) */}
      {!copilotOpen && (
        <button
          onClick={() => setCopilotOpen(true)}
          className="fixed bottom-10 right-6 w-14 h-14 bg-gradient-to-r from-[#ff2d95] to-[#ff6bb5] hover:from-[#ff6bb5] hover:to-[#ff2d95] text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,45,149,0.5)] hover:shadow-[0_0_30px_rgba(255,45,149,0.7)] transition-all hover:scale-110 z-50 animate-bounce copilot-glow"
          aria-label="Open Copilot Assistant"
          title="Ask me anything!"
        >
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </button>
      )}
    </div>
  );
}
