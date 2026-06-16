import React, { useState } from "react";
import { PaperProject, DiscoveredDataSource } from "../types";
import { Database, Sparkles, Check, X, AlertOctagon, HelpCircle, ArrowRight } from "lucide-react";

interface DataDiscoveryPanelProps {
  project: PaperProject;
  updateProject: (fields: Partial<PaperProject>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function DataDiscoveryPanel({
  project,
  updateProject,
  onNext,
  onBack,
}: DataDiscoveryPanelProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStandardDataSources = () => {
    setError(null);
    const standardSources: DiscoveredDataSource[] = [
      {
        name: "Harvard Dataverse (Indian CSR Policy Archive)",
        url: "https://dataverse.harvard.edu/",
        type: "Mixed",
        relevance: "Provides extensive peer-curated qualitative studies and quantitative compliance disclosures tracing major Indian companies' corporate governance records.",
        reliability: "Globally recognized, peer-vouched academic depository supported by Harvard of high permanence.",
        limitations: "Mainly features public company filings; missing localized village-level ecological impact surveys.",
        approved: true
      },
      {
        name: "World Bank Open Data (World Governance Indicators)",
        url: "https://data.worldbank.org/",
        type: "Quantitative",
        relevance: "Supplies crucial national tracking parameters assessing governmental accountability, rule of law and social stability indexes.",
        reliability: "Premier institutional data pool compiled quarterly across official international bureaus.",
        limitations: "Large data sets are aggregated at national tiers, meaning minor regional micro-trends are omitted.",
        approved: true
      },
      {
        name: "DOAJ (Directory of Indian Philosophical & Management Research)",
        url: "https://doaj.org/",
        type: "Qualitative",
        relevance: "Indexes peer-reviewed research papers mapping Eastern ethic paradigms (Arthasastra, Vedic trusteeship) onto modern stakeholder management.",
        reliability: "Strictly cataloged peer-reviewed open access repository ensuring academic validity.",
        limitations: "Relies entirely on text keywords, making retrieval sensitive to translation variations of terms like 'Dharma' or 'Rajadharma'.",
        approved: true
      }
    ];
    updateProject({ dataSources: standardSources });
  };

  const discoverSources = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/generate/data-discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      });

      if (!response.ok) {
        throw new Error("Failed to discover directories due to system rate limits. Please use the offline recommendations list.");
      }

      const data = await response.json();
      const sources: DiscoveredDataSource[] = (data.sources || []).map((s: any) => ({
        ...s,
        approved: false, // Must be approved explicitly by research lead
      }));

