/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useAppState } from "../context/StateContext";
import { LeaveType, ApprovalStatus } from "../types";
import { 
  Calendar, 
  FileText, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  HelpCircle,
  FileCheck,
  UserCheck2,
  CalendarDays
} from "lucide-react";

export const LeaveManagement: React.FC = () => {
  const { 
    currentUser, 
    leaveRequests, 
    submitLeaveRequest, 
    approveLeaveSupervisor, 
    approveLeaveHR 
  } = useAppState();

  const [leaveType, setLeaveType] = useState<LeaveType>("Annual");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [supervisorComment, setSupervisorComment] = useState("");
  const [hrComment, setHrComment] = useState("");
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [reviewType, setReviewType] = useState<"supervisor" | "hr" | null>(null);

  // Leave limits & balances calculations
  const defaultAllowances: Record<LeaveType, number> = {
    "Annual": 30,
    "Sick": 15,
    "Casual": 7,
    "Maternity": 90,
    "Study": 45
  };

  const consumedDays = leaveRequests
    .filter((l) => l.staffId === currentUser?.staffId && l.hrStatus === "Approved")
    .reduce((acc, curr) => {
      acc[curr.leaveType] = (acc[curr.leaveType] || 0) + curr.durationDays;
      return acc;
    }, {} as Record<LeaveType, number>);

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate || !reason) return;

    // Automated days calculation
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const durationDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    submitLeaveRequest({
      leaveType,
      startDate,
      endDate,
      durationDays,
      reason
    });

    // Reset Form
    setStartDate("");
    setEndDate("");
    setReason("");
  };

  const handleReviewAction = (id: string, action: ApprovalStatus, type: "supervisor" | "hr") => {
    if (type === "supervisor") {
      approveLeaveSupervisor(id, action, supervisorComment);
      setSupervisorComment("");
    } else {
      approveLeaveHR(id, action, hrComment);
      setHrComment("");
    }
    setReviewingId(null);
    setReviewType(null);
  };

  // Roles checks
  const isHRAdmin = currentUser?.role === "HR/Admin";
  const isLeadership = currentUser?.role === "Leadership/Executive";
  // For demo testing, supervisors can be Leadership/Executive or HR/Admin, or any other manager
  const isSupervisor = isLeadership || isHRAdmin;

  // Segmenting administrative reviews
  const pendingSupervisorReviews = leaveRequests.filter(
    (l) => l.supervisorStatus === "Pending" && l.staffId !== currentUser?.staffId
  );

  const pendingHRReviews = leaveRequests.filter(
    (l) => l.supervisorStatus === "Approved" && l.hrStatus === "Pending" && l.staffId !== currentUser?.staffId
  );

  const myLeaves = leaveRequests.filter((l) => l.staffId === currentUser?.staffId);

  const getStatusBadge = (status: ApprovalStatus) => {
    switch (status) {
      case "Approved":
        return "bg-emerald-50 text-brand-success border-emerald-200";
      case "Rejected":
        return "bg-red-50 text-brand-error border-brand-error/20";
      default:
        return "bg-amber-50 text-brand-pending border-brand-pending/25";
    }
  };

  return (
    <div className="space-y-8 animate-fade-in" id="leave-management-panel">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-serif text-brand-blue font-bold tracking-tight">
          Leave Management System
        </h2>
        <p className="text-xs text-brand-muted mt-1">
          Secure, audit-compliant leave allocation, supervisor approvals, and HR clearance engine.
        </p>
      </div>

      {/* Leave Allowance Balance Tracker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(defaultAllowances).map(([type, limit]) => {
          const used = consumedDays[type as LeaveType] || 0;
          const remaining = limit - used;
          const percent = Math.min(100, (used / limit) * 100);

          return (
            <div key={type} className="bg-white p-4 rounded-[4px] border border-brand-border flex flex-col justify-between shadow-2xs">
              <div>
                <span className="text-[10px] font-bold font-mono text-brand-muted uppercase tracking-wide">
                  {type} Leave
                </span>
                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-2xl font-serif font-bold text-brand-ink">{remaining}</span>
                  <span className="text-[10px] text-brand-muted">/ {limit} Days Left</span>
                </div>
              </div>
              <div className="mt-4">
                <div className="w-full bg-[#F7F6F2] h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-brand-blue h-full" 
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
                <span className="text-[9px] text-brand-muted font-mono mt-1 block text-right">
                  {used} consumed
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Submit Leave Form */}
        <div className="lg:col-span-1 bg-white p-6 rounded-[4px] border border-brand-border space-y-4">
          <div className="border-b border-brand-border pb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-brand-blue" />
            <h3 className="text-base font-serif font-bold text-brand-ink">Apply for Leave</h3>
          </div>

          <form onSubmit={handleApplyLeave} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Leave Category</label>
              <select
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value as LeaveType)}
                className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue cursor-pointer font-sans"
              >
                <option value="Annual">Annual (Recreational rest)</option>
                <option value="Sick">Sick (Medical emergency)</option>
                <option value="Casual">Casual (Personal matters)</option>
                <option value="Maternity">Maternity (90-day confinement)</option>
                <option value="Study">Study (Accredited courses)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Start Date</label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">End Date</label>
                <input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Detailed Reason / Comments</label>
              <textarea
                required
                rows={4}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Briefly explain the purpose of this leave request and submit supporting documents to HR Registry..."
                className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue resize-none leading-relaxed"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-sans text-xs font-semibold py-2.5 rounded-[4px] transition-colors flex items-center justify-center gap-2"
            >
              <CalendarDays className="w-4 h-4 text-brand-gold" />
              Submit to Supervisor
            </button>
          </form>
        </div>

        {/* Right column: Action queues (Supervisor & HR) & Personal History */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Supervisor Approval Block (Step 1) */}
          {isSupervisor && pendingSupervisorReviews.length > 0 && (
            <div className="bg-white rounded-[4px] border border-brand-pending/20 overflow-hidden shadow-2xs">
              <div className="bg-brand-pending/5 border-b border-brand-pending/15 px-5 py-3 flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-brand-pending shrink-0" />
                <h3 className="text-xs font-bold text-brand-pending uppercase font-mono">
                  Pending Supervisor Signature Queue ({pendingSupervisorReviews.length})
                </h3>
              </div>
              <div className="divide-y divide-brand-border">
                {pendingSupervisorReviews.map((l) => (
                  <div key={l.id} className="p-5 space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-brand-ink">{l.name}</h4>
                        <p className="text-[10px] text-brand-muted font-mono">{l.department} · {l.leaveType} Leave</p>
                      </div>
                      <span className="text-xs font-bold font-mono text-brand-blue bg-blue-50 border border-blue-100 px-2 py-0.5 rounded shrink-0">
                        {l.durationDays} Days
                      </span>
                    </div>
                    <p className="text-xs text-brand-muted italic bg-[#F7F6F2] p-2.5 rounded border border-brand-border/40">
                      "{l.reason}"
                    </p>
                    <div className="text-[11px] text-brand-muted font-mono">
                      Period: {l.startDate} to {l.endDate}
                    </div>

                    {reviewingId === l.id && reviewType === "supervisor" ? (
                      <div className="space-y-2 pt-2 border-t border-brand-border">
                        <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono">Supervisor Handover Comments</label>
                        <input
                          type="text"
                          placeholder="e.g. Approved. Handover note confirmed and tasks redistributed."
                          value={supervisorComment}
                          onChange={(e) => setSupervisorComment(e.target.value)}
                          className="w-full bg-[#F7F6F2] border border-brand-border rounded p-2 text-xs text-brand-ink outline-none"
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => { setReviewingId(null); setReviewType(null); }}
                            className="px-2.5 py-1 text-xs border border-brand-border rounded"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleReviewAction(l.id, "Rejected", "supervisor")}
                            className="px-2.5 py-1 text-xs text-brand-error bg-red-50 border border-brand-error/20 rounded font-semibold"
                          >
                            Disapprove
                          </button>
                          <button
                            onClick={() => handleReviewAction(l.id, "Approved", "supervisor")}
                            className="px-2.5 py-1 text-xs text-white bg-brand-success hover:bg-brand-success/90 rounded font-semibold"
                          >
                            Sign Approval
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setReviewingId(l.id); setReviewType("supervisor"); }}
                        className="py-1 px-3 bg-brand-blue hover:bg-brand-blue-dark text-white text-[11px] font-semibold rounded-[3px] transition-colors"
                      >
                        Sign Signature Card
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* HR Final Clearance Block (Step 2) */}
          {isHRAdmin && pendingHRReviews.length > 0 && (
            <div className="bg-white rounded-[4px] border border-brand-success/20 overflow-hidden shadow-2xs">
              <div className="bg-[#2F6F5E]/5 border-b border-[#2F6F5E]/15 px-5 py-3 flex items-center gap-2">
                <UserCheck2 className="w-5 h-5 text-brand-success shrink-0" />
                <h3 className="text-xs font-bold text-brand-success uppercase font-mono">
                  Pending HR Audit & Registry Clearance ({pendingHRReviews.length})
                </h3>
              </div>
              <div className="divide-y divide-brand-border">
                {pendingHRReviews.map((l) => (
                  <div key={l.id} className="p-5 space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-brand-ink">{l.name}</h4>
                        <p className="text-[10px] text-brand-muted font-mono">{l.department} · {l.leaveType} Leave</p>
                      </div>
                      <span className="text-xs font-bold font-mono text-brand-blue bg-blue-50 border border-blue-100 px-2 py-0.5 rounded shrink-0">
                        {l.durationDays} Days
                      </span>
                    </div>
                    <div className="bg-emerald-50/50 p-2.5 rounded border border-emerald-100 space-y-1">
                      <p className="text-[10px] text-brand-success font-bold font-mono uppercase">✓ Supervisor Verified</p>
                      <p className="text-xs text-brand-muted italic">"{l.supervisorComment || 'No comment'}"</p>
                      <p className="text-[10px] text-brand-muted font-mono">Signed by: {l.supervisorName}</p>
                    </div>

                    {reviewingId === l.id && reviewType === "hr" ? (
                      <div className="space-y-2 pt-2 border-t border-brand-border">
                        <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono">HR Registry Clearance Comments</label>
                        <input
                          type="text"
                          placeholder="e.g. Cleared. Annual allowance debited."
                          value={hrComment}
                          onChange={(e) => setHrComment(e.target.value)}
                          className="w-full bg-[#F7F6F2] border border-brand-border rounded p-2 text-xs text-brand-ink outline-none"
                        />
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => { setReviewingId(null); setReviewType(null); }}
                            className="px-2.5 py-1 text-xs border border-brand-border rounded"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleReviewAction(l.id, "Rejected", "hr")}
                            className="px-2.5 py-1 text-xs text-brand-error bg-red-50 border border-brand-error/20 rounded font-semibold"
                          >
                            Disapprove Request
                          </button>
                          <button
                            onClick={() => handleReviewAction(l.id, "Approved", "hr")}
                            className="px-2.5 py-1 text-xs text-white bg-brand-success hover:bg-brand-success/90 rounded font-semibold"
                          >
                            Clear & Accredit
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setReviewingId(l.id); setReviewType("hr"); }}
                        className="py-1 px-3 bg-brand-blue hover:bg-brand-blue-dark text-white text-[11px] font-semibold rounded-[3px] transition-colors"
                      >
                        Audit & Clear
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Personal Leave History */}
          <div className="bg-white rounded-[4px] border border-brand-border p-6 space-y-4">
            <h3 className="text-base font-serif font-bold text-brand-ink border-b border-brand-border pb-2">
              My Leave Logs & History
            </h3>

            {myLeaves.length === 0 ? (
              <div className="p-8 text-center bg-[#F7F6F2] rounded border border-brand-border/40">
                <Clock className="w-8 h-8 text-brand-border mx-auto mb-2" />
                <p className="text-xs font-semibold text-brand-ink">No leave records registered</p>
                <p className="text-[11px] text-brand-muted mt-0.5">Your submitted leave applications will populate this ledger.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {myLeaves.map((l) => (
                  <div key={l.id} className="p-4 rounded border border-brand-border flex flex-col sm:flex-row justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-brand-ink">{l.leaveType} Leave</span>
                        <span className="text-[10px] font-mono font-bold text-brand-blue bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded">
                          {l.durationDays} Days
                        </span>
                      </div>
                      <p className="text-xs text-brand-muted leading-relaxed max-w-md">"{l.reason}"</p>
                      <p className="text-[10px] font-mono text-brand-muted">
                        Period: <span className="text-brand-ink">{l.startDate}</span> to <span className="text-brand-ink">{l.endDate}</span>
                      </p>

                      {/* Comments history logs */}
                      <div className="space-y-1.5 pt-1.5 border-t border-brand-border/40 text-[10px]">
                        {l.supervisorStatus !== "Pending" && (
                          <p className="text-brand-muted">
                            <strong className="text-brand-ink">Supervisor:</strong> {l.supervisorStatus} · {l.supervisorComment || 'No comment'}
                          </p>
                        )}
                        {l.hrStatus !== "Pending" && (
                          <p className="text-brand-muted">
                            <strong className="text-brand-ink">HR Registry:</strong> {l.hrStatus} · {l.hrComment || 'No comment'}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Step-by-Step Approval Status Cards */}
                    <div className="flex flex-row sm:flex-col justify-end gap-3 shrink-0 self-start">
                      {/* Step 1 badge */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-bold text-brand-muted uppercase font-mono">1. Supervisor:</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(l.supervisorStatus)}`}>
                          {l.supervisorStatus}
                        </span>
                      </div>
                      {/* Step 2 badge */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-bold text-brand-muted uppercase font-mono">2. HR Registry:</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(l.hrStatus)}`}>
                          {l.hrStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
