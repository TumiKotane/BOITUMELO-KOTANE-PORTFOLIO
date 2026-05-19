"use client";

import WelcomeTab from "./tabs/WelcomeTab";
import AboutTab from "./tabs/AboutTab";
import SkillsTab from "./tabs/SkillsTab";
import ProjectsTab from "./tabs/ProjectsTab";
import ExperienceTab from "./tabs/ExperienceTab";
import ContactTab from "./tabs/ContactTab";
import ResumeTab from "./tabs/ResumeTab";

interface EditorContentProps {
  activeTab: string;
}

export default function EditorContent({ activeTab }: EditorContentProps) {
  const renderContent = () => {
    switch (activeTab) {
      case "welcome":
        return <WelcomeTab />;
      case "about":
        return <AboutTab />;
      case "skills":
        return <SkillsTab />;
      case "projects":
        return <ProjectsTab />;
      case "experience":
        return <ExperienceTab />;
      case "contact":
        return <ContactTab />;
      case "resume":
        return <ResumeTab />;
      default:
        return <WelcomeTab />;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#1a1a2e] min-h-0">
      {renderContent()}
    </div>
  );
}
