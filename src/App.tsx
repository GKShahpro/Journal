import React, { useState, useEffect } from "react";
import { PaperProject, WORKFLOW_PHASES } from "./types";
import ResearchIntakeWizard from "./components/ResearchIntakeWizard";
import GroundingMapDisplay from "./components/GroundingMapDisplay";
import DataDiscoveryPanel from "./components/DataDiscoveryPanel";
import JournalDiscoveryPanel from "./components/JournalDiscoveryPanel";
import ComplianceChecklistPanel from "./components/ComplianceChecklistPanel";
import ManuscriptDraftingWorkspace from "./components/ManuscriptDraftingWorkspace";
import QualityControlSuite from "./components/QualityControlSuite";
import SubmissionPackagingSuite from "./components/SubmissionPackagingSuite";
import ManuscriptPDFViewer from "./components/ManuscriptPDFViewer";

import { Sparkles, GraduationCap, ChevronRight, BookOpen, Clock, HardDrive, Trash2, FileText, Settings } from "lucide-react";

const LOCAL_STORAGE_KEY = "phd_publication_project";

const DEFAULT_PROJECTS: PaperProject = {
  id: "proj_1",
  title: "",
  objectives: "",
  researchQuestions: "",
  researchGap: "",
  methodology: "",
  field: "",
  keywords: "",
  preferredJournalScope: "",
  articleType: "Theoretical/Conceptual",
  dissertationMaterials: "",
  styleAspiration: "",
  authorDetails: "Dr. Govinda Kumar Shah, PhD in International Relations and Diplomacy (Tribhuvan University, Nepal) - Independent Scholar",
  currentPhase: "A",
  sections: {},
  aiSettings: {
    provider: "gemini",
    ollamaModel: "llama3",
    ollamaEndpoint: "http://localhost:11434",
    customModel: "llama3",
    customEndpoint: "http://localhost:1234/v1"
  }
};

