/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useAppState } from "../context/StateContext";
import { 
  FileText, 
  CalendarClock, 
  UserSquare2, 
  HelpCircle, 
  ArrowRight,
  TrendingUp,
  Inbox,
  AlertCircle
} from "lucide-react";

interface DashboardProps {
  setActiveTab: (tab: string) => void;
  setStaffSubTab?: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setActiveTab, setStaffSubTab }) => {
  const { currentUser, staffList, leaveRequests, correspondence, news } = useAppState();

  const myPendingLeaves = leaveRequests.filter(
    (l) => l.staffId === currentUser?.staffId && (l.supervisorStatus === "Pending" || l.hrStatus === "Pending")
  );

  const totalPendingVerifications = staffList.filter((s) => !s.verified).length;
  const totalPendingLeavesInState = leaveRequests.filter(
    (l) => l.supervisorStatus === "Pending" || l.hrStatus === "Pending"
  ).length;

  const navigateToStaffHubSub = (subTab: string) => {
    setActiveTab("staff-hub");
    if (setStaffSubTab) {
      setStaffSubTab(subTab);
    }
  };

  // Roles checks
  const isAdminOrExec = currentUser?.role === "HR/Admin" || currentUser?.role === "Leadership/Executive";

  return (
    <div className="space-y-8 animate-fade-in" id="staff-dashboard">
      {/* Greeting Banner */}
      <div className="bg-brand-surface p-8 rounded-[4px] border border-brand-border flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-brand-gold font-mono tracking-widest uppercase">
            Niger State Electricity Regulatory Commission (NSERC)
          </span>
          <h1 className="text-3xl font-serif text-brand-blue font-bold tracking-tight mt-1">
            Welcome to the Digital Hub, {currentUser?.name}
          </h1>
          <p className="text-sm text-brand-muted mt-2 max-w-xl">
            You are securely authenticated as <strong className="text-brand-ink">{currentUser?.role}</strong> in the{" "}
            <strong className="text-brand-ink">{currentUser?.department}</strong> department,{" "}
            <strong>{currentUser?.unit}</strong> unit. Access your workspace tools below.
          </p>
        </div>
        <div className="flex gap-2">
          <div className="bg-[#F7F6F2] border border-brand-border px-4 py-3 rounded-[4px] text-center shrink-0">
            <p className="text-[10px] font-bold font-mono text-brand-muted uppercase">Staff ID</p>
            <p className="text-sm font-bold font-mono text-brand-blue mt-0.5">{currentUser?.staffId}</p>
          </div>
          <div className="bg-[#F7F6F2] border border-brand-border px-4 py-3 rounded-[4px] text-center shrink-0">
            <p className="text-[10px] font-bold font-mono text-brand-muted uppercase">Office Status</p>
            <p className="text-sm font-bold text-brand-success mt-0.5 flex items-center justify-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-success animate-pulse"></span>
              Active
            </p>
          </div>
        </div>
      </div>

      {/* Admin Quick Highlights Bar */}
      {isAdminOrExec && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-[4px] border border-brand-border shadow-2xs flex items-center gap-4">
            <div className="w-12 h-12 bg-red-50 rounded-[4px] flex items-center justify-center border border-brand-error/10">
              <UserSquare2 className="w-6 h-6 text-brand-error" />
            </div>
            <div>
              <p className="text-[11px] font-bold font-mono text-brand-muted uppercase tracking-wider">
                Pending Staff Verifications
              </p>
              <h2 className="text-2xl font-serif font-bold text-brand-ink mt-0.5">
                {totalPendingVerifications}
              </h2>
              <button 
                onClick={() => setActiveTab("staff-db")}
                className="text-[11px] text-brand-blue hover:text-brand-blue-dark font-medium flex items-center gap-1 mt-1 underline"
              >
                Go to Database <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="bg-white p-5 rounded-[4px] border border-brand-border shadow-2xs flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 rounded-[4px] flex items-center justify-center border border-brand-pending/10">
              <CalendarClock className="w-6 h-6 text-brand-pending" />
            </div>
            <div>
              <p className="text-[11px] font-bold font-mono text-brand-muted uppercase tracking-wider">
                Pending Leave Reviews
              </p>
              <h2 className="text-2xl font-serif font-bold text-brand-ink mt-0.5">
                {totalPendingLeavesInState}
              </h2>
              <button 
                onClick={() => navigateToStaffHubSub("leave")}
                className="text-[11px] text-brand-blue hover:text-brand-blue-dark font-medium flex items-center gap-1 mt-1 underline"
              >
                Open Leave Panel <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="bg-white p-5 rounded-[4px] border border-brand-border shadow-2xs flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 rounded-[4px] flex items-center justify-center border border-brand-blue/10">
              <Inbox className="w-6 h-6 text-brand-blue" />
            </div>
            <div>
              <p className="text-[11px] font-bold font-mono text-brand-muted uppercase tracking-wider">
                Total Logs
              </p>
              <h2 className="text-2xl font-serif font-bold text-brand-ink mt-0.5">
                {correspondence.length} Documents
              </h2>
              <button 
                onClick={() => navigateToStaffHubSub("correspondence")}
                className="text-[11px] text-brand-blue hover:text-brand-blue-dark font-medium flex items-center gap-1 mt-1 underline"
              >
                Inspect Logs <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Primary Hub Navigation Cards */}
      <div>
        <h2 className="text-xl font-serif font-bold text-brand-ink tracking-tight mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-brand-gold" />
          Primary Workspace Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Leave Management */}
          <div className="bg-white p-6 rounded-[4px] border border-brand-border flex flex-col justify-between hover:border-brand-blue transition-all group">
            <div>
              <div className="w-10 h-10 bg-[#F7F6F2] rounded-[4px] flex items-center justify-center mb-4 group-hover:bg-brand-blue/10 transition-colors">
                <CalendarClock className="w-5 h-5 text-brand-blue" />
              </div>
              <h3 className="text-lg font-serif font-bold text-brand-ink">
                Leave Management
              </h3>
              <p className="text-xs text-brand-muted mt-2 leading-relaxed">
                Apply for Annual, Sick, Casual, Maternity, or Study leaves. Track approval stages synchronously, supervisor signatures, and HR verifications.
              </p>
              {myPendingLeaves.length > 0 && (
                <div className="mt-3 flex items-center gap-1.5 text-[11px] text-brand-pending font-mono bg-amber-50 border border-brand-pending/10 p-1.5 rounded">
                  <AlertCircle className="w-3.5 h-3.5" />
                  You have {myPendingLeaves.length} pending leave request(s)
                </div>
              )}
            </div>
            <button
              onClick={() => navigateToStaffHubSub("leave")}
              className="mt-6 text-xs font-semibold text-brand-blue flex items-center gap-1.5 group-hover:translate-x-1 transition-transform"
            >
              Open Leave Management <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Correspondence Database */}
          <div className="bg-white p-6 rounded-[4px] border border-brand-border flex flex-col justify-between hover:border-brand-blue transition-all group">
            <div>
              <div className="w-10 h-10 bg-[#F7F6F2] rounded-[4px] flex items-center justify-center mb-4 group-hover:bg-brand-blue/10 transition-colors">
                <FileText className="w-5 h-5 text-brand-blue" />
              </div>
              <h3 className="text-lg font-serif font-bold text-brand-ink">
                Correspondence Database
              </h3>
              <p className="text-xs text-brand-muted mt-2 leading-relaxed">
                Log incoming or outgoing official letters, licensing applications, community petitions, or grid notices. Search and filter by receiving unit.
              </p>
            </div>
            <button
              onClick={() => navigateToStaffHubSub("correspondence")}
              className="mt-6 text-xs font-semibold text-brand-blue flex items-center gap-1.5 group-hover:translate-x-1 transition-transform"
            >
              Access Registry Logs <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Personal Assistant */}
          <div className="bg-white p-6 rounded-[4px] border border-brand-border flex flex-col justify-between hover:border-brand-blue transition-all group">
            <div>
              <div className="w-10 h-10 bg-[#F7F6F2] rounded-[4px] flex items-center justify-center mb-4 group-hover:bg-brand-blue/10 transition-colors">
                <UserSquare2 className="w-5 h-5 text-brand-blue" />
              </div>
              <h3 className="text-lg font-serif font-bold text-brand-ink">
                Personal AI Assistant
              </h3>
              <p className="text-xs text-brand-muted mt-2 leading-relaxed">
                Consult our secure regulatory chatbot pre-tuned to your role as a <strong>{currentUser?.role}</strong> in the <strong>{currentUser?.department}</strong> department.
              </p>
            </div>
            <button
              onClick={() => navigateToStaffHubSub("ai-assistant")}
              className="mt-6 text-xs font-semibold text-brand-blue flex items-center gap-1.5 group-hover:translate-x-1 transition-transform"
            >
              Consult Assistant <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* State News & Media Highlight Reel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* News Feed */}
        <div className="bg-white p-6 rounded-[4px] border border-brand-border">
          <h2 className="text-lg font-serif font-bold text-brand-ink border-b border-brand-border pb-3 mb-4">
            Recent Sector Highlights
          </h2>
          {news.length === 0 ? (
            <p className="text-xs text-brand-muted">Fetching today's energy briefs...</p>
          ) : (
            <div className="space-y-4">
              {news.slice(0, 2).map((n) => (
                <div key={n.id} className="border-l-2 border-brand-gold pl-4 py-1">
                  <span className="text-[9px] font-bold font-mono uppercase bg-blue-50 text-brand-blue px-1.5 py-0.5 rounded border border-blue-100">
                    {n.category}
                  </span>
                  <span className="text-[10px] font-mono text-brand-muted ml-2">{n.date}</span>
                  <h4 className="text-sm font-serif font-bold text-brand-ink mt-1">{n.title}</h4>
                  <p className="text-xs text-brand-muted mt-1.5 line-clamp-2 leading-normal">{n.summary}</p>
                </div>
              ))}
              <button
                onClick={() => setActiveTab("info-growth")}
                className="text-xs text-brand-blue hover:underline font-semibold flex items-center gap-1 mt-2"
              >
                Open News Digest Suite <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* NSERC Fast Reference Guide */}
        <div className="bg-white p-6 rounded-[4px] border border-brand-border flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-serif font-bold text-brand-ink border-b border-brand-border pb-3 mb-4">
              Key Legal Codes & Mandates
            </h2>
            <ul className="space-y-3.5 text-xs text-brand-muted">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-brand-ink">Niger State Power Sector Law 2024:</strong> Established NSERC as the sole state-level licensing authority.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-brand-ink">Electricity Act 2023 (Federal):</strong> Unbundled transmission and distribution, giving full concurrent power to Niger State.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-1.5 shrink-0"></span>
                <div>
                  <strong className="text-brand-ink">NSERC Billing Regulations:</strong> Imposed monthly caps on estimated bills to shield non-metered customers.
                </div>
              </li>
            </ul>
          </div>
          <button
            onClick={() => setActiveTab("public-assistant")}
            className="text-xs text-brand-blue hover:underline font-semibold flex items-center gap-1.5 mt-4"
          >
            Access Public Regulatory Assistant <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
