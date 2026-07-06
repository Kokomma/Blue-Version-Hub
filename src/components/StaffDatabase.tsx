/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useAppState } from "../context/StateContext";
import { Staff, UserRole } from "../types";
import { 
  Search, 
  Filter, 
  UserPlus, 
  ShieldAlert, 
  CheckCircle, 
  XCircle, 
  Layers, 
  Settings,
  Plus,
  BadgeAlert
} from "lucide-react";

export const StaffDatabase: React.FC = () => {
  const { 
    currentUser, 
    staffList, 
    departments, 
    departmentUnits, 
    addStaffMember, 
    verifyStaffMember, 
    updateStaffRole 
  } = useAppState();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeptSettings, setShowDeptSettings] = useState(false);

  // Form states for adding new staff
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newStaffId, setNewStaffId] = useState("");
  const [newDept, setNewDept] = useState(departments[0] || "");
  const [newUnit, setNewUnit] = useState(departmentUnits[departments[0]]?.[0] || "");
  const [newRole, setNewRole] = useState<UserRole>("Staff");
  const [newReporting, setNewReporting] = useState("");
  const [newJoined, setNewJoined] = useState(new Date().toISOString().split('T')[0]);

  // Form states for adding departments/units
  const [localDepts, setLocalDepts] = useState<string[]>(departments);
  const [localUnits, setLocalUnits] = useState<Record<string, string[]>>(departmentUnits);
  const [newDeptName, setNewDeptName] = useState("");
  const [newUnitName, setNewUnitName] = useState("");
  const [selectedDeptForUnit, setSelectedDeptForUnit] = useState(departments[0] || "");

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail || !newStaffId) return;

    addStaffMember({
      name: newName,
      email: newEmail,
      staffId: newStaffId,
      department: newDept,
      unit: newUnit,
      role: newRole,
      reportingLine: newReporting || "Alhaji Ibrahim Bello",
      dateJoined: newJoined
    });

    // Reset Form
    setNewName("");
    setNewEmail("");
    setNewStaffId("");
    setNewReporting("");
    setShowAddModal(false);
  };

  const handleAddDept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeptName || localDepts.includes(newDeptName)) return;
    setLocalDepts(prev => [...prev, newDeptName]);
    setLocalUnits(prev => ({ ...prev, [newDeptName]: ["General"] }));
    setNewDeptName("");
  };

  const handleAddUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUnitName || !selectedDeptForUnit) return;
    const currentUnits = localUnits[selectedDeptForUnit] || [];
    if (currentUnits.includes(newUnitName)) return;
    setLocalUnits(prev => ({
      ...prev,
      [selectedDeptForUnit]: [...currentUnits, newUnitName]
    }));
    setNewUnitName("");
  };

  // Role Checks
  const isHRAdmin = currentUser?.role === "HR/Admin";
  const isExec = currentUser?.role === "Leadership/Executive";
  const hasEditPrivilege = isHRAdmin || isExec;

  const pendingStaff = staffList.filter(s => !s.verified);
  const verifiedStaff = staffList.filter(s => s.verified);

  const filteredStaff = verifiedStaff.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.staffId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === "All" || s.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-8 animate-fade-in" id="staff-database-module">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-border pb-6">
        <div>
          <h1 className="text-3xl font-serif text-brand-blue font-bold tracking-tight">
            Staff & Role Database
          </h1>
          <p className="text-xs text-brand-muted mt-1">
            Institutional ledger of accredited Niger State Electricity Regulatory Commission (NSERC) officers.
          </p>
        </div>
        {hasEditPrivilege && (
          <div className="flex gap-3">
            <button
              onClick={() => setShowDeptSettings(!showDeptSettings)}
              className="py-2.5 px-4 bg-brand-surface border border-brand-border text-brand-ink hover:bg-brand-bg font-sans text-xs font-semibold rounded-[4px] flex items-center gap-2 transition-all"
            >
              <Settings className="w-4 h-4 text-brand-gold" />
              Configure Units
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="py-2.5 px-4 bg-brand-blue hover:bg-brand-blue-dark text-white font-sans text-xs font-semibold rounded-[4px] flex items-center gap-2 shadow-xs transition-all"
            >
              <UserPlus className="w-4 h-4" />
              Add Commission Officer
            </button>
          </div>
        )}
      </div>

      {/* Role Warning Banner if viewing without admin privileges */}
      {!hasEditPrivilege && (
        <div className="bg-amber-50 border border-brand-pending/10 p-4 rounded-[4px] flex gap-3.5">
          <ShieldAlert className="w-5 h-5 text-brand-pending shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-brand-ink uppercase font-mono">
              READ-ONLY PRIVILEGES ACTIVE
            </h4>
            <p className="text-xs text-brand-muted mt-1">
              You are currently viewing this ledger as a <strong>{currentUser?.role}</strong>. Editing roles, managing department structures, and verifying pending self-registrations are strictly restricted to <strong>HR/Admin</strong> and <strong>Leadership/Executive</strong> roles. You can use the SSO Persona Switcher at the bottom of the sidebar to experience administrative powers.
            </p>
          </div>
        </div>
      )}

      {/* Department & Unit Settings panel */}
      {showDeptSettings && hasEditPrivilege && (
        <div className="bg-white p-6 rounded-[4px] border border-brand-border space-y-6">
          <div className="flex items-center justify-between border-b border-brand-border pb-3">
            <h3 className="text-base font-serif font-bold text-brand-ink flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-blue" />
              Department & Unit Configuration Engine
            </h3>
            <span className="text-[10px] font-mono bg-brand-gold/10 text-brand-gold border border-brand-gold/20 px-2 py-0.5 uppercase rounded">
              Commission Setup
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Add Department */}
            <form onSubmit={handleAddDept} className="space-y-4">
              <h4 className="text-xs font-bold text-brand-muted uppercase font-mono">Create Regulatory Department</h4>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Legal & Licensing"
                  value={newDeptName}
                  onChange={(e) => setNewDeptName(e.target.value)}
                  className="flex-1 bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                />
                <button
                  type="submit"
                  className="bg-brand-blue text-white hover:bg-brand-blue-dark px-4 py-2 rounded-[4px] text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </form>

            {/* Add Unit */}
            <form onSubmit={handleAddUnit} className="space-y-4">
              <h4 className="text-xs font-bold text-brand-muted uppercase font-mono">Add Unit to Department</h4>
              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  value={selectedDeptForUnit}
                  onChange={(e) => setSelectedDeptForUnit(e.target.value)}
                  className="bg-white border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none"
                >
                  {localDepts.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="e.g. Tarif Modeling Unit"
                  value={newUnitName}
                  onChange={(e) => setNewUnitName(e.target.value)}
                  className="flex-1 bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                />
                <button
                  type="submit"
                  className="bg-brand-blue text-white hover:bg-brand-blue-dark px-4 py-2 rounded-[4px] text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" /> Add Unit
                </button>
              </div>
            </form>
          </div>

          <div className="bg-[#F7F6F2] p-4 rounded-[4px] border border-brand-border">
            <h4 className="text-[10px] font-bold text-brand-muted tracking-wider uppercase font-mono mb-2">Active Department Registry Map</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {localDepts.map(dept => (
                <div key={dept} className="bg-white p-3 rounded border border-brand-border">
                  <h5 className="text-xs font-bold text-brand-blue font-serif leading-tight">{dept}</h5>
                  <div className="mt-2 space-y-1">
                    {(localUnits[dept] || []).map(unit => (
                      <span key={unit} className="block text-[9px] font-mono text-brand-muted bg-[#F7F6F2] px-1.5 py-0.5 rounded border border-brand-border/40">
                        {unit}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* HR Self-Registration Approval Queue */}
      {pendingStaff.length > 0 && (
        <div className="bg-white rounded-[4px] border border-brand-error/20 overflow-hidden shadow-2xs">
          <div className="bg-brand-error/5 border-b border-brand-error/15 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <BadgeAlert className="w-5 h-5 text-brand-error shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-brand-error uppercase font-mono">
                  Pending HR Verification Queue ({pendingStaff.length})
                </h3>
                <p className="text-[11px] text-brand-muted mt-0.5">
                  Self-registered commission staff requiring identity approval and department licensing.
                </p>
              </div>
            </div>
            {!hasEditPrivilege && (
              <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded uppercase font-mono font-bold">
                Admin Locked
              </span>
            )}
          </div>
          <div className="divide-y divide-brand-border">
            {pendingStaff.map((p) => (
              <div key={p.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-red-50/10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1">
                  <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase font-mono">Officer Name</p>
                    <p className="text-xs font-bold text-brand-ink mt-0.5">{p.name}</p>
                    <p className="text-[10px] text-brand-muted font-mono">{p.email}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase font-mono">Desired Dept & Unit</p>
                    <p className="text-xs font-medium text-brand-ink mt-0.5">{p.department}</p>
                    <span className="text-[10px] bg-blue-50 text-brand-blue border border-blue-100 px-1.5 py-0.5 rounded font-mono mt-1 inline-block">
                      {p.unit}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase font-mono">Commission ID & Role</p>
                    <p className="text-xs font-mono font-bold text-brand-blue mt-0.5">{p.staffId}</p>
                    <p className="text-[10px] text-brand-muted mt-0.5">Requested Role: {p.role}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase font-mono">Reporting Manager</p>
                    <p className="text-xs text-brand-ink mt-0.5">{p.reportingLine}</p>
                  </div>
                </div>
                {hasEditPrivilege ? (
                  <div className="flex gap-2 shrink-0 md:self-center">
                    <button
                      onClick={() => verifyStaffMember(p.id, false)}
                      className="px-3 py-1.5 border border-brand-error text-brand-error hover:bg-brand-error/5 text-xs font-semibold rounded-[4px] flex items-center gap-1 transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                    <button
                      onClick={() => verifyStaffMember(p.id, true)}
                      className="px-3 py-1.5 bg-brand-success text-white hover:bg-brand-success/90 text-xs font-semibold rounded-[4px] flex items-center gap-1 transition-colors"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Verify & Approve
                    </button>
                  </div>
                ) : (
                  <span className="text-[11px] text-brand-muted italic md:self-center">Requires HR sign-off</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Verified Staff Directory */}
      <div className="bg-white rounded-[4px] border border-brand-border overflow-hidden shadow-2xs">
        <div className="p-6 border-b border-brand-border bg-[#F7F6F2]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-lg font-serif font-bold text-brand-ink">
            Accredited Officer Ledger
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-brand-muted absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search name, email, ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white border border-brand-border rounded-[4px] text-xs text-brand-ink w-full sm:w-64 outline-none focus:border-brand-blue"
              />
            </div>
            {/* Department Filter */}
            <div className="relative">
              <Filter className="w-3.5 h-3.5 text-brand-muted absolute left-3 top-3" />
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="pl-8 pr-4 py-2 bg-white border border-brand-border rounded-[4px] text-xs text-brand-ink outline-none cursor-pointer"
              >
                <option value="All">All Departments</option>
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {filteredStaff.length === 0 ? (
          <div className="p-12 text-center">
            <Search className="w-10 h-10 text-brand-border mx-auto mb-3" />
            <p className="text-sm font-bold text-brand-ink">No accredited staff found</p>
            <p className="text-xs text-brand-muted mt-1">Try relaxing your filters or check pending registration queue.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            {/* Desktop Table View */}
            <div className="hidden md:block">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F6F2] border-b border-brand-border text-[10px] font-bold text-brand-muted uppercase font-mono tracking-wider">
                    <th className="py-3 px-6">Officer details</th>
                    <th className="py-3 px-6">Official ID</th>
                    <th className="py-3 px-6">Department & Unit</th>
                    <th className="py-3 px-6">Access Role</th>
                    <th className="py-3 px-6">Manager</th>
                    {hasEditPrivilege && <th className="py-3 px-6 text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border text-xs">
                  {filteredStaff.map((staff) => (
                    <tr key={staff.id} className="hover:bg-brand-bg/40 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold font-serif uppercase">
                            {staff.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-brand-ink">{staff.name}</p>
                            <p className="text-[10px] text-brand-muted font-mono">{staff.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-mono font-bold text-brand-blue">
                        {staff.staffId}
                      </td>
                      <td className="py-4 px-6">
                        <p className="font-medium text-brand-ink">{staff.department}</p>
                        <span className="text-[10px] text-brand-muted">{staff.unit}</span>
                      </td>
                      <td className="py-4 px-6">
                        {hasEditPrivilege ? (
                          <select
                            value={staff.role}
                            onChange={(e) => updateStaffRole(staff.id, e.target.value as UserRole)}
                            className="bg-white border border-brand-border rounded px-2 py-1 text-[11px] text-brand-ink outline-none font-sans cursor-pointer focus:border-brand-blue"
                          >
                            <option value="Staff">Staff</option>
                            <option value="HR/Admin">HR/Admin</option>
                            <option value="Comms admin">Comms admin</option>
                            <option value="Leadership/Executive">Leadership/Executive</option>
                          </select>
                        ) : (
                          <span className="text-[10px] font-mono font-bold uppercase bg-blue-50 text-brand-blue border border-blue-100 px-2 py-0.5 rounded">
                            {staff.role}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-brand-muted">
                        {staff.reportingLine}
                      </td>
                      {hasEditPrivilege && (
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => {
                              if (confirm(`De-accredit ${staff.name}? This moves them to inactive/suspended status.`)) {
                                verifyStaffMember(staff.id, false);
                              }
                            }}
                            className="text-[11px] text-brand-error hover:underline font-semibold"
                          >
                            De-verify
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card-Stack View */}
            <div className="block md:hidden divide-y divide-brand-border">
              {filteredStaff.map((staff) => (
                <div key={staff.id} className="p-4 space-y-3 hover:bg-brand-bg/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold font-serif uppercase shrink-0">
                      {staff.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-brand-ink truncate">{staff.name}</p>
                      <p className="text-[10px] text-brand-muted font-mono truncate">{staff.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-[11px] pt-1">
                    <div>
                      <span className="text-[9px] font-bold text-brand-muted uppercase font-mono block">Official ID</span>
                      <span className="font-mono font-bold text-brand-blue">{staff.staffId}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-brand-muted uppercase font-mono block">Access Role</span>
                      {hasEditPrivilege ? (
                        <select
                          value={staff.role}
                          onChange={(e) => updateStaffRole(staff.id, e.target.value as UserRole)}
                          className="bg-white border border-brand-border rounded px-1.5 py-0.5 text-[10px] text-brand-ink outline-none font-sans cursor-pointer focus:border-brand-blue"
                        >
                          <option value="Staff">Staff</option>
                          <option value="HR/Admin">HR/Admin</option>
                          <option value="Comms admin">Comms admin</option>
                          <option value="Leadership/Executive">Leadership/Executive</option>
                        </select>
                      ) : (
                        <span className="text-[9px] font-mono font-bold uppercase bg-blue-50 text-brand-blue border border-blue-100 px-1.5 py-0.5 rounded">
                          {staff.role}
                        </span>
                      )}
                    </div>
                    <div className="col-span-2">
                      <span className="text-[9px] font-bold text-brand-muted uppercase font-mono block">Department & Unit</span>
                      <span className="font-medium text-brand-ink">{staff.department}</span>
                      <span className="text-brand-muted"> &bull; {staff.unit}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[9px] font-bold text-brand-muted uppercase font-mono block">Reporting Manager</span>
                      <span className="text-brand-muted">{staff.reportingLine}</span>
                    </div>
                  </div>

                  {hasEditPrivilege && (
                    <div className="pt-2 flex justify-end border-t border-brand-border/40">
                      <button
                        onClick={() => {
                          if (confirm(`De-accredit ${staff.name}? This moves them to inactive/suspended status.`)) {
                            verifyStaffMember(staff.id, false);
                          }
                        }}
                        className="text-[11px] text-brand-error hover:underline font-semibold"
                      >
                        De-verify Officer
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Staff Modal */}
      {showAddModal && hasEditPrivilege && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[4px] border border-brand-border w-full max-w-lg overflow-hidden animate-scale-in">
            <div className="bg-brand-blue p-5 text-white flex items-center justify-between">
              <h3 className="text-lg font-serif font-bold">Add Accredited NSERC Officer</h3>
              <button onClick={() => setShowAddModal(false)} className="text-white/80 hover:text-white text-sm">✕</button>
            </div>
            <form onSubmit={handleAddStaff} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Engr. Kabir Sani"
                    className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Official Email</label>
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="e.g. kabir.sani@nserc.ni.gov.ng"
                    className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Accredited Staff ID</label>
                  <input
                    type="text"
                    required
                    value={newStaffId}
                    onChange={(e) => setNewStaffId(e.target.value)}
                    placeholder="e.g. NSERC/2026/024"
                    className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Authority Role</label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as UserRole)}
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
                    value={newDept}
                    onChange={(e) => {
                      setNewDept(e.target.value);
                      setNewUnit(departmentUnits[e.target.value]?.[0] || "General");
                    }}
                    className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue cursor-pointer"
                  >
                    {departments.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Unit Assignment</label>
                  <select
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue cursor-pointer"
                  >
                    {(departmentUnits[newDept] || ["General"]).map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Supervisor Reporting Line</label>
                  <input
                    type="text"
                    value={newReporting}
                    onChange={(e) => setNewReporting(e.target.value)}
                    placeholder="e.g. Alhaji Ibrahim Bello"
                    className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-brand-muted uppercase font-mono mb-1">Commission Join Date</label>
                  <input
                    type="date"
                    value={newJoined}
                    onChange={(e) => setNewJoined(e.target.value)}
                    className="w-full bg-[#F7F6F2] border border-brand-border rounded-[4px] p-2 text-xs text-brand-ink outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-brand-border flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-brand-border hover:bg-brand-bg text-xs font-semibold rounded-[4px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-semibold rounded-[4px]"
                >
                  Confirm Admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
