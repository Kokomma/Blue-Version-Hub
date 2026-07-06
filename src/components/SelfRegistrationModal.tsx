/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useAppState } from "../context/StateContext";
import { UserRole } from "../types";
import { UserPlus, CheckCircle, HelpCircle, Layers, HelpCircle as InfoIcon } from "lucide-react";

interface SelfRegProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SelfRegistrationModal: React.FC<SelfRegProps> = ({ isOpen, onClose }) => {
  const { departments, departmentUnits, addStaffMember } = useAppState();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [staffId, setStaffId] = useState("");
  const [dept, setDept] = useState(departments[0] || "");
  const [unit, setUnit] = useState(departmentUnits[departments[0]]?.[0] || "");
  const [role, setRole] = useState<UserRole>("Staff");
  const [reporting, setReporting] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !staffId) return;

    addStaffMember({
      name,
      email,
      staffId,
      department: dept,
      unit,
      role,
      reportingLine: reporting || "Alhaji Ibrahim Bello",
      dateJoined: new Date().toISOString().split('T')[0]
    });

    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setStaffId("");
    setReporting("");
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-[4px] border border-brand-border w-full max-w-lg overflow-hidden animate-scale-in">
        
        {/* Header */}
        <div className="bg-brand-blue p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-brand-gold" />
            <h3 className="text-base font-serif font-bold">NSERC Officer Self-Registration</h3>
          </div>
          {!submitted && (
            <button onClick={onClose} className="text-white/80 hover:text-white text-sm font-bold">
              ✕
            </button>
          )}
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle className="w-7 h-7 text-brand-success" />
            </div>
            <h4 className="text-lg font-serif font-bold text-brand-ink">
              Registration Ledger Updated
            </h4>
            <div className="text-xs text-brand-muted space-y-3 max-w-sm mx-auto leading-relaxed">
              <p>
                Your registration for <strong className="text-brand-ink">{name}</strong> has been logged in the secure commission database.
              </p>
              <div className="bg-amber-50 border border-brand-pending/10 p-3.5 rounded text-left text-[11px] text-brand-ink space-y-1">
                <span className="font-bold block uppercase font-mono text-brand-pending text-[10px]">💡 HOW TO TEST THIS:</span>
                <p>
                  1. Close this registration window.<br />
                  2. Select an **HR/Admin** persona (like *Amina Umar*) or **Leadership** persona in the sidebar's SSO Switcher.<br />
                  3. Open the **Staff & Role Database** tab.<br />
                  4. Your registration will appear in the **Pending HR Verification Queue** where you can verify or reject it instantly!
                </p>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="mt-6 px-6 py-2 bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-semibold rounded-[4px] transition-colors"
            >
              Return to Hub Portal
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            <div className="bg-[#F7F6F2] p-3.5 rounded border border-brand-border text-[11px] text-brand-muted leading-relaxed flex gap-2.5">
              <InfoIcon className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <span>
                Registering establishes an accredited session draft. Newly registered users are entered into the pending queue for strict HR vetting.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Fatima Mohammed"
                  className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Official Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="fatima.m@nserc.ni.gov.ng"
                  className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Desired Staff ID</label>
                <input
                  type="text"
                  required
                  value={staffId}
                  onChange={(e) => setStaffId(e.target.value)}
                  placeholder="e.g. NSERC/2026/042"
                  className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Authority Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue cursor-pointer"
                >
                  <option value="Staff">Staff (Standard)</option>
                  <option value="HR/Admin">HR/Admin (Admissions)</option>
                  <option value="Comms admin">Comms admin (Media)</option>
                  <option value="Leadership/Executive">Leadership/Executive (Board)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Department</label>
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
                <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Sub-Unit Assignment</label>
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
            </div>

            <div>
              <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Supervisor Reporting Line</label>
              <input
                type="text"
                value={reporting}
                onChange={(e) => setReporting(e.target.value)}
                placeholder="e.g. Alhaji Ibrahim Bello"
                className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
              />
            </div>

            <div className="pt-4 border-t border-brand-border flex justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-brand-border hover:bg-brand-bg text-xs font-semibold rounded-[4px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-semibold rounded-[4px]"
              >
                Submit Self-Registration
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