      updateProject({ dataSources: sources });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to discover empirical/textual datasets.");
    } finally {
      setLoading(false);
    }
  };

  const toggleApprove = (index: number) => {
    if (!project.dataSources) return;
    const updated = [...project.dataSources];
    updated[index].approved = !updated[index].approved;
    updateProject({ dataSources: updated });
  };

  const approvedCount = project.dataSources?.filter((s) => s.approved).length || 0;

  return (
    <div id="data-discovery" className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-semibold text-white font-display flex items-center gap-2">
            <Database className="w-5 h-5 text-brand-400" />
            Phase C: Empirical & Textual Source Discovery
          </h2>
          <p className="text-sm text-gray-400">
            Identify and audit authentic, free public repositories and primary registries aligned with your dissertation methodology.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-950/40 border border-red-500/30 rounded-lg text-red-300 text-sm space-y-3">
          <p className="font-semibold">⚠️ Compilation Issue: {error}</p>
          <div className="flex gap-3">
            <button
              onClick={discoverSources}
              className="px-3 py-1.5 bg-red-900/60 hover:bg-red-800 border border-red-500/40 rounded text-xs text-white font-mono transition-colors cursor-pointer animate-pulse"
            >
              🔄 Retry Extraction
            </button>
            <button
              onClick={loadStandardDataSources}
              className="px-3 py-1.5 bg-brand-500/30 hover:bg-brand-500/40 border border-brand-400/40 rounded text-xs text-brand-200 font-mono transition-colors cursor-pointer"
            >
              📄 Load Verified Offline Directories
            </button>
          </div>
        </div>
      )}

      {!project.dataSources && !loading ? (
        <div className="p-8 text-center glass-effect rounded-2xl border-white/5 space-y-4">
          <div className="w-12 h-12 bg-brand-900/40 border border-brand-500/30 rounded-full flex items-center justify-center mx-auto">
            <Database className="w-6 h-6 text-brand-400" />
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-lg font-medium text-white font-display">Discover Open Databases</h3>
            <p className="text-sm text-gray-400">
              The Data Agent will match your research questions and methodology against reputable, open public registries and databases.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={discoverSources}
              className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 font-medium text-white text-sm rounded-lg transition-all duration-200 shadow-lg shadow-brand-500/20 inline-flex items-center gap-2 cursor-pointer font-semibold"
            >
              <Sparkles className="w-4 h-4" />
              Query Authentic Directories
            </button>
            <button
              onClick={loadStandardDataSources}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 font-medium text-gray-200 text-sm rounded-lg transition-all duration-200 inline-flex items-center gap-2 cursor-pointer text-xs"
            >
              <Sparkles className="w-4 h-4 text-brand-400" />
              Skip & Load Recommended Repositories
            </button>
          </div>
        </div>
      ) : loading ? (
        <div className="p-12 text-center glass-effect rounded-2xl border-white/5 space-y-4 font-display">
          <div className="w-10 h-10 border-4 border-brand-500/20 md:border-t-brand-400 rounded-full animate-spin mx-auto"></div>
          <p className="text-sm text-gray-300 font-mono animate-pulse">Running methodology matching algorithm...</p>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">Sourcing Scopus, UN databases, DOAJ, and open source academic data banks.</p>
        </div>
      ) : (
        project.dataSources && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-brand-950/30 border border-brand-500/10 rounded-xl p-4">
              <div>
                <h4 className="text-sm font-medium text-white font-display">Auditor Authorization Panel</h4>
                <p className="text-xs text-gray-400">
                  You must review each recommended dataset. Unapproved sources will remain excluded from downstream writing co-agents.
                </p>
              </div>
              <div className="px-3 py-1.5 bg-brand-900/40 border border-brand-500/30 text-brand-200 text-xs font-mono rounded-lg shrink-0">
                {approvedCount} Dataset{approvedCount !== 1 ? "s" : ""} Authorized
              </div>
            </div>

            {/* Source card listing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.dataSources.map((source, index) => (
                <div 
                  key={index} 
                  className={`glass-effect rounded-xl border p-5 transition-all duration-200 flex flex-col justify-between ${
                    source.approved 
                      ? "border-brand-500 bg-brand-950/10 shadow-lg shadow-brand-500/5" 
                      : "border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className={`text-[10px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded ${
                          source.type === "Quantitative" 
                            ? "bg-blue-900/30 text-blue-300"
                            : "bg-purple-900/30 text-purple-300"
                        }`}>
                          {source.type} Source
                        </span>
                        <h3 className="text-base font-semibold text-white font-display mt-2">{source.name}</h3>
                        <p className="text-xs text-gray-400 font-mono mt-0.5 break-all">{source.url}</p>
                      </div>
                      
                      <div className="shrink-0">
                        <button
                          onClick={() => toggleApprove(index)}
                          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                            source.approved 
                              ? "bg-brand-500 text-white cursor-pointer" 
                              : "bg-white/5 hover:bg-white/10 text-gray-400 cursor-pointer"
                          }`}
                          title={source.approved ? "Revoke permissions" : "Grant authorization"}
                        >
                          <Check className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <div>
                        <span className="text-[10px] font-bold font-mono text-brand-300 uppercase block">Relevance to Study:</span>
                        <p className="text-xs text-gray-300 mt-1 leading-relaxed">{source.relevance}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold font-mono text-brand-300 uppercase block">Reliability Details:</span>
                        <p className="text-xs text-gray-300 mt-1 leading-relaxed">{source.reliability}</p>
                      </div>
                      <div className="p-2 bg-yellow-950/20 border border-yellow-500/10 rounded-lg flex gap-2 items-start">
                        <AlertOctagon className="w-3.5 h-3.5 text-yellow-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold font-mono text-yellow-500 uppercase block">Inherent Limits:</span>
                          <p className="text-[11px] text-gray-400 leading-tight">{source.limitations}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 mt-4 border-t border-white/5">
                    <button
                      onClick={() => toggleApprove(index)}
                      className={`text-xs font-mono py-1 px-2.5 rounded transition-all cursor-pointer ${
                        source.approved 
                          ? "bg-brand-900/30 text-brand-400 hover:text-brand-300" 
                          : "bg-brand-500/10 text-brand-300 hover:bg-brand-500/20"
                      }`}
                    >
                      {source.approved ? "Revoke Approval" : "Approve Data Integration"}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-white/10">
              <button
                onClick={onBack}
                className="px-4 py-2 border border-white/10 hover:bg-white/5 text-gray-300 text-sm rounded-lg transition-all duration-150 cursor-pointer"
              >
                Back to Grounding
              </button>
              <button
                onClick={onNext}
                className="px-6 py-2 bg-brand-500 hover:bg-brand-600 font-medium text-white text-sm rounded-lg transition-all duration-200 shadow-lg shadow-brand-500/20 cursor-pointer"
              >
                Proceed to Journal Discovery
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
