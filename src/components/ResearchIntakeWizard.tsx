import React, { useState } from "react";
import { PaperProject } from "../types";
import { FileText, Sparkles, BookOpen, AlertCircle } from "lucide-react";

interface ResearchIntakeWizardProps {
  project: PaperProject;
  updateProject: (fields: Partial<PaperProject>) => void;
  onNext: () => void;
}

export default function ResearchIntakeWizard({
  project,
  updateProject,
  onNext,
}: ResearchIntakeWizardProps) {
  const [error, setError] = useState<string | null>(null);

  // Sample Preset for doctoral researcher Doc Govinda (user email is doc.govinda@gmail.com)
  const loadPreset = () => {
    updateProject({
      title: "Ethical Leadership and Dharmic Governance: Re-evaluating Corporate Responsibility through Kautilyan and Vedic Trusteeship Constructs",
      objectives: "To re-conceptualize modern CSR standards by integrating classical Kautilyan (Arthasastra) ethical paradigms and the Vedic framework of trusteeship (Isavasya philosophy), bridging eastern spiritual ethics with corporate governance models.",
      researchQuestions: "1. How do Isavasya Upanishadic notions of trusteeship challenge standard shareholder-primacy models?\n2. In what ways can Kautilya's ethical statecraft concepts guide governance responsibilities for contemporary multinational firms?",
      researchGap: "Existing CSR models are primarily Western-centric, focusing heavily on utility-maximizing theory or basic regulatory tick-box compliance, leaving classical Indian statecraft, systemic ethics, and cosmic-moral frameworks (Dharma) under-researched.",
      methodology: "Theoretical-conceptual analysis drawing on textual hermeneutics of classical Sanskrit texts (Arthasastra, Isavasya Upanishad) paired with comparative policy analysis of standard ESG frameworks.",
      field: "Business Ethics, Philosophy of Management, Indian Philosophy",
      keywords: "Vedic Trusteeship, Arthasastra, Corporate Governance, Dharmic Ethics, CSR",
      preferredJournalScope: "Double-blind peer-reviewed journals focusing on global ethics and business philosophy, Scopus/Web of Science indexed, with low/zero publishing charges (APC).",
      articleType: "Theoretical/Conceptual",
      dissertationMaterials: "Chapter 3: Philosophical Roots of Dharmic Stewardship. Notes that wealth is an instrument of social preservation (Lokasangraha) and ownership is a sacred trust (Isavasya). Extracted over fifteen 15 primary citations on welfare economics of Kautilya.",
      styleAspiration: "Rigorous Sanskrit-grounded hermeneutic analysis with precise Western academic philosophy comparisons. Avoid any dry, mechanical writing.",
      authorDetails: "Dr. Govinda Kumar Shah, PhD in International Relations and Diplomacy (Tribhuvan University, Nepal) - Independent Scholar",
    });
    setError(null);
  };

  const isFormValid = () => {
    return (
      project.title.trim() !== "" &&
      project.objectives.trim() !== "" &&
      project.researchQuestions.trim() !== "" &&
      project.researchGap.trim() !== "" &&
      project.methodology.trim() !== "" &&
      project.field.trim() !== ""
    );
  };

  const handleNextClick = () => {
    if (!isFormValid()) {
      setError("Please fill in at least the first 6 essential research inputs (marked with *) to proceed.");
      return;
    }
    setError(null);
    onNext();
  };

  return (
    <div id="intake-wizard" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-white font-display flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-400" />
            Phase A: Research Intake & Configuration
          </h2>
          <p className="text-sm text-gray-400">
            Define your doctoral dissertation's core anchors to calibrate downstream generative agents.
          </p>
        </div>
        <button
          onClick={loadPreset}
          className="px-4 py-2 bg-brand-900/40 hover:bg-brand-900/70 border border-brand-500/30 text-brand-300 rounded-lg text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
          Load 'Dharmic Ethics' Dissertation Preset
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-lg text-red-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Grid of inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
              1. Proposed Research Title *
            </label>
            <input
              type="text"
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
              placeholder="e.g., Ethical Leadership models in Upanishads..."
              value={project.title}
              onChange={(e) => updateProject({ title: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
              2. Research Objectives *
            </label>
            <textarea
              rows={3}
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
              placeholder="Specify primary and secondary research aims..."
              value={project.objectives}
              onChange={(e) => updateProject({ objectives: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
              3. Research Questions (RQs) *
            </label>
            <textarea
              rows={3}
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
              placeholder="1. How does construct A relate block B? ..."
              value={project.researchQuestions}
              onChange={(e) => updateProject({ researchQuestions: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
              4. Identified Research Gap *
            </label>
            <textarea
              rows={3}
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
              placeholder="Identify the main academic gap your paper resolves..."
              value={project.researchGap}
              onChange={(e) => updateProject({ researchGap: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
              5. Research Methodology *
            </label>
            <textarea
              rows={2}
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
              placeholder="Describe your design (textual, qualitative, empirical)..."
              value={project.methodology}
              onChange={(e) => updateProject({ methodology: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
              6. Target Discipline or Field *
            </label>
            <input
              type="text"
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
              placeholder="e.g., Philosophy, Ethics of Technology, Strategic Management"
              value={project.field}
              onChange={(e) => updateProject({ field: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
              7. Keywords List
            </label>
            <input
              type="text"
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
              placeholder="Separated by commas..."
              value={project.keywords}
              onChange={(e) => updateProject({ keywords: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
              8. Preferred Journal Scope / Vibe
            </label>
            <input
              type="text"
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
              placeholder="e.g., Highly cited Elsevier, subscription only, open to alternative paradigms"
              value={project.preferredJournalScope}
              onChange={(e) => updateProject({ preferredJournalScope: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
                9. Conceptual Style
              </label>
              <select
                className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
                value={project.articleType}
                onChange={(e) => updateProject({ articleType: e.target.value })}
              >
                <option value="Theoretical/Conceptual">Theoretical & Conceptual</option>
                <option value="Empirical (Quantitative)">Empirical - Quantitative</option>
                <option value="Empirical (Qualitative)">Empirical - Qualitative</option>
                <option value="Mixed-Method">Mixed-Method</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1 font-mono uppercase tracking-wider">
                Author & Style Signature
              </label>
              <input
                type="text"
                className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
                placeholder="e.g., Dr. Govinda"
                value={project.authorDetails}
                onChange={(e) => updateProject({ authorDetails: e.target.value })}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-gray-300 font-mono uppercase tracking-wider">
                10. Core Dissertation / Thesis Excerpts
              </label>
              <span className="text-[10px] text-brand-400 font-mono">INTELLECTUAL FOUNDATION</span>
            </div>
            <textarea
              rows={2}
              className="w-full bg-brand-950/60 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-brand-500 placeholder:text-gray-600 mb-3"
              placeholder="Paste dissertation abstract, full chapters, theoretical frameworks, or key citations that the paper must build upon..."
              value={project.dissertationMaterials}
              onChange={(e) => updateProject({ dissertationMaterials: e.target.value })}
            />
            
            {/* Elegant academic reminder for Govinda's requirements */}
            <div className="p-3.5 bg-[#FAF8F5] border border-[#D1CEC7] rounded-lg space-y-2 mt-2">
              <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#1A1A1A] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                PhD Thesis Grounding & Scriptural Mandates Active
              </h4>
              <p className="text-[11px] text-[#6B665E] leading-relaxed">
                The compilation co-agents are configured to prioritize <strong>Dr. Govinda Kumar Shah's</strong> doctoral dissertation (<em>Tribhuvan University, Nepal</em>) as the central conceptual framework—injecting substantial in-text citations throughout.
              </p>
              <p className="text-[11px] text-[#6B665E] leading-relaxed">
                Furthermore, all drafting procedures will draw on <strong>authentic Hindu scriptures</strong> (Vedas, Upanishads, Bhagavad Gita, and Arthashastra) using verified, non-simulated historical citation indexes.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-white/10">
        <button
          onClick={handleNextClick}
          className="px-6 py-2 bg-brand-500 hover:bg-brand-600 font-medium text-white text-sm rounded-lg transition-all duration-200 shadow-lg shadow-brand-500/20 flex items-center gap-2 cursor-pointer"
        >
          Verify Inputs & Establish Grounding
          <FileText className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
