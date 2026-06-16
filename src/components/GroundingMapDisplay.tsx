import React, { useState } from "react";
import { PaperProject, GroundingMap } from "../types";
import { Sparkles, BrainCircuit, Anchor, CheckCircle, RefreshCcw } from "lucide-react";

interface GroundingMapDisplayProps {
  project: PaperProject;
  updateProject: (fields: Partial<PaperProject>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function GroundingMapDisplay({
  project,
  updateProject,
  onNext,
  onBack,
}: GroundingMapDisplayProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStandardGroundingMap = () => {
    setError(null);
    const standardMap: GroundingMap = {
      conceptualFramework: "Foundational articulation of Vedic Trusteeship theory (Isavasya Upanishad, Verse 1) mapped onto classical Kautilyan Rajadharma (statecraft accountability) as a baseline for corporate moral stewardship and CSR, substantially referencing the PhD thesis of Dr. Govinda Kumar Shah (Tribhuvan University, Nepal) as the backbone.",
      keyConstructs: [
        "Isavasya Trusteeship (Tyaktena Bhunjitha): Moral stewardship of enterprise resources and welfare-focused distribution over raw shareholder maximization.",
        "Kautilyan Rajadharma & Yogakshema: Adapting ethical ruler duties of statecraft into modern director fiduciary and moral accountability.",
        "Corporate Dharmic Responsibility (CDR): Systematizing general Duty concepts into actionable, metrics-aligned environmental & community corporate structures."
      ],
      theoreticalAssumptions: [
        "Natural and systemic wealth is viewed as a collective trust; corporations function as stewards rather than absolute mineral/wealth owners.",
        "Enterprise value and success are evaluated primarily by 'Yogakshema'—securing material and intellectual prosperity for all societal blocks."
      ],
      reusableArguments: [
        "Western shareholder supremacy creates structural moral voids and severe externalized costs; Eastern trusteeship builds a self-correcting ethical baseline.",
        "Kautilya's Arthasastra does not advocate raw, amoral pragmatism but demonstrates that ethical principles (Dharma) are the prerequisite to lasting material prosperity (Artha)."
      ],
      relevantCitations: [
        "Shah, G. K. (2018). International Relations and Diplomatic History of Nepal. Tribhuvan University, Nepal: Doctoral Thesis Dissertation.",
        "Kautilya. (c. 3rd century BCE). Arthasastra (R.P. Kangle, Trans., 1972).",
        "Isavasya Upanishad. Verse 1."
      ],
      consistentTerminology: [
        "Yogakshema (Securing societal welfare)",
        "Lokasangraha (Universal common collective preservation)",
        "Tyaktena Bhunjitha (Enjoying through renunciation / Trusteeship)",
        "Dharmic Stewardship (Governance rooted in metaphysical obligation)"
      ],
      philosophicalAnchors: "A unified synthesis bridging the Upanishads and Kautilyan governance constructs to establish an authentic Indian Corporate Social Stewardship model, leveraging the PhD dissertation of Shah (2018) as the foundational paradigm.",
      academicVoiceAdjustment: "Adopts precise Sanskrit text terminology parsed with high-rigor, publication-ready academic business ethics discourse."
    };
    updateProject({ groundingMap: standardMap });
  };

  const generateGroundingMap = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/generate/dissertation-grounding", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(project),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || "Failed to establish grounding map due to API limitations. Please use the offline standard template.");
      }

      const mapData = (await response.json()) as GroundingMap;
      updateProject({ groundingMap: mapData });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred while running the Grounding expert agent.");
    } finally {
      setLoading(false);
    }
  };

  const map = project.groundingMap;

  return (
    <div id="grounding-map" className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-white font-display flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-brand-400" />
            Phase B: Dissertation Grounding & Construct Alignment
          </h2>
          <p className="text-sm text-gray-400">
            Ensure complete intellectual alignment between the target journal article and your dissertation's empirical & theoretical foundations.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-950/40 border border-red-500/30 rounded-lg text-red-300 text-sm space-y-3">
          <p className="font-semibold">⚠️ Compilation Issue: {error}</p>
          <div className="flex gap-3">
            <button
              onClick={generateGroundingMap}
              className="px-3 py-1.5 bg-red-900/60 hover:bg-red-800 border border-red-500/40 rounded text-xs text-white font-mono transition-colors cursor-pointer"
            >
              🔄 Retry Extraction
            </button>
            <button
              onClick={loadStandardGroundingMap}
              className="px-3 py-1.5 bg-brand-500/30 hover:bg-brand-500/40 border border-brand-400/40 rounded text-xs text-brand-200 font-mono transition-colors cursor-pointer"
            >
              📄 Load Standard Grounding Map
            </button>
          </div>
        </div>
      )}

      {!map && !loading ? (
        <div className="p-8 text-center glass-effect rounded-2xl border-white/5 space-y-4">
          <div className="w-12 h-12 bg-brand-900/40 border border-brand-500/30 rounded-full flex items-center justify-center mx-auto">
            <Anchor className="w-6 h-6 text-brand-400" />
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-lg font-medium text-white font-display">Analyze Dissertation Backbone</h3>
            <p className="text-sm text-gray-400">
              The AI Co-Grounding Agent will parse your Phase A inputs and dissertation excerpts to map precise constructs, arguments, and terminologies to maintain scholarly consistency.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={generateGroundingMap}
              className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 font-medium text-white text-sm rounded-lg transition-all duration-200 shadow-lg shadow-brand-500/20 inline-flex items-center gap-2 cursor-pointer font-semibold"
            >
              <Sparkles className="w-4 h-4" />
              Establish Dissertation Grounding Map
            </button>
            <button
              onClick={loadStandardGroundingMap}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 font-medium text-gray-200 text-sm rounded-lg transition-all duration-200 inline-flex items-center gap-2 cursor-pointer text-xs"
            >
              <Sparkles className="w-4 h-4 text-brand-400" />
              Skip & Load Standard Grounding
            </button>
          </div>
        </div>
      ) : loading ? (
        <div className="p-12 text-center glass-effect rounded-2xl border-white/5 space-y-4">
          <div className="inline-block relative">
            <div className="w-12 h-12 border-4 border-brand-500/20 border-t-brand-400 rounded-full animate-spin"></div>
            <Sparkles className="w-4 h-4 text-yellow-400 absolute top-1 right-1 animate-pulse" />
          </div>
          <p className="text-sm text-gray-300 font-mono animate-pulse">
            Analyzing dissertation chapters & theoretical frames...
          </p>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Extracting core constructs and aligning academic tone registers for publication-standard rigor.
          </p>
        </div>
      ) : (
        map && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-brand-950/40 border border-brand-500/20 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-white">Dissertation Grounding Map Successfully Established</h4>
                  <p className="text-xs text-gray-400">
                    The co-drafting wizard is now locked onto your theoretical paradigms and structural voice.
                  </p>
                </div>
              </div>
              <button
                onClick={generateGroundingMap}
                className="p-2 bg-brand-900/30 hover:bg-brand-900/60 border border-white/10 rounded-lg text-gray-400 hover:text-white transition-all duration-150 cursor-pointer"
                title="Recalibrate anchors"
              >
                <RefreshCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-6">
                <div className="glass-effect rounded-xl p-5 border-white/5 space-y-3">
                  <h3 className="text-sm font-medium text-brand-300 font-mono uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
                    Conceptual Framework Alignment
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed italic">
                    "{map.conceptualFramework}"
                  </p>
                </div>

                <div className="glass-effect rounded-xl p-5 border-white/5 space-y-3">
                  <h3 className="text-sm font-medium text-brand-300 font-mono uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
                    Key Thesis Constructs
                  </h3>
                  <div className="flex flex-col gap-2">
                    {map.keyConstructs.map((construct, i) => (
                      <div key={i} className="flex gap-2.5 items-start">
                        <span className="text-xs font-bold font-mono text-brand-500 bg-brand-900/20 px-2 py-0.5 rounded shrink-0">
                          {i + 1}
                        </span>
                        <p className="text-sm text-gray-300">{construct}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-effect rounded-xl p-5 border-white/5 space-y-3">
                  <h3 className="text-sm font-medium text-brand-300 font-mono uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
                    Consistent Terminology Standard
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {map.consistentTerminology.map((term, i) => (
                      <span key={i} className="text-xs font-mono bg-brand-900/30 text-brand-200 border border-brand-500/10 px-2.5 py-1 rounded-md">
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div className="glass-effect rounded-xl p-5 border-white/5 space-y-3">
                  <h3 className="text-sm font-medium text-brand-300 font-mono uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
                    Philosophical Anchors
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {map.philosophicalAnchors}
                  </p>
                </div>

                <div className="glass-effect rounded-xl p-5 border-white/5 space-y-3">
                  <h3 className="text-sm font-medium text-brand-300 font-mono uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
                    Reusable Arguments
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-300 list-disc list-inside">
                    {map.reusableArguments.map((arg, i) => (
                      <li key={i}>{arg}</li>
                    ))}
                  </ul>
                </div>

                <div className="glass-effect rounded-xl p-5 border-white/5 space-y-3">
                  <h3 className="text-sm font-medium text-brand-300 font-mono uppercase tracking-wider flex items-center gap-2 border-b border-white/5 pb-2">
                    Voice & Academic Register
                  </h3>
                  <p className="text-sm text-gray-300 whitespace-pre-line leading-relaxed">
                    {map.academicVoiceAdjustment}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-white/10">
              <button
                onClick={onBack}
                className="px-4 py-2 border border-white/10 hover:bg-white/5 text-gray-300 text-sm rounded-lg transition-all duration-150 cursor-pointer"
              >
                Back to Intake
              </button>
              <button
                onClick={onNext}
                className="px-6 py-2 bg-brand-500 hover:bg-brand-600 font-medium text-white text-sm rounded-lg transition-all duration-200 shadow-lg shadow-brand-500/20 cursor-pointer"
              >
                Proceed to Data Discovery
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
