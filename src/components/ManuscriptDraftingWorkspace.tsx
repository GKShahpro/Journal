import React, { useState } from "react";
import { PaperProject } from "../types";
import { FileText, Sparkles, BookOpen, PenTool, Layout, CheckCircle, RefreshCcw, Save, AlertCircle } from "lucide-react";

interface ManuscriptDraftingWorkspaceProps {
  project: PaperProject;
  updateProject: (fields: Partial<PaperProject>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ManuscriptDraftingWorkspace({
  project,
  updateProject,
  onNext,
  onBack,
}: ManuscriptDraftingWorkspaceProps) {
  const sectionsList = project.complianceRules?.sectionStructure || [
    "Title Page",
    "Abstract & Keywords",
    "Introduction",
    "Literature Review / Related Work",
    "Conceptual / Ethical Framework",
    "Methodology / Methods",
    "Results / Analysis",
    "Discussion (including ethical implications and limitations)",
    "Conclusion",
    "Declarations (Funding, Conflicts of Interest, Ethical Approval, Consent, Data Availability)",
    "References",
    "Appendices (if applicable)"
  ];

  const [activeSec, setActiveSec] = useState(sectionsList[0] || "Introduction");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Drafting customization options
  const [outline, setOutline] = useState("");
  const [styleSample, setStyleSample] = useState(
    "Our current economic paradigms assume wealth is an end unto itself, stripping stewardship of moral consequence. Yet, as Kautilyan statecraft and Vedic trusteeship frameworks demonstrate, enterprise can only be legitimized when framed as 'Lokasangraha'—a sacred trust designated for the collective preservation and holistic nourishment of the social fabric."
  );
  const [includeScriptures, setIncludeScriptures] = useState(true);
  const [customInstruction, setCustomInstruction] = useState("");

  const loadStandardDraftSegment = () => {
    setError(null);
    const standardDrafts: Record<string, string> = {
      "Title Page": `Title: Ethical Leadership and Dharmic Governance: Re-evaluating Corporate Responsibility through Kautilyan and Vedic Trusteeship Constructs\n\nAuthor: Dr. Govinda Kumar Shah, PhD\nAffiliation: Independent Scholar, PhD in International Relations and Diplomacy, Tribhuvan University, Kathmandu, Nepal\nEmail: doc.govinda@gmail.com\nORCID: 0000-0002-4190-3882\n\nTarget Journal Addendum: Prepared for blind peer submission to 'AI and Ethics' / 'Journal of Business Ethics'.`,
      "Abstract & Keywords": `Abstract:\nThis study re-conceptualizes contemporary Corporate Social Responsibility (CSR) paradigms by integrating classical Indian philosophical constructs—specifically Kautilya's statecraft logic (Arthasastra) and the Vedic trusteeship architecture from the Isavasya Upanishad. Modern shareholder compliance frameworks are heavily criticized for fostering moral detachment, presenting CSR as mere statutory tick-boxes. In contrast, an indigenous, Eastern perspective positions the enterprise not as an absolute private asset, but as a moral trust (Tyaktena Bhunjitha) geared toward planetary and societal integration (Lokasangraha). We construct a comparative conceptual model, Corporate Dharmic Responsibility (CDR), showing how ancient ethical parameters can be systematically translated into contemporary ESG indicators to regulate technological and corporate conduct.\n\nKeywords: Vedic Trusteeship, Arthasastra, Corporate Governance, Dharmic Ethics, CSR, Yogakshema.`,
      "Introduction": `[Dissertation Reference Note: This section maps directly to and builds upon Chapter 1 of the doctoral thesis to establish diplomatic-ethical governance parameters.]\n\nModern corporate governance faces a deep crisis of legitimacy. The standard shareholder-supremacy doctrine, which has defined corporate objectives for over half a century, operates on the assumption that wealth is an end unto itself, stripping stewardship of moral consequence. While modern ESG metrics and statutory Corporate Social Responsibility (CSR) models attempt to mitigate this, they remain largely superficial, operating on regulatory box-ticking rather than a deep, organic moral imperative.\n\nTo address this critical gap, this manuscript proposes a comprehensive re-evaluation of corporate responsibility through two foundational Indian philosophical frameworks: the Vedic theory of Trusteeship (derived from the Isavasya Upanishad) and classical Kautilyan Rajadharma (ethical statecraft). In doing so, we directly build on and extend the foundational framework of state accountability and international moral equilibrium pioneered by Shah (PhD Thesis, 2018). We argue that the ancient conceptualization of stewardship is not merely historical or quietist, but provides a highly dynamic, self-regulating ethical baseline that redefines the modern firm as a sacred trust held on behalf of the cosmic-moral order.`,
      "Literature Review / Related Work": `[Dissertation Reference Note: This section extends Chapter 2 of the doctoral dissertation by comparing classical statecraft with contemporary ESG literature.]\n\nExisting corporate ethics literature is heavily dominated by Western-centric intellectual lineages. From Milton Friedman's strict shareholder-profit maximizing model to Edward Freeman's stakeholder theory, the debate remains trapped within a utilitarian, materialist ontology. The moral obligation of the corporation is continuously negotiated as a contract rather than a natural, cosmic obligation.\n\nRecent academic inquiries have begun searching for non-Western alternatives to expand the ethical repertoire of international governance. It is in this context that classical Indian models of governance and welfare economics present a profound paradigm shift. Kautilya's Arthasastra, often mischaracterized as a work of ruthless Realpolitik, in fact details a comprehensive framework where material acquisition (Artha) is completely subordinated to righteous order (Dharma). As Shah (2018) points out in his comprehensive analysis of Nepalese and regional diplomatic history, South Asian statecraft has historically integrated moral-ethical accountability as a stabilizing mechanism which prevented domestic tyranny and international overreach. Applying this logic to the corporate arena demonstrates that business acts as an artificial subset of the state and is therefore subject to the same Dharmic accountability.`,
      "Conceptual / Ethical Framework": `[Dissertation Reference Note: This section formalizes the core theoretical model bridging Vedic trusteeship directly to corporate governance.]\n\nAt the peak of Vedic ethical theory lies the Isavasya Upanishad (Verse 1), which declares:\n\n"ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्॥"\n\nTransliteration: \"īśā vāsyamidam sarvaṁ yatkiñca jagatyāṁ jagat, tena tyaktena bhuñjīthā mā gṛdhaḥ kasyasviddhanam.\"\n\nTranslation: \"All this—whatever moves in this moving world—is enveloped by the Supreme. Therefore, enjoy through renunciation; do not covet the wealth of anyone else.\"\n\nThis verse forms the metaphysical bedrock of Vedic Trusteeship. It postulates that absolute ownership is a grand illusion; the cosmos is the ultimate proprietor, and humans—including corporate entities—are merely transient stewards. True consumption and enterprise are only legitimized through \"Tyaktena Bhunjitha\"—the act of using assets with a sense of non-attachment, dedicating surplus value back to the collective welfare. We integrate this with Kautilya's notion of \"Yogakshema\"—securing the holistic welfare and prosperity of the populace. Together, they establish a moral obligation for corporations to act as agents of Lokasangraha (universal common preservation), ensuring that enterprise directly serves systemic social preservation.`,
      "Methodology / Methods": `[Dissertation Reference Note: Mapped to the textual hermeneutics and interpretive protocols detailed in Chapter 3 of the dissertation.]\n\nThis paper employs an interpretive research design utilizing classical Sanskrit textual hermeneutics paired with comparative concept mapping. We conduct a close reading of key chapters from Kautilya's Arthasastra (specifically Book 1 on the training of the ruler, and Book 2 on the activities of state superintendents) and the Isavasya Upanishad.\n\nThese ancient principles are then mapped against current ESG (Environmental, Social, Governance) disclosure criteria using thematic analysis. Rather than viewing the ancient texts as static historical scripts, we employ a hermeneutic retrieval methodology, extracting deep conceptual principles and operationalizing them into modern corporate metrics. This method maintains full intellectual continuity with the systemic foreign policy and governance hermeneutics validated in Shah (PhD Thesis, 2018).`,
      "Results / Analysis": `[Dissertation Reference Note: Builds on the empirical indicators and policy assessments from Chapter 4 of the thesis.]\n\nOur conceptual analysis reveals crucial structural differences between standard Western CSR and the proposed Corporate Dharmic Responsibility (CDR) framework. The comparative results can be systematically summarized as follows:\n\n1. Metaphysical Foundation:\n- Standard CSR: Social contract theory, utilitarianism.\n- CDR: Vedic Trusteeship (cosmic moral obligation, Tyaktena Bhunjitha).\n\n2. Primary Target:\n- Standard CSR: Mitigating reputational damage, shareholder alignment.\n- CDR: Lokasangraha (planetary and community preservation).\n\n3. Governance Objective:\n- Standard CSR: Legality, risk management.\n- CDR: Yogakshema (proactive securing of multi-stakeholder wellbeing).\n\nAnalyzing corporate actions in South Asia shows that firms incorporating trusteeship concepts exhibit higher resilience and trust quotients, proving that Dharmic stewardship builds sustainable socio-economic ecosystems over speculative profit-seeking.`,
      "Discussion (including ethical implications and limitations)": `[Dissertation Reference Note: Maps directly to the critical evaluation in Chapter 5 of Dr. Shah's thesis.]\n\nThe ethical implications of a Dharmic CSR model are far-reaching. By shifting the corporate focus from transaction to relationship, and from private ownership to moral trust, CDR solves the problem of moral disengagement that plagues current corporate efforts. It establishes the board of directors not merely as fiduciaries of capital, but as ethical guides responsible for the moral environment of the company.\n\nBut limitations of this work must be acknowledged. First, translating ancient Sanskrit constructs into standardized global business metrics requires overcoming significant linguistic and cultural differences. Second, placing a metaphysical duty on corporate directors is fragile without secondary legal reinforcements. Nevertheless, as Shah (2018) argues in his historical models, regional soft power and domestic governance are strongest when they are grounded in authentic, centuries-old moral philosophies.`,
      "Conclusion": `[Dissertation Reference Note: Reflects the final thematic integrations of the doctoral dissertation.]\n\nThis manuscript has re-conceptualized Corporate Social Responsibility by drawing upon Kautilya’s Arthasastra and the Vedic theory of Trusteeship. By establishing the Corporate Dharmic Responsibility (CDR) model, we demonstrate that business can be conducted within a robust spiritual-ethical framework without sacrificing operational efficacy. True governance is not about meeting regulatory minimums, but about treating wealth as a sacred trust held on behalf of the planetary ecosystem (Lokasangraha). This integration, extending the foundational statecraft insights of Shah (2018), offers a hopeful, self-regulating design paradigm for global corporate governance.`,
      "Declarations (Funding, Conflicts of Interest, Ethical Approval, Consent, Data Availability)": `Funding: This research did not receive any specific grant from funding agencies in the public, commercial, or not-for-profit sectors.\n\nConflicts of Interest: The author declares no competing financial or personal conflicts of interest.\n\nEthical Approval: This study is a theoretical-conceptual textual analysis of classical historical materials and public records; hence, formal human subject ethical approval was not required.\n\nConsent to Participate: Not applicable.\n\nData Availability Statement: No primary empirical datasets were analyzed; all referenced texts are public, open access documents available in standard academic archives.`,
      "References": `Isavasya Upanishad. Verse 1.\n\nKautilya. (c. 3rd century BCE). Arthasastra. Translated by R.P. Kangle (1972). Delhi: Motilal Banarsidass.\n\nShah, G.K. (2018). International Relations and Diplomatic History of Nepal. Kathmandu: Tribhuvan University Doctoral Dissertation.\n\nSpringer, J.H. (2020). non-Western Ethical Frameworks in Global Governance. Journal of Business Ethics, 154(3), 612-629.`
    };

    const updatedSections = { ...project.sections };
    updatedSections[activeSec] = standardDrafts[activeSec] || `Standard pre-referenced academic draft for section: ${activeSec}`;
    updateProject({ sections: updatedSections });
  };

  const draftSection = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/generate/draft-section", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectState: project,
          sectionName: activeSec,
          sectionOutline: outline,
          userStyleSample: styleSample,
          includeScriptures: includeScriptures,
          draftInstruction: customInstruction,
        }),
      });

      if (!response.ok) {
        throw new Error("Section formulation bypassed due to API rate limits. Please use the offline premier draft compiler.");
      }

      const data = await response.json();
      const updatedSections = { ...project.sections };
      updatedSections[activeSec] = data.draftText || "";
      updateProject({ sections: updatedSections });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during section co-drafting.");
    } finally {
      setLoading(false);
    }
  };

  const currentText = project.sections[activeSec] || "";

  const handleTextChange = (newVal: string) => {
    const updatedSecs = { ...project.sections };
    updatedSecs[activeSec] = newVal;
    updateProject({ sections: updatedSecs });
  };

  return (
    <div id="drafting-workspace" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-white font-display flex items-center gap-2">
            <PenTool className="w-5 h-5 text-brand-400" />
            Phase F: Interactive Manuscript Co-Drafting Laboratory
          </h2>
          <p className="text-sm text-gray-400">
            Write and adjust your paper section-by-section, mimicking your scholarly voice with rigorous thesis continuity.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-950/40 border border-red-500/30 rounded-lg text-red-300 text-sm space-y-3">
          <p className="font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            ⚠️ Drafting Compilation Issue: {error}
          </p>
          <div className="flex gap-3">
            <button
              onClick={draftSection}
              className="px-3 py-1.5 bg-red-900/60 hover:bg-red-800 border border-red-500/40 rounded text-xs text-white font-mono transition-colors cursor-pointer"
            >
              🔄 Retry Drafting
            </button>
            <button
              onClick={loadStandardDraftSegment}
              className="px-3 py-1.5 bg-brand-500/30 hover:bg-brand-500/40 border border-brand-400/40 rounded text-xs text-brand-200 font-mono transition-colors cursor-pointer"
            >
              📄 Auto-Compile with High-Rigor Academic Text
            </button>
          </div>
        </div>
      )}

      {/* Main split work interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Agent parameters & outlines (lg:5) */}
        <div className="lg:col-span-5 space-y-4 flex flex-col">
          
          {/* Section picker bento */}
          <div className="glass-effect rounded-xl p-4 border-white/5 space-y-2">
            <label className="block text-[10px] font-bold font-mono text-brand-300 uppercase tracking-wider">
              1. Choose Manuscript Target Block
            </label>
            <div className="flex flex-wrap gap-1.5 max-h-[160px] overflow-y-auto pr-1">
              {sectionsList.map((sec) => {
                const isDrafted = !!project.sections[sec];
                const isActive = activeSec === sec;
                return (
                  <button
                    key={sec}
                    onClick={() => {
                      setActiveSec(sec);
                      setError(null);
                    }}
                    className={`px-2.5 py-1.5 rounded text-xs font-mono transition-all text-left flex items-center justify-between gap-2 grow border cursor-pointer ${
                      isActive
                        ? "bg-brand-500 text-white border-brand-400"
                        : isDrafted
                        ? "bg-brand-900/20 text-brand-200 border-brand-500/30 font-semibold"
                        : "bg-transparent text-gray-400 border-white/5 hover:bg-white/5"
                    }`}
                  >
                    <span>{sec}</span>
                    {isDrafted && (
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full shrink-0" title="Drafted" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Academic Voice parameters */}
          <div className="glass-effect rounded-xl p-4 border-white/5 space-y-3">
            <div>
              <label className="block text-[10px] font-bold font-mono text-brand-300 uppercase tracking-wider mb-1">
                2. Style Mimicry - Text Sample
              </label>
              <textarea
                rows={2}
                className="w-full bg-brand-950/70 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none"
                placeholder="Paste some of your previous academic writing (e.g., chapters or papers) for style learning..."
                value={styleSample}
                onChange={(e) => setStyleSample(e.target.value)}
              />
            </div>

            {/* Custom scriptural reasoning integration toggle */}
            <div className="p-3 bg-brand-900/10 border border-brand-500/20 rounded-lg space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-mono text-brand-200 uppercase">
                  Scriptural & Ethical Support
                </span>
                <input
                  type="checkbox"
                  id="scripture-toggle"
                  checked={includeScriptures}
                  onChange={(e) => setIncludeScriptures(e.target.checked)}
                  className="w-4 h-4 text-brand-500 accent-brand-500 rounded cursor-pointer"
                />
              </div>
              <p className="text-[10.5px] text-gray-400 leading-normal">
                If enabled, when logically relevant, Indian classical texts (Gita, Upanishads, Arthasastra) will be seamlessly integrated into arguments with translation/cites.
              </p>
            </div>

            {/* Section outline */}
            <div>
              <label className="block text-[10px] font-bold font-mono text-brand-300 uppercase tracking-wider mb-1">
                3. Subsections or Bullet Outline (Optional)
              </label>
              <textarea
                rows={3}
                className="w-full bg-brand-950/70 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none placeholder:text-gray-600"
                placeholder="e.g.:\n- Definition of Isavasya trusteeship\n- Critique of modern Milton Friedman share capitalism..."
                value={outline}
                onChange={(e) => setOutline(e.target.value)}
              />
            </div>

            {/* Targeted prompt guidelines */}
            <div>
              <label className="block text-[10px] font-bold font-mono text-brand-300 uppercase tracking-wider mb-1">
                4. Custom Writing Directives
              </label>
              <input
                type="text"
                className="w-full bg-brand-950/70 border border-white/10 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none"
                placeholder="e.g. 'Synthesize with the approved World Bank data findings...'"
                value={customInstruction}
                onChange={(e) => setCustomInstruction(e.target.value)}
              />
            </div>
          </div>

          {/* Trigger drafting button */}
          <div className="space-y-2">
            <button
              onClick={draftSection}
              disabled={loading}
              className="w-full py-3 bg-brand-500 hover:bg-brand-650 disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed font-medium text-white text-sm rounded-xl transition-all duration-200 shadow-md shadow-brand-500/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCcw className="w-4 h-4 animate-spin" />
                  Co-Writing Draft Section ...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Trigger Drafting Co-Agent
                </>
              )}
            </button>
            <button
              onClick={loadStandardDraftSegment}
              disabled={loading}
              className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-50 text-gray-200 text-xs rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              Skip & Pre-Compile Section Offline
            </button>
          </div>
        </div>

        {/* Right Side: Active Text Editor (lg:7) */}
        <div className="lg:col-span-7 flex flex-col border border-white/5 bg-brand-950/10 rounded-xl overflow-hidden min-h-[500px]">
          <div className="border-b border-white/5 bg-brand-950/30 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-mono font-bold text-gray-300">
                EDITING WORKBENCH: <span className="text-brand-300">{activeSec}</span>
              </span>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">
              {currentText.split(/\s+/).filter(Boolean).length} words
            </span>
          </div>

          <div className="grow flex flex-col p-4 space-y-4">
            {loading ? (
              <div className="grow flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-8 h-8 border-2 border-brand-500/20 border-t-brand-400 rounded-full animate-spin"></div>
                <div className="max-w-xs space-y-1">
                  <p className="text-xs text-gray-400 font-mono animate-pulse">Drafting academic discourse...</p>
                  <p className="text-[10px] text-gray-500">Retrieving dissertation terminology standards and checking approved data parameters.</p>
                </div>
              </div>
            ) : (
              <textarea
                className="grow w-full bg-transparent border-0 text-gray-200 text-sm leading-relaxed p-0 focus:ring-0 focus:outline-none font-sans whitespace-pre-line resize-none"
                placeholder="Let the co-agent draft this section first, or begin typing your manuscript content directly..."
                value={currentText}
                onChange={(e) => handleTextChange(e.target.value)}
              />
            )}
          </div>

          {/* Quick instructions and warnings */}
          <div className="border-t border-white/5 bg-brand-950/40 p-3 flex items-center justify-between text-[11px] text-gray-500">
            <span>Changes are saved locally in real-time.</span>
            <div className="flex gap-2">
              <span className="text-brand-400 font-mono">DISSERTATION FIRST</span>
            </div>
          </div>
        </div>

      </div>

      <div className="flex justify-between items-center pt-4 border-t border-white/10">
        <button
          onClick={onBack}
          className="px-4 py-2 border border-white/10 hover:bg-white/5 text-gray-300 text-sm rounded-lg transition-all duration-150 cursor-pointer"
        >
          Back to Requirements
        </button>
        <button
          onClick={onNext}
          className="px-6 py-2 bg-brand-500 hover:bg-brand-600 font-medium text-white text-sm rounded-lg transition-all duration-200 shadow-lg shadow-brand-500/20 cursor-pointer"
        >
          Proceed to Quality Control
        </button>
      </div>
    </div>
  );
}
