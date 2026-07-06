/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useAppState } from "../context/StateContext";
import { Correspondence } from "../types";
import { 
  FileText, 
  Search, 
  Filter, 
  Plus, 
  ExternalLink, 
  Briefcase, 
  Clock, 
  Tag,
  Paperclip,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from "lucide-react";

export const CorrespondenceDatabase: React.FC = () => {
  const { 
    currentUser, 
    correspondence, 
    addCorrespondence, 
    departments, 
    departmentUnits 
  } = useAppState();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [sender, setSender] = useState("");
  const [dept, setDept] = useState(departments[0] || "");
  const [unit, setUnit] = useState(departmentUnits[departments[0]]?.[0] || "");
  const [fileName, setFileName] = useState("");
  const [summary, setSummary] = useState("");

  const handleLogCorrespondence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !sender) return;

    // Simulated AI document ingestion summaries for high fidelity
    let aiSummary = summary;
    if (!aiSummary) {
      if (title.toLowerCase().includes("license") || title.toLowerCase().includes("proposal")) {
        aiSummary = "AI Ingest Node: Technically vetted licensing request. Outlines distributed generation parameters, voltage level compliance, and local substational grid impact assessments.";
      } else if (title.toLowerCase().includes("billing") || title.toLowerCase().includes("complain") || title.toLowerCase().includes("petition")) {
        aiSummary = "AI Ingest Node: Consumer advocacy escalation regarding billing inconsistencies, grid quality degradation, or meter shortages. Categorized for local CDRP mediation.";
      } else {
        aiSummary = "AI Ingest Node: Standard official correspondence logged in Registry. Routed to relevant administrative desk officers for standard executive dispatch.";
      }
    }

    addCorrespondence({
      title,
      sender,
      department: dept,
      unit,
      attachmentName: fileName || "scanned_official_registry_doc.pdf",
      summary: aiSummary
    });

    // Reset
    setTitle("");
    setSender("");
    setFileName("");
    setSummary("");
    setShowAddForm(false);
  };

  const filteredCorrespondence = correspondence.filter((c) => {
    const matchesSearch = 
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.summary && c.summary.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDept = selectedDept === "All" || c.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-8 animate-fade-in" id="correspondence-module">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-border pb-6">
        <div>
          <h2 className="text-2xl font-serif text-brand-blue font-bold tracking-tight">
            Correspondence & Registry Database
          </h2>
          <p className="text-xs text-brand-muted mt-1">
            Official incoming/outgoing letter logs, licensing petitions, and community grievances ledger.
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="py-2 px-4 bg-brand-blue hover:bg-brand-blue-dark text-white font-sans text-xs font-semibold rounded-[4px] flex items-center gap-2 shadow-xs transition-all self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          {showAddForm ? "Hide Log Panel" : "Log Official Document"}
        </button>
      </div>

      {/* Log Document Form */}
      {showAddForm && (
        <form onSubmit={handleLogCorrespondence} className="bg-white p-6 rounded-[4px] border border-brand-border space-y-4 animate-scale-in">
          <div className="flex items-center gap-2 border-b border-brand-border pb-2">
            <FileText className="w-5 h-5 text-brand-gold" />
            <h3 className="text-base font-serif font-bold text-brand-ink">Log New Registry Entry</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Document Subject / Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Petition Against Arbitrary Meter Charges in Minna-North"
                className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Sender Organization / Individual</label>
              <input
                type="text"
                required
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="Alhaji Bello & Partners Energy Legal Advisers"
                className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Target Department</label>
              <select
                value={dept}
                onChange={(e) => {
                  setDept(e.target.value);
                  setUnit(departmentUnits[e.target.value]?.[0] || "General");
                }}
                className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue cursor-pointer"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Target Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue cursor-pointer"
              >
                {(departmentUnits[dept] || ["General"]).map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Registry Scanned File Name</label>
              <div className="relative">
                <Paperclip className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="nserc_petition_minna_north_04.pdf"
                  className="w-full pl-9 bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Document Executive Summary / Description (Optional)</label>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Leave blank to let NSERC Hub AI auto-generate a technical ingest summary..."
              className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue resize-none leading-relaxed"
            ></textarea>
          </div>

          <div className="pt-2 border-t border-brand-border flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-brand-border hover:bg-brand-bg text-xs font-semibold rounded-[4px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-semibold rounded-[4px]"
            >
              Register & Route Document
            </button>
          </div>
        </form>
      )}

      {/* Directory and list */}
      <div className="bg-white rounded-[4px] border border-brand-border overflow-hidden">
        
        {/* Search controls */}
        <div className="p-6 border-b border-brand-border bg-[#F7F6F2]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-base font-serif font-bold text-brand-ink">
            Official Registry Dispatch Log
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search subjects, senders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white border border-brand-border rounded-[4px] text-xs text-brand-ink w-full sm:w-64 outline-none focus:border-brand-blue"
              />
            </div>
            <div className="relative">
              <Filter className="w-3.5 h-3.5 text-brand-muted absolute left-3 top-3" />
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="pl-8 pr-4 py-2 bg-white border border-brand-border rounded-[4px] text-xs text-brand-ink outline-none cursor-pointer"
              >
                <option value="All">All Departments</option>
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Dispatch Table */}
        {filteredCorrespondence.length === 0 ? (
          <div className="p-12 text-center">
            <Search className="w-10 h-10 text-brand-border mx-auto mb-3" />
            <p className="text-sm font-bold text-brand-ink">No correspondence logged</p>
            <p className="text-xs text-brand-muted mt-1">Try relaxing search parameters or register a new incoming file.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            {/* Desktop Table View */}
            <div className="hidden md:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F6F2] border-b border-brand-border text-[10px] font-bold text-brand-muted uppercase font-mono tracking-wider">
                    <th className="py-3.5 px-6">Dispatch Subject / Title</th>
                    <th className="py-3.5 px-6">Sender Details</th>
                    <th className="py-3.5 px-6">Assigned Unit</th>
                    <th className="py-3.5 px-6">File Attachment</th>
                    <th className="py-3.5 px-6">Registry Desk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border text-xs">
                  {filteredCorrespondence.map((c, index) => (
                    <tr 
                      key={c.id} 
                      className={`transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-[#F7F6F2]/30"
                      }`}
                    >
                      <td className="py-4 px-6 max-w-md">
                        <div>
                          <p className="font-bold text-brand-ink leading-snug">{c.title}</p>
                          <span className="text-[10px] font-mono text-brand-muted mt-1 block">
                            Log ID: {c.id} · Logged: {c.date}
                          </span>
                          {c.summary && (
                            <div className="mt-2 bg-blue-50/40 text-[11px] text-brand-blue-dark border border-blue-100/50 p-2.5 rounded-[3px] leading-relaxed">
                              <span className="font-bold font-mono text-[9px] uppercase tracking-wider block text-brand-blue mb-1">
                                ✓ Auto AI Summary:
                              </span>
                              {c.summary}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-brand-ink">
                        <div className="flex items-center gap-1.5 font-medium">
                          <Briefcase className="w-3.5 h-3.5 text-brand-muted shrink-0" />
                          {c.sender}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <p className="font-medium text-brand-ink leading-tight">{c.department}</p>
                        <span className="text-[10px] text-brand-muted font-mono bg-blue-50/50 border border-blue-100/20 px-1 py-0.5 rounded">
                          {c.unit}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono text-brand-muted">
                        <span className="flex items-center gap-1.5 text-[11px] hover:text-brand-blue cursor-pointer">
                          <Paperclip className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                          {c.attachmentName}
                          <ExternalLink className="w-3 h-3 shrink-0 opacity-40" />
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-col">
                          <span className="text-brand-ink font-medium">{c.loggedBy}</span>
                          <span className="text-[10px] text-brand-muted font-mono uppercase tracking-wider mt-0.5">
                            ✓ Secure Registry Entry
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card-Stack View */}
            <div className="block md:hidden divide-y divide-brand-border">
              {filteredCorrespondence.map((c) => (
                <div key={c.id} className="p-4 space-y-3.5 hover:bg-brand-bg/20 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-brand-muted">Log ID: {c.id}</span>
                      <span className="text-[10px] font-mono text-brand-muted">{c.date}</span>
                    </div>
                    <p className="font-bold text-brand-ink leading-snug">{c.title}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-[11px] pt-1">
                    <div className="col-span-2">
                      <span className="text-[9px] font-bold text-brand-muted uppercase font-mono block">Sender Details</span>
                      <p className="font-medium text-brand-ink flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-brand-muted shrink-0" />
                        {c.sender}
                      </p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-brand-muted uppercase font-mono block">Assigned Unit</span>
                      <p className="font-medium text-brand-ink leading-tight">{c.department}</p>
                      <span className="text-[10px] text-brand-muted font-mono bg-blue-50/50 border border-blue-100/20 px-1 py-0.5 rounded mt-1 inline-block">
                        {c.unit}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-brand-muted uppercase font-mono block">File Attachment</span>
                      <span className="flex items-center gap-1.5 text-[10px] text-brand-ink font-mono hover:text-brand-blue cursor-pointer truncate mt-1">
                        <Paperclip className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                        {c.attachmentName}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[9px] font-bold text-brand-muted uppercase font-mono block">Registry Desk</span>
                      <div className="flex justify-between items-center mt-0.5">
                        <span className="text-brand-ink font-medium">{c.loggedBy}</span>
                        <span className="text-[9px] font-mono text-brand-success font-bold uppercase">
                          ✓ Secure Entry
                        </span>
                      </div>
                    </div>
                  </div>

                  {c.summary && (
                    <div className="bg-blue-50/40 text-[11px] text-brand-blue-dark border border-blue-100/50 p-2.5 rounded-[3px] leading-relaxed">
                      <span className="font-bold font-mono text-[9px] uppercase tracking-wider block text-brand-blue mb-1">
                        ✓ Auto AI Summary:
                      </span>
                      {c.summary}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