export default function App() {
  const [project, setProject] = useState<PaperProject>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.aiSettings) {
          parsed.aiSettings = DEFAULT_PROJECTS.aiSettings;
        }
        return parsed;
      } catch (e) { console.error(e); }
    }
    return DEFAULT_PROJECTS;
  });

  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(project));
  }, [project]);

  const updateProject = (newFields: Partial<PaperProject>) => {
    setProject((prev) => ({ ...prev, ...newFields }));
  };

  const handlePhaseChange = (phase: typeof WORKFLOW_PHASES[number]["id"]) => {
    updateProject({ currentPhase: phase });
  };

  const navigateNext = () => {
    const currentIndex = WORKFLOW_PHASES.findIndex((p) => p.id === project.currentPhase);
    if (currentIndex !== -1 && currentIndex < WORKFLOW_PHASES.length - 1) {
      handlePhaseChange(WORKFLOW_PHASES[currentIndex + 1].id);
    }
  };

  const navigateBack = () => {
    const currentIndex = WORKFLOW_PHASES.findIndex((p) => p.id === project.currentPhase);
    if (currentIndex > 0) {
      handlePhaseChange(WORKFLOW_PHASES[currentIndex - 1].id);
    }
  };

  const resetAllProgress = () => {
    if (window.confirm("Are you sure you want to reset all current pub metadata and compilation progress?")) {
      setProject(DEFAULT_PROJECTS);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  const activePhase = WORKFLOW_PHASES.find((p) => p.id === project.currentPhase) || WORKFLOW_PHASES[0];

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#1A1A1A] selection:text-white">
      
      {/* Premium Scholarly Header bar */}
      <header className="border-b border-[#D1CEC7] bg-[#F9F7F2] px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#D1CEC7] flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6 text-[#1A1A1A]" />
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-serif italic text-[#1A1A1A] tracking-tight leading-tight">
              Scholar&thinsp;||&thinsp;Agentic
            </h1>
            <p className="text-[10px] uppercase tracking-[0.15em] font-bold text-[#8C887F]">
              Doctoral Research and Journal Publication Assistant
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#D1CEC7] hover:bg-[#EFECE6] transition-all cursor-pointer text-left"
            title="Configure AI Generation Engine"
          >
            <div className={`w-2 h-2 rounded-full ${project.aiSettings?.provider === 'gemini' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-600'}`}></div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-[#1A1A1A] flex items-center gap-1">
              AI: {
                project.aiSettings?.provider === "gemini" ? "Gemini 3.5" : 
                project.aiSettings?.provider === "ollama" ? `Ollama (${project.aiSettings.ollamaModel})` : 
                `Custom (${project.aiSettings.customModel})`
              }
            </span>
          </button>
          <div className="h-8 w-[1px] bg-[#D1CEC7] hidden md:block"></div>
          <div className="hidden md:flex flex-col items-end text-right">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C887F]">PRIMARY INTELLECTUAL OWNER:</span>
            <span className="text-xs font-serif italic text-[#1A1A1A]">{project.authorDetails ? project.authorDetails.split(",")[0] : "Dr. Govinda Kumar Shah"}</span>
          </div>
          
          <button
            onClick={() => setIsPdfModalOpen(true)}
            className="px-4 py-2 bg-[#1A1A1A] text-[#FAF9F6] border border-[#1A1A1A] hover:bg-neutral-800 rounded-lg text-xs font-mono tracking-wider flex items-center gap-2 cursor-pointer transition-all uppercase font-semibold"
            title="View complete manuscript in publication-ready format"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Manuscript PDF</span>
          </button>

          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 border border-[#D1CEC7] hover:bg-[#EFECE6] rounded-lg text-[#1A1A1A] hover:text-[#8C887F] transition-all duration-150 shrink-0 cursor-pointer"
            title="Configure AI Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            onClick={resetAllProgress}
            className="p-2 border border-[#D1CEC7] hover:border-red-500/20 rounded-lg text-[#8C887F] hover:text-red-600 transition-all duration-150 shrink-0 cursor-pointer"
            title="Reset sandbox"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="grow max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6">
        
        {/* Step progress sidebar rail */}
        <div className="glass-effect rounded-2xl border-white/5 p-4 overflow-x-auto shrink-0 scrollbar-none">
          <div className="flex items-center justify-between lg:justify-around gap-4 min-w-[900px]">
            {WORKFLOW_PHASES.map((ph, idx) => {
              const isActive = project.currentPhase === ph.id;
              const isPast = WORKFLOW_PHASES.findIndex((p) => p.id === project.currentPhase) > idx;
              
              return (
                <button
                  key={ph.id}
                  onClick={() => handlePhaseChange(ph.id)}
                  className="flex items-center gap-2 group transition-all text-left relative shrink-0 cursor-pointer"
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold transition-all ${
                      isActive
                        ? "bg-brand-500 text-white border-2 border-brand-400 ring-4 ring-brand-500/20"
                        : isPast
                        ? "bg-brand-900/40 text-brand-300 border border-brand-400/30"
                        : "bg-white/5 text-gray-500 border border-white/5 hover:bg-white/10 hover:text-gray-300"
                    }`}
                  >
                    {ph.id}
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={`text-[11px] font-mono leading-none tracking-wider uppercase font-semibold ${
                        isActive ? "text-brand-300" : isPast ? "text-gray-300" : "text-gray-500 group-hover:text-gray-450"
                      }`}
                    >
                      {ph.name}
                    </span>
                    <span className="text-[9px] text-gray-500 line-clamp-1">{ph.desc}</span>
                  </div>
                  {idx < WORKFLOW_PHASES.length - 1 && (
                    <ChevronRight className="w-3.5 h-3.5 text-gray-700 ml-2" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Phase Action Container */}
        <div className="glass-effect rounded-3xl border-white/5 p-5 md:p-6 shadow-xl shadow-black/40 flex-grow flex flex-col justify-between">
          
          <div className="flex-grow">
            {project.currentPhase === "A" && (
              <ResearchIntakeWizard
                project={project}
                updateProject={updateProject}
                onNext={navigateNext}
              />
            )}

            {project.currentPhase === "B" && (
              <GroundingMapDisplay
                project={project}
                updateProject={updateProject}
                onNext={navigateNext}
                onBack={navigateBack}
              />
            )}

            {project.currentPhase === "C" && (
              <DataDiscoveryPanel
                project={project}
                updateProject={updateProject}
                onNext={navigateNext}
                onBack={navigateBack}
              />
            )}

            {project.currentPhase === "D" && (
              <JournalDiscoveryPanel
                project={project}
                updateProject={updateProject}
                onNext={navigateNext}
                onBack={navigateBack}
              />
            )}

            {project.currentPhase === "E" && (
              <ComplianceChecklistPanel
                project={project}
                updateProject={updateProject}
                onNext={navigateNext}
                onBack={navigateBack}
              />
            )}

            {project.currentPhase === "F" && (
              <ManuscriptDraftingWorkspace
                project={project}
                updateProject={updateProject}
                onNext={navigateNext}
                onBack={navigateBack}
              />
            )}

            {project.currentPhase === "G" && (
              <QualityControlSuite
                project={project}
                updateProject={updateProject}
                onNext={navigateNext}
                onBack={navigateBack}
              />
            )}

            {(project.currentPhase === "H" || project.currentPhase === "I") && (
              <SubmissionPackagingSuite
                project={project}
                updateProject={updateProject}
                onBack={navigateBack}
              />
            )}
          </div>

        </div>

      </main>

      {/* Footer bar */}
      <footer className="border-t border-[#D1CEC7] bg-[#F2EFE9] px-6 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-[#8C887F] gap-2 font-mono">
        <span className="text-[10px] uppercase tracking-wider">
          System Core: <span className="text-[#1A1A1A] font-semibold">Gemini 3.5 Flash</span> | UTC Time: 2026-06-16
        </span>
        <span className="text-center md:text-right text-[10px] leading-relaxed max-w-xl">
          Academic Integrity Protocol // All AI-assisted research components are and must be explicitly attributed or annotated prior to publication submission.
        </span>
      </footer>

      {isPdfModalOpen && (
        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            {/* Modal Navigation Header */}
            <div className="bg-[#FAF9F6] border-b border-[#D1CEC7] px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#1A1A1A]" />
                <h3 className="text-xs font-semibold text-[#1A1A1A] font-mono uppercase tracking-widest">
                  Live Manuscript Compilation Workbench
                </h3>
              </div>
              <button
                onClick={() => setIsPdfModalOpen(false)}
                className="p-1 px-3 bg-red-100/30 border border-red-200 hover:bg-red-100 text-[#9C2E2E] rounded text-[11px] font-mono uppercase cursor-pointer transition-all font-semibold"
                title="Close manuscript view"
              >
                Dismiss Preview
              </button>
            </div>
            
            {/* PDF Render box */}
            <div className="overflow-y-auto grow bg-[#EDECE7]">
              <ManuscriptPDFViewer project={project} />
            </div>
          </div>
        </div>
      )}

      {isSettingsOpen && (
        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="w-full max-w-lg bg-[#F9F7F2] border border-[#D1CEC7] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="bg-[#FAF9F6] border-b border-[#D1CEC7] px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#1A1A1A]" />
                <h3 className="text-xs font-semibold text-[#1A1A1A] font-mono uppercase tracking-widest">
                  AI Generation Engine Configuration
                </h3>
              </div>
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="p-1 px-3 bg-red-100/30 border border-red-200 hover:bg-red-100 text-[#9C2E2E] rounded text-[11px] font-mono uppercase cursor-pointer transition-all font-semibold"
              >
                Close Settings
              </button>
            </div>
            
            <div className="p-6 space-y-6 overflow-y-auto">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold font-mono text-[#8C887F] uppercase tracking-wider">
                  Select AI Provider
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "gemini", name: "Gemini 3.5", desc: "Google Cloud" },
                    { id: "ollama", name: "Ollama", desc: "Local Server" },
                    { id: "custom", name: "Custom", desc: "Local OpenAI" }
                  ].map((prov) => {
                    const isSelected = project.aiSettings?.provider === prov.id;
                    return (
                      <button
                        key={prov.id}
                        onClick={() => {
                          const updatedSettings = { ...project.aiSettings, provider: prov.id as any };
                          updateProject({ aiSettings: updatedSettings });
                        }}
                        className={`p-3 border rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                          isSelected
                            ? "bg-[#1A1A1A] text-[#FAF9F6] border-[#1A1A1A]"
                            : "bg-[#FAF9F6] text-[#1A1A1A] border-[#D1CEC7] hover:bg-[#EFECE6]"
                        }`}
                      >
                        <span className="text-xs font-bold font-mono uppercase tracking-wider">{prov.name}</span>
                        <span className="text-[9px] opacity-70 mt-1 font-sans">{prov.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {project.aiSettings?.provider === "gemini" && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Cloud Engine Enabled</h4>
                  <p className="text-[11px] text-emerald-950/80 leading-normal">
                    Using Google's cloud-based **Gemini 3.5 Flash** model. This is fast, highly capable, and fully integrated out-of-the-box. API keys are managed securely in the backend secrets panel.
                  </p>
                </div>
              )}

              {project.aiSettings?.provider === "ollama" && (
                <div className="space-y-4">
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-2">
                    <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider">Local Ollama Setup Requirement</h4>
                    <p className="text-[11px] text-amber-950/80 leading-normal">
                      Ensure **Ollama** is running on your Mac/local network (typically `http://localhost:11434`). You must have pulled your target model locally first (e.g. run `ollama pull llama3` in your terminal).
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold font-mono text-[#8C887F] uppercase tracking-wider mb-1">
                        Ollama Endpoint URL
                      </label>
                      <input
                        type="text"
                        className="w-full bg-[#FAF9F6] border border-[#D1CEC7] rounded-lg px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-mono"
                        value={project.aiSettings?.ollamaEndpoint}
                        onChange={(e) => {
                          const updatedSettings = { ...project.aiSettings, ollamaEndpoint: e.target.value };
                          updateProject({ aiSettings: updatedSettings });
                        }}
                        placeholder="http://localhost:11434"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold font-mono text-[#8C887F] uppercase tracking-wider mb-1">
                        Local Model Name
                      </label>
                      <input
                        type="text"
                        className="w-full bg-[#FAF9F6] border border-[#D1CEC7] rounded-lg px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-mono"
                        value={project.aiSettings?.ollamaModel}
                        onChange={(e) => {
                          const updatedSettings = { ...project.aiSettings, ollamaModel: e.target.value };
                          updateProject({ aiSettings: updatedSettings });
                        }}
                        placeholder="llama3"
                      />
                      <span className="text-[9px] text-[#8C887F] mt-1 block leading-normal">
                        e.g. `llama3`, `mistral`, `gemma2`, `phi3`, etc. Must match the model name listed in `ollama list`.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {project.aiSettings?.provider === "custom" && (
                <div className="space-y-4">
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-2">
                    <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider">Custom OpenAI-Compatible API</h4>
                    <p className="text-[11px] text-amber-950/80 leading-normal">
                      Connect to local model servers like **LM Studio**, **Llama.cpp**, or **LocalAI** that provide an OpenAI-compatible `/v1/chat/completions` endpoint.
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-bold font-mono text-[#8C887F] uppercase tracking-wider mb-1">
                        API Endpoint Base URL
                      </label>
                      <input
                        type="text"
                        className="w-full bg-[#FAF9F6] border border-[#D1CEC7] rounded-lg px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-mono"
                        value={project.aiSettings?.customEndpoint}
                        onChange={(e) => {
                          const updatedSettings = { ...project.aiSettings, customEndpoint: e.target.value };
                          updateProject({ aiSettings: updatedSettings });
                        }}
                        placeholder="http://localhost:1234/v1"
                      />
                      <span className="text-[9px] text-[#8C887F] mt-1 block leading-normal">
                        Must include `/v1` or equivalent base path (e.g. `http://localhost:1234/v1`).
                      </span>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold font-mono text-[#8C887F] uppercase tracking-wider mb-1">
                        Model Identifier
                      </label>
                      <input
                        type="text"
                        className="w-full bg-[#FAF9F6] border border-[#D1CEC7] rounded-lg px-3 py-2 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-mono"
                        value={project.aiSettings?.customModel}
                        onChange={(e) => {
                          const updatedSettings = { ...project.aiSettings, customModel: e.target.value };
                          updateProject({ aiSettings: updatedSettings });
                        }}
                        placeholder="llama3"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="bg-[#FAF9F6] border-t border-[#D1CEC7] px-6 py-4 flex justify-end shrink-0">
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="px-5 py-2 bg-[#1A1A1A] text-[#FAF9F6] hover:bg-neutral-800 rounded-lg text-xs font-mono uppercase tracking-wider cursor-pointer font-semibold"
              >
                Apply & Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
