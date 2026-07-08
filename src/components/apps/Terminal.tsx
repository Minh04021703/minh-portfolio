import React, { useState, useCallback } from "react";
import XtermShell from "./terminal-views/XtermShell";
import HackerTyper from "./terminal-views/HackerTyper";
import AsciinemaReplay from "./terminal-views/AsciinemaReplay";
import GoPhishUI from "./terminal-views/GoPhishUI";
import VeraCryptUI from "./terminal-views/VeraCryptUI";
import HashcatUI from "./terminal-views/HashcatUI";
import SplunkUI from "./terminal-views/SplunkUI";
import ScraperUI from "./terminal-views/ScraperUI";
import IDAProUI from "./terminal-views/IDAProUI";

const Terminal: React.FC = () => {
  const [currentView, setCurrentView] = useState<"shell" | "hackertyper" | "asciinema" | "project">("shell");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleNavigate = useCallback((view: string, targetId?: string) => {
    if (view === "project" && targetId) {
      setSelectedProjectId(targetId);
      setCurrentView("project");
    } else {
      setCurrentView(view as "shell" | "hackertyper" | "asciinema" | "project");
    }
  }, []);

  const handleBackToShell = () => {
    setCurrentView("shell");
    setSelectedProjectId(null);
  };

  // Render based on current view
  if (currentView === "shell") {
    return (
      <div className="h-full w-full bg-[#0d1117] overflow-hidden">
        <XtermShell onNavigate={handleNavigate} />
      </div>
    );
  }

  if (currentView === "hackertyper") {
    return (
      <div className="h-full w-full bg-black flex flex-col overflow-hidden">
        {/* Exit Button */}
        <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
          <div className="text-green-400 font-mono text-sm font-bold">
            INTERACTIVE EXPLOIT MODE
          </div>
          <button
            onClick={handleBackToShell}
            className="bg-red-600 hover:bg-red-700 text-white font-mono text-xs px-4 py-1 rounded border border-red-400 transition-colors"
          >
            ← EXIT
          </button>
        </div>
        {/* HackerTyper Component */}
        <div className="flex-1 overflow-hidden">
          <HackerTyper />
        </div>
      </div>
    );
  }

  if (currentView === "asciinema") {
    return (
      <div className="h-full w-full bg-[#0d1117] flex flex-col overflow-hidden">
        {/* Exit Button */}
        <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-cyan-800">
          <div className="text-cyan-400 font-mono text-sm font-bold">
            PRE-RECORDED TERMINAL SESSION
          </div>
          <button
            onClick={handleBackToShell}
            className="bg-cyan-600 hover:bg-cyan-700 text-white font-mono text-xs px-4 py-1 rounded border border-cyan-400 transition-colors"
          >
            ← EXIT
          </button>
        </div>
        {/* AsciinemaReplay Component */}
        <div className="flex-1 overflow-hidden p-4">
          <AsciinemaReplay
            castUrl="https://asciinema.org/a/335480.cast"
            autoPlay={true}
            loop={true}
            speed={1}
            theme="monokai"
          />
        </div>
      </div>
    );
  }

  if (currentView === "project" && selectedProjectId) {
    switch (selectedProjectId) {
      case "cyber-001":
        return <GoPhishUI onBack={handleBackToShell} />;
      case "cyber-002":
        return <VeraCryptUI onBack={handleBackToShell} />;
      case "cyber-003":
        return <HashcatUI onBack={handleBackToShell} />;
      case "cyber-004":
        return <SplunkUI onBack={handleBackToShell} />;
      case "cyber-005":
        return <ScraperUI onBack={handleBackToShell} />;
      case "cyber-006":
        return <IDAProUI onBack={handleBackToShell} />;
      default:
        return null;
    }
  }

  return null;
};

export default Terminal;
