/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useAppState } from "../context/StateContext";
import { SectorNews, DevelopmentHub, FundingWatch } from "../types";
import { NsercLogo } from "./NsercLogo";
import { 
  Newspaper, 
  Award, 
  Palette, 
  PiggyBank, 
  Share2, 
  Copy, 
  Clock, 
  Lock, 
  UserCheck, 
  Plus, 
  Sparkles,
  ExternalLink,
  Check,
  Megaphone
} from "lucide-react";

export const GrowthSuite: React.FC = () => {
  const { 
    currentUser, 
    news, 
    addNewsItem, 
    growthOpportunities, 
    addGrowthOpportunity, 
    fundingOpportunities, 
    addFundingOpportunity,
    departments,
    isLoadingServerData
  } = useAppState();

  const [activeSubTab, setActiveSubTab] = useState<"news" | "dev" | "studio" | "funding">("news");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form states
  const [newNewsTitle, setNewNewsTitle] = useState("");
  const [newNewsSummary, setNewNewsSummary] = useState("");
  const [newNewsCat, setNewNewsCat] = useState<"Niger State" | "Nigeria" | "Africa" | "Global">("Niger State");
  const [newNewsLink, setNewNewsLink] = useState("");

  const [newDevTitle, setNewDevTitle] = useState("");
  const [newDevType, setNewDevType] = useState<"Course" | "Scholarship" | "Training">("Course");
  const [newDevProv, setNewDevProv] = useState("");
  const [newDevDept, setNewDevDept] = useState("Engineering");
  const [newDevDeadline, setNewDevDeadline] = useState("");
  const [newDevUrl, setNewDevUrl] = useState("");
  const [newDevDesc, setNewDevDesc] = useState("");

  const [newFundTitle, setNewFundTitle] = useState("");
  const [newFundGrantor, setNewFundGrantor] = useState("");
  const [newFundAmount, setNewFundAmount] = useState("");
  const [newFundDeadline, setNewFundDeadline] = useState("");
  const [newFundPurpose, setNewFundPurpose] = useState("");

  // Content Studio states
  const [studioTopic, setStudioTopic] = useState("");
  const [studioTemplate, setStudioTemplate] = useState<"Standard" | "Announcement" | "Regulation">("Regulation");
  const [studioKeywords, setStudioKeywords] = useState("");
  const [studioResult, setStudioResult] = useState("");
  const [studioLoading, setStudioLoading] = useState(false);
  const [referenceFeed, setReferenceFeed] = useState<any[]>([]);

  // Roles Vettings
  const isComms = currentUser?.role === "Comms admin";
  const isHR = currentUser?.role === "HR/Admin";
  const isLeadership = currentUser?.role === "Leadership/Executive";

  const canAccessStudio = isComms || isHR;
  const canAccessFunding = isLeadership || isHR;

  // Fetch Reference feeds when opening Studio
  React.useEffect(() => {
    if (activeSubTab === "studio") {
      fetch("/api/reference-posts")
        .then((r) => r.json())
        .then((data) => setReferenceFeed(data))
        .catch(() => {});
    }
  }, [activeSubTab]);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // WhatsApp daily aggregator formatter
  const handleCopyWhatsAppBroadcast = () => {
    const header = `*NSERC DAILY ELECTRICITY DIGEST* ⚡\n_Niger State Electricity Regulatory Commission_\n📆 Date: ${new Date().toLocaleDateString()}\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    const body = news
      .map(
        (n, idx) =>
          `*${idx + 1}. [${n.category.toUpperCase()}] ${n.title}*\n${n.summary}\n🔗 _Read more: ${n.link}_\n`
      )
      .join("\n");
    const footer = `\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n💡 _Distributed by NSERC Government & Media Relations Unit_`;
    
    handleCopyText(header + body + footer, "whatsapp-broadcast");
  };

  const handleGenerateSocialPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studioTopic) return;
    setStudioLoading(true);
    setStudioResult("");

    try {
      const response = await fetch("/api/gemini/generate-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: studioTopic,
          template: studioTemplate,
          keywords: studioKeywords
        })
      });
      if (response.ok) {
        const data = await response.json();
        setStudioResult(data.text);
      }
    } catch (e) {
      // Fallback
      setStudioResult(`[NSERC Branded Post Fallback]\n⚡ Topic: ${studioTopic}\n🔑 Regulation Ref: Niger State Power Sector Law 2024\n\nUnder our regulatory commitment, NSERC remains dedicated to supporting consumer metering, safe mini-grid standards, and independent grid stabilization.\n\n#NSERC #NigerStatePower #StateElectricityRegulations`);
    } finally {
      setStudioLoading(false);
    }
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNewsTitle || !newNewsSummary) return;
    addNewsItem({
      title: newNewsTitle,
      summary: newNewsSummary,
      category: newNewsCat,
      link: newNewsLink || "#"
    });
    setNewNewsTitle("");
    setNewNewsSummary("");
    setNewNewsLink("");
  };

  const handleDevSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDevTitle || !newDevProv || !newDevDeadline) return;
    addGrowthOpportunity({
      title: newDevTitle,
      type: newDevType,
      provider: newDevProv,
      department: newDevDept,
      deadline: newDevDeadline,
      url: newDevUrl || "#",
      description: newDevDesc
    });
    setNewDevTitle("");
    setNewDevProv("");
    setNewDevUrl("");
    setNewDevDesc("");
  };

  const handleFundingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFundTitle || !newFundGrantor || !newFundAmount || !newFundDeadline) return;
    addFundingOpportunity({
      title: newFundTitle,
      grantor: newFundGrantor,
      amount: newFundAmount,
      deadline: newFundDeadline,
      purpose: newFundPurpose,
      url: "#"
    });
    setNewFundTitle("");
    setNewFundGrantor("");
    setNewFundAmount("");
    setNewFundPurpose("");
  };

  return (
    <div className="space-y-8 animate-fade-in" id="info-growth-suite">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-serif text-brand-blue font-bold tracking-tight">
          Info & Growth Suite
        </h2>
        <p className="text-xs text-brand-muted mt-1">
          Accredited news pipeline, personnel development resources, social studio, and commission capital funding tracker.
        </p>
      </div>

      {/* Local Navigation Tabs */}
      <div className="flex border-b border-brand-border" id="growth-suite-tabs">
        <button
          onClick={() => setActiveSubTab("news")}
          className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider font-sans border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === "news"
              ? "border-brand-gold text-brand-blue font-bold"
              : "border-transparent text-brand-muted hover:text-brand-ink"
          }`}
        >
          <Newspaper className="w-4 h-4 shrink-0" />
          Sector News Digest
        </button>
        <button
          onClick={() => setActiveSubTab("dev")}
          className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider font-sans border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === "dev"
              ? "border-brand-gold text-brand-blue font-bold"
              : "border-transparent text-brand-muted hover:text-brand-ink"
          }`}
        >
          <Award className="w-4 h-4 shrink-0" />
          Personal Development Hub
        </button>
        <button
          onClick={() => setActiveSubTab("studio")}
          className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider font-sans border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === "studio"
              ? "border-brand-gold text-brand-blue font-bold"
              : "border-transparent text-brand-muted hover:text-brand-ink"
          }`}
        >
          <Palette className="w-4 h-4 shrink-0" />
          Content Studio
          {!canAccessStudio && <Lock className="w-3 h-3 text-brand-muted shrink-0" />}
        </button>
        <button
          onClick={() => setActiveSubTab("funding")}
          className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider font-sans border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === "funding"
              ? "border-brand-gold text-brand-blue font-bold"
              : "border-transparent text-brand-muted hover:text-brand-ink"
          }`}
        >
          <PiggyBank className="w-4 h-4 shrink-0" />
          Funding Watch
          {!canAccessFunding && <Lock className="w-3 h-3 text-brand-muted shrink-0" />}
        </button>
      </div>

      {/* Tab content 1: Sector News */}
      {activeSubTab === "news" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* List panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-serif font-bold text-brand-ink">
                Aggregated Energy Highlights
              </h3>
              <button
                onClick={handleCopyWhatsAppBroadcast}
                className="py-1.5 px-3 bg-brand-success hover:bg-brand-success/90 text-white rounded-[3px] text-xs font-semibold flex items-center gap-1.5 transition-colors"
                id="whatsapp-broadcast-btn"
              >
                <Share2 className="w-3.5 h-3.5" />
                {copiedId === "whatsapp-broadcast" ? "Copied Digest!" : "Copy for WhatsApp Broadcast"}
              </button>
            </div>

            <div className="space-y-4">
              {isLoadingServerData ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <div key={`news-skeleton-${idx}`} className="bg-white p-5 rounded-[4px] border border-brand-border space-y-3 animate-pulse">
                    <div className="flex justify-between items-center">
                      <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-20"></div>
                      <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-24"></div>
                    </div>
                    <div className="h-5 bg-gray-300 dark:bg-zinc-700 rounded w-4/5"></div>
                    <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-full"></div>
                    <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-5/6"></div>
                    <div className="h-3 bg-gray-100 dark:bg-zinc-800 rounded w-1/3 pt-1"></div>
                  </div>
                ))
              ) : news.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-[4px] border border-brand-border">
                  <Newspaper className="w-10 h-10 text-brand-muted mx-auto mb-3" />
                  <p className="text-sm font-bold text-brand-ink">No sector news highlights found</p>
                  <p className="text-xs text-brand-muted mt-1">Curated real-time regulatory briefs are temporarily unavailable.</p>
                </div>
              ) : (
                news.map((n) => (
                  <div key={n.id} className="bg-white p-5 rounded-[4px] border border-brand-border space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase bg-blue-50 text-brand-blue border border-blue-100 px-2 py-0.5 rounded">
                        {n.category}
                      </span>
                      <span className="text-[10px] font-mono text-brand-muted flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {n.date}
                      </span>
                    </div>
                    <h4 className="text-base font-serif font-bold text-brand-ink leading-snug">{n.title}</h4>
                    <p className="text-xs text-brand-muted leading-relaxed">{n.summary}</p>
                    <div className="pt-2 flex justify-between items-center border-t border-brand-border/40">
                      <a
                        href={n.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-brand-blue hover:underline font-semibold flex items-center gap-1"
                      >
                        Verify full article <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        onClick={() => handleCopyText(`*${n.title}*\n${n.summary}\nRead more: ${n.link}`, n.id)}
                        className="text-[10px] font-mono text-brand-muted hover:text-brand-blue flex items-center gap-1 font-semibold"
                      >
                        <Copy className="w-3.5 h-3.5" /> {copiedId === n.id ? "Copied" : "Copy Brief"}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Add News panel (restricted to Comms/HR/Exec) */}
          <div className="lg:col-span-1">
            {canAccessStudio ? (
              <div className="bg-white p-6 rounded-[4px] border border-brand-border space-y-4">
                <div className="border-b border-brand-border pb-2">
                  <h3 className="text-sm font-bold text-brand-ink uppercase font-mono tracking-wider flex items-center gap-2">
                    <Plus className="w-4 h-4 text-brand-gold" /> Add Daily News Item
                  </h3>
                </div>
                <form onSubmit={handleNewsSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Headline</label>
                    <input
                      type="text"
                      required
                      value={newNewsTitle}
                      onChange={(e) => setNewNewsTitle(e.target.value)}
                      placeholder="e.g. Shiroro Dam Hydropower Output Hits New High"
                      className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Scope Category</label>
                      <select
                        value={newNewsCat}
                        onChange={(e) => setNewNewsCat(e.target.value as any)}
                        className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                      >
                        <option value="Niger State">Niger State</option>
                        <option value="Nigeria">Nigeria</option>
                        <option value="Africa">Africa</option>
                        <option value="Global">Global</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Source URL</label>
                      <input
                        type="text"
                        value={newNewsLink}
                        onChange={(e) => setNewNewsLink(e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Condensed Summary</label>
                    <textarea
                      required
                      rows={5}
                      value={newNewsSummary}
                      onChange={(e) => setNewNewsSummary(e.target.value)}
                      placeholder="Provide a highly professional summary suitable for internal briefs and state-wide WhatsApp news broadcast..."
                      className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none resize-none leading-relaxed"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-[4px] font-semibold text-xs transition-colors"
                  >
                    Accredit daily news
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-[#F7F6F2] p-5 rounded-[4px] border border-brand-border">
                <p className="text-xs font-bold text-brand-ink font-mono uppercase">Media Admin Locked</p>
                <p className="text-xs text-brand-muted mt-1">
                  Only users with the **Comms Admin** or **HR/Admin** role can append daily electricity industry news briefs.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab content 2: Personal Development Hub */}
      {activeSubTab === "dev" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main List filtered by User's Department */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-base font-serif font-bold text-brand-ink">
              Tailored Personnel Training & Fellowships
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {isLoadingServerData ? (
                Array.from({ length: 4 }).map((_, idx) => (
                  <div key={`dev-skeleton-${idx}`} className="bg-white p-5 rounded-[4px] border border-brand-border space-y-3 animate-pulse">
                    <div className="flex justify-between items-center">
                      <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-16"></div>
                      <div className="h-3 bg-gray-100 dark:bg-zinc-850 rounded w-20"></div>
                    </div>
                    <div className="h-5 bg-gray-300 dark:bg-zinc-700 rounded w-5/6"></div>
                    <div className="h-3 bg-gray-200 dark:bg-zinc-800 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-100 dark:bg-zinc-850 rounded w-full"></div>
                    <div className="h-8 bg-gray-50 dark:bg-zinc-900 rounded w-full mt-2"></div>
                  </div>
                ))
              ) : growthOpportunities.length === 0 ? (
                <div className="col-span-full bg-white p-12 text-center rounded-[4px] border border-brand-border">
                  <Award className="w-10 h-10 text-brand-muted mx-auto mb-3" />
                  <p className="text-sm font-bold text-brand-ink">No training opportunities listed</p>
                  <p className="text-xs text-brand-muted mt-1">Developmental programs for Niger State electrical specialists will appear here.</p>
                </div>
              ) : (
                growthOpportunities.map((o) => {
                  // If it's a general course or matches user department
                  const isRelevant = o.department === "All" || currentUser?.department.includes(o.department) || o.department === currentUser?.department;

                  return (
                    <div key={o.id} className={`bg-white p-5 rounded-[4px] border flex flex-col justify-between shadow-2xs ${
                      isRelevant ? "border-brand-blue" : "border-brand-border opacity-70"
                    }`}>
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-bold font-mono uppercase bg-amber-50 text-brand-gold border border-brand-gold/25 px-1.5 py-0.5 rounded">
                            {o.type}
                          </span>
                          <span className="text-[10px] font-mono text-brand-muted">Deadline: {o.deadline}</span>
                        </div>
                        
                        <h4 className="text-base font-serif font-bold text-brand-ink mt-2">{o.title}</h4>
                        <p className="text-[11px] font-mono text-brand-blue mt-1">Provider: {o.provider}</p>
                        <p className="text-xs text-brand-muted mt-2 leading-relaxed">{o.description}</p>
                      </div>

                      <div className="pt-3 border-t border-brand-border/40 mt-4 flex items-center justify-between">
                        <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded font-mono ${
                          isRelevant ? "bg-emerald-50 text-brand-success border border-emerald-100" : "bg-gray-50 text-brand-muted border border-gray-100"
                        }`}>
                          {isRelevant ? "⚡ Recommended for You" : `${o.department} Unit`}
                        </span>
                        <a
                          href={o.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-brand-blue hover:underline font-semibold flex items-center gap-0.5"
                        >
                          Enroll <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Add development opportunities */}
          <div className="lg:col-span-1">
            {isHR || isLeadership ? (
              <div className="bg-white p-6 rounded-[4px] border border-brand-border space-y-4">
                <div className="border-b border-brand-border pb-2">
                  <h3 className="text-sm font-bold text-brand-ink uppercase font-mono tracking-wider flex items-center gap-2">
                    <Plus className="w-4 h-4 text-brand-gold" /> Log Training/Fellowship
                  </h3>
                </div>
                <form onSubmit={handleDevSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Opportunity Title</label>
                    <input
                      type="text"
                      required
                      value={newDevTitle}
                      onChange={(e) => setNewDevTitle(e.target.value)}
                      placeholder="e.g. Smart Metering & Grid Protection"
                      className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Type</label>
                      <select
                        value={newDevType}
                        onChange={(e) => setNewDevType(e.target.value as any)}
                        className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none cursor-pointer"
                      >
                        <option value="Course">Course</option>
                        <option value="Scholarship">Scholarship</option>
                        <option value="Training">Training</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Target Department</label>
                      <select
                        value={newDevDept}
                        onChange={(e) => setNewDevDept(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none cursor-pointer"
                      >
                        <option value="All">All Units</option>
                        {departments.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Provider Agency</label>
                      <input
                        type="text"
                        required
                        value={newDevProv}
                        onChange={(e) => setNewDevProv(e.target.value)}
                        placeholder="NAPTIN"
                        className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Enrollment Deadline</label>
                      <input
                        type="date"
                        required
                        value={newDevDeadline}
                        onChange={(e) => setNewDevDeadline(e.target.value)}
                        className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Application URL</label>
                    <input
                      type="text"
                      value={newDevUrl}
                      onChange={(e) => setNewDevUrl(e.target.value)}
                      placeholder="https://naptin.gov.ng"
                      className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Detailed Syllabus / Description</label>
                    <textarea
                      rows={3}
                      value={newDevDesc}
                      onChange={(e) => setNewDevDesc(e.target.value)}
                      placeholder="Enter a brief overview of prerequisites and learning outcomes..."
                      className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none resize-none leading-relaxed"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-[4px] font-semibold text-xs transition-colors"
                  >
                    Publish Opportunity
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-[#F7F6F2] p-5 rounded-[4px] border border-brand-border">
                <p className="text-xs font-bold text-brand-ink font-mono uppercase">Personnel Admin Locked</p>
                <p className="text-xs text-brand-muted mt-1">
                  Only users with the **HR/Admin** or **Leadership/Executive** role can publish new developmental courses and fellowships.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab content 3: Content Studio */}
      {activeSubTab === "studio" && (
        <div className="space-y-6">
          {!canAccessStudio ? (
            <div className="bg-amber-50 p-8 rounded-[4px] border border-brand-pending/10 text-center space-y-3">
              <Lock className="w-10 h-10 text-brand-pending mx-auto" />
              <h3 className="text-lg font-serif font-bold text-brand-ink">Media and Comms Admin Restricted</h3>
              <p className="text-xs text-brand-muted max-w-md mx-auto leading-relaxed">
                The Content Studio is a specialized utility reserved for NSERC **Comms Admin** and **HR/Admin** roles to generate regulatory notifications, public notices, and branded templates.
              </p>
              <p className="text-[11px] font-mono text-brand-muted">
                Use the switcher at the bottom of the sidebar to assume a permitted role (e.g. Chinedu Okafor).
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Post generator input panel */}
              <div className="lg:col-span-5 bg-white p-6 rounded-[4px] border border-brand-border space-y-4">
                <div className="border-b border-brand-border pb-2 flex items-center gap-1.5">
                  <Megaphone className="w-5 h-5 text-brand-blue" />
                  <h3 className="text-base font-serif font-bold text-brand-ink">Branded Post Generator</h3>
                </div>

                <form onSubmit={handleGenerateSocialPost} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Post Objective / Topic</label>
                    <input
                      type="text"
                      required
                      value={studioTopic}
                      onChange={(e) => setStudioTopic(e.target.value)}
                      placeholder="e.g. Warning unmetered customers about arbitrary bill capping"
                      className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Layout Template</label>
                      <select
                        value={studioTemplate}
                        onChange={(e) => setStudioTemplate(e.target.value as any)}
                        className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none cursor-pointer"
                      >
                        <option value="Regulation">Regulation (Authority-backed)</option>
                        <option value="Announcement">Announcement (General Info)</option>
                        <option value="Standard">Standard (Modern Info)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Target Keywords</label>
                      <input
                        type="text"
                        value={studioKeywords}
                        onChange={(e) => setStudioKeywords(e.target.value)}
                        placeholder="bill capping, consumer"
                        className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={studioLoading}
                    className="w-full py-2.5 bg-brand-blue hover:bg-brand-blue-dark disabled:opacity-40 text-white rounded-[4px] font-semibold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
                    {studioLoading ? "AI composing branded content..." : "Generate Branded Copy"}
                  </button>
                </form>

                {/* Reference regulatory feed */}
                <div className="pt-4 border-t border-brand-border space-y-3">
                  <h4 className="text-[10px] font-bold text-brand-muted uppercase font-mono tracking-wider">
                    Registry Media Inspiration Feed
                  </h4>
                  <div className="space-y-2.5 max-h-48 overflow-y-auto">
                    {referenceFeed.map((ref) => (
                      <div key={ref.id} className="p-2.5 bg-[#F7F6F2] border border-brand-border rounded text-[11px] leading-relaxed">
                        <strong className="text-brand-blue block font-sans">{ref.source}</strong>
                        <p className="text-brand-muted italic mt-0.5">"{ref.text}"</p>
                        <span className="text-[9px] font-mono text-brand-muted mt-1 block">{ref.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Canvas Preview / Output panel */}
              <div className="lg:col-span-7 bg-[#F7F6F2] p-6 rounded-[4px] border border-brand-border flex flex-col items-center justify-center space-y-6">
                
                {studioResult ? (
                  <div className="w-full max-w-md space-y-4">
                    
                    {/* Visual Card Canvas */}
                    <div className="bg-white p-8 rounded-[4px] border border-brand-border shadow-xs space-y-6 aspect-square flex flex-col justify-between" id="branding-canvas">
                      
                      {/* Logo header */}
                      <div className="flex items-center justify-between border-b border-brand-border pb-4">
                        <NsercLogo size={36} />
                        <span className="text-[9px] font-mono text-brand-muted bg-blue-50 border border-blue-100 px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                          Official Release
                        </span>
                      </div>

                      {/* Content copy body */}
                      <div className="flex-1 flex flex-col justify-center">
                        <p className="font-serif text-lg font-bold text-brand-blue leading-snug text-center mb-4">
                          PUBLIC REGULATORY NOTICE
                        </p>
                        <p className="text-xs text-brand-ink leading-relaxed font-sans text-center">
                          {studioResult}
                        </p>
                      </div>

                      {/* Footer accent */}
                      <div className="border-t border-brand-border pt-4 flex items-center justify-between">
                        <span className="text-[9px] font-mono text-brand-muted uppercase">
                          Niger State Electricity Regulatory Market
                        </span>
                        <div className="w-2.5 h-2.5 rounded-full bg-brand-gold"></div>
                      </div>

                    </div>

                    {/* Copy and share actions */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleCopyText(studioResult, "studio-result-text")}
                        className="flex-1 py-2 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-[4px] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                        {copiedId === "studio-result-text" ? "Branded Copy Copied!" : "Copy Branded Copy Text"}
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className="text-center p-12 max-w-sm">
                    <Palette className="w-12 h-12 text-brand-border mx-auto mb-4" />
                    <h4 className="text-sm font-bold text-brand-ink">No Active Branded Preview</h4>
                    <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                      Enter a regulatory topic in the generator panel on the left, select a template style, and click generate to render NSERC visual templates.
                    </p>
                  </div>
                )}

              </div>

            </div>
          )}
        </div>
      )}

      {/* Tab content 4: Funding Watch */}
      {activeSubTab === "funding" && (
        <div className="space-y-6">
          {!canAccessFunding ? (
            <div className="bg-amber-50 p-8 rounded-[4px] border border-brand-pending/10 text-center space-y-3">
              <Lock className="w-10 h-10 text-brand-pending mx-auto" />
              <h3 className="text-lg font-serif font-bold text-brand-ink">Strategic Executive Access Restricted</h3>
              <p className="text-xs text-brand-muted max-w-md mx-auto leading-relaxed">
                Funding Watch tracks multinational institutional grants, energy transition partnerships, and bilateral state funds. To ensure compliance, this sub-module is strictly restricted to **Leadership/Executive** and **HR/Admin** roles.
              </p>
              <p className="text-[11px] font-mono text-brand-muted">
                Use the switcher at the bottom of the sidebar to assume a permitted role (e.g. Alhaji Ibrahim Bello).
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Funding List */}
              <div className="lg:col-span-2 space-y-6">
                <h3 className="text-base font-serif font-bold text-brand-ink">
                  Commission Grants & Capital Partnerships
                </h3>

                <div className="space-y-4">
                  {isLoadingServerData ? (
                    Array.from({ length: 2 }).map((_, idx) => (
                      <div key={`funding-skeleton-${idx}`} className="bg-white p-5 rounded-[4px] border border-brand-border space-y-3 animate-pulse">
                        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                          <div>
                            <div className="h-3 bg-gray-100 dark:bg-zinc-850 rounded w-16 mb-1"></div>
                            <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-24"></div>
                          </div>
                          <div className="h-5 bg-gray-200 dark:bg-zinc-800 rounded w-20 text-right"></div>
                        </div>
                        <div className="h-5 bg-gray-300 dark:bg-zinc-700 rounded w-4/5 mt-2"></div>
                        <div className="h-4 bg-gray-100 dark:bg-zinc-850 rounded w-full"></div>
                        <div className="flex justify-between pt-2">
                          <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-24"></div>
                          <div className="h-4 bg-gray-200 dark:bg-zinc-800 rounded w-16"></div>
                        </div>
                      </div>
                    ))
                  ) : fundingOpportunities.length === 0 ? (
                    <div className="bg-white p-12 text-center rounded-[4px] border border-brand-border">
                      <PiggyBank className="w-10 h-10 text-brand-muted mx-auto mb-3" />
                      <p className="text-sm font-bold text-brand-ink">No international tenders or grants logged</p>
                      <p className="text-xs text-brand-muted mt-1">Capital investment programs and energy transition partnerships will appear here.</p>
                    </div>
                  ) : (
                    fundingOpportunities.map((f) => (
                      <div key={f.id} className="bg-white p-5 rounded-[4px] border border-brand-border space-y-3 shadow-2xs">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-border/40 pb-2">
                          <div>
                            <span className="text-[10px] font-mono text-brand-muted">Grantor Agency</span>
                            <h4 className="text-sm font-bold text-brand-ink">{f.grantor}</h4>
                          </div>
                          <div className="text-right sm:text-right shrink-0">
                            <span className="text-[10px] font-mono text-brand-muted">Valuation</span>
                            <p className="text-sm font-bold text-brand-blue font-mono">{f.amount}</p>
                          </div>
                        </div>

                        <div>
                          <h5 className="text-base font-serif font-bold text-brand-ink leading-tight">{f.title}</h5>
                          <p className="text-xs text-brand-muted mt-1.5 leading-relaxed">{f.purpose}</p>
                        </div>

                        <div className="flex justify-between items-center pt-2.5 text-[10px] font-mono">
                          <span className="text-brand-error bg-red-50 border border-brand-error/15 px-2 py-0.5 rounded uppercase font-bold">
                            ⏳ Deadline: {f.deadline}
                          </span>
                          <a
                            href={f.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-brand-blue hover:underline font-bold flex items-center gap-0.5"
                          >
                            Access Tender Files <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Add Funding opportunities */}
              <div className="lg:col-span-1">
                {isLeadership || isHR ? (
                  <div className="bg-white p-6 rounded-[4px] border border-brand-border space-y-4">
                    <div className="border-b border-brand-border pb-2">
                      <h3 className="text-sm font-bold text-brand-ink uppercase font-mono tracking-wider flex items-center gap-2">
                        <Plus className="w-4 h-4 text-brand-gold" /> Log Funding Tender
                      </h3>
                    </div>
                    <form onSubmit={handleFundingSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Tender Name / Title</label>
                        <input
                          type="text"
                          required
                          value={newFundTitle}
                          onChange={(e) => setNewFundTitle(e.target.value)}
                          placeholder="e.g. AFD Clean Energy Technical Grant"
                          className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Grantor Agency</label>
                          <input
                            type="text"
                            required
                            value={newFundGrantor}
                            onChange={(e) => setNewFundGrantor(e.target.value)}
                            placeholder="USAID Power Africa"
                            className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Grant Valuation</label>
                          <input
                            type="text"
                            required
                            value={newFundAmount}
                            onChange={(e) => setNewFundAmount(e.target.value)}
                            placeholder="USD $1,200,000"
                            className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Tender Closing Date</label>
                        <input
                          type="date"
                          required
                          value={newFundDeadline}
                          onChange={(e) => setNewFundDeadline(e.target.value)}
                          className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Scope of Works / Purpose</label>
                        <textarea
                          rows={4}
                          value={newFundPurpose}
                          onChange={(e) => setNewFundPurpose(e.target.value)}
                          placeholder="Briefly describe the target outcomes (e.g. smart grid feasibility auditing)..."
                          className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none resize-none leading-relaxed"
                        ></textarea>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-[4px] font-semibold text-xs transition-colors"
                      >
                        Publish Strategic Tender
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="bg-[#F7F6F2] p-5 rounded-[4px] border border-brand-border">
                    <p className="text-xs font-bold text-brand-ink font-mono uppercase">Strategic Admin Locked</p>
                    <p className="text-xs text-brand-muted mt-1">
                      Only users with the **Leadership/Executive** role can log Strategic Capital Tenders.
                    </p>
                  </div>
                )}
              </div>

            </div>
          )}
        </div>
      )}

    </div>
  );
};
