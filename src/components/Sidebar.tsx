/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useAppState } from "../context/StateContext";
import { NsercLogo } from "./NsercLogo";
import { 
  Users, 
  Layers, 
  HelpCircle, 
  DollarSign, 
  UserCheck, 
  FileText, 
  Award, 
  MessageSquare,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSelfReg: () => void;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onOpenSelfReg, className = "hidden md:flex" }) => {
  const { currentUser, staffList, switchPersona } = useAppState();

  const navigationItems = [
    {
      id: "staff-db",
      label: "Staff & Role Database",
      icon: Users,
      badge: staffList.filter(s => !s.verified).length ? `${staffList.filter(s => !s.verified).length} new` : undefined,
      requiredRoles: ["HR/Admin", "Leadership/Executive"] // Visible/accessible mostly to admin and leadership
    },
    {
      id: "staff-hub",
      label: "Staff Hub & Leave",
      icon: Layers,
      description: "Leave, Correspondence, AI Assistant"
    },
    {
      id: "info-growth",
      label: "Info & Growth Suite",
      icon: Award,
      description: "Sector News, Training, Media"
    },
    {
      id: "public-assistant",
      label: "Public Assistant (No Auth)",
      icon: HelpCircle,
      description: "Regulatory Q&A & Consumer Rights"
    },
    {
      id: "finance",
      label: "Finance Module",
      icon: DollarSign,
      description: "Commission Financials (Dev)"
    }
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Leadership/Executive": return "bg-amber-100 text-amber-800 border-amber-200";
      case "HR/Admin": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Comms admin": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <aside className={`w-80 bg-white border-r border-brand-border h-screen flex flex-col justify-between shrink-0 sticky top-0 ${className}`} id="main-sidebar">
      {/* Brand Header */}
      <div className="p-6 border-b border-brand-border">
        <NsercLogo size={52} />
        <div className="mt-2 bg-[#F7F6F2] p-1.5 rounded text-[10px] text-brand-muted text-center font-mono uppercase tracking-widest border border-brand-border">
          State Regulatory Portal
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5">
        <p className="text-[10px] font-bold text-brand-muted tracking-wider uppercase px-3 mb-2 font-sans">
          REGULATORY DEPARTMENTS & SYSTEM MODULES
        </p>
        
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          // Show visual indicator if user doesn't have role access, but keep click enabled so they can see role gates in action or switch personas
          const hasRoleAccess = !item.requiredRoles || (currentUser && item.requiredRoles.includes(currentUser.role));

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-start gap-3.5 px-3.5 py-3 rounded-[4px] text-left transition-all ${
                isActive 
                  ? "bg-brand-blue text-white shadow-sm" 
                  : "hover:bg-brand-bg text-brand-ink"
              }`}
              id={`nav-btn-${item.id}`}
            >
              <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${isActive ? "text-brand-gold" : "text-brand-blue"}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium leading-tight ${isActive ? "font-semibold" : ""}`}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-[3px] border uppercase tracking-wider ${
                      isActive ? "bg-white/20 text-white border-white/30" : "bg-brand-error/10 text-brand-error border-brand-error/20"
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.description && (
                  <span className={`text-[11px] block mt-0.5 truncate ${isActive ? "text-blue-100" : "text-brand-muted"}`}>
                    {item.description}
                  </span>
                )}
                {!hasRoleAccess && !isActive && (
                  <span className="text-[10px] flex items-center gap-1 text-amber-700 bg-amber-50 border border-amber-200/50 px-1 py-0.5 mt-1 rounded-[2px] w-fit font-mono">
                    <ShieldCheck className="w-3 h-3 text-amber-600" />
                    {item.requiredRoles?.join("/")} Restricted
                  </span>
                )}
              </div>
              <ChevronRight className={`w-4 h-4 mt-1 shrink-0 opacity-40 ${isActive ? "text-white" : ""}`} />
            </button>
          );
        })}

        <div className="pt-4 border-t border-brand-border mt-4">
          <button
            onClick={onOpenSelfReg}
            className="w-full py-2.5 px-4 bg-brand-surface border border-brand-blue text-brand-blue hover:bg-brand-bg font-sans text-xs font-semibold rounded-[4px] flex items-center justify-center gap-2 transition-all"
            id="sidebar-self-reg-btn"
          >
            <UserCheck className="w-4 h-4" />
            Staff Self-Registration Flow
          </button>
        </div>
      </div>

      {/* Persistent Logged-In User Profile & SSO Selector */}
      <div className="p-4 bg-[#F7F6F2] border-t border-brand-border">
        {currentUser ? (
          <div className="mb-3">
            <p className="text-[9px] font-bold text-brand-muted tracking-widest uppercase mb-1.5 font-mono">
              SECURE SESSION (ROLE & UNIT)
            </p>
            <div className="flex items-start gap-2.5 bg-white p-3 rounded-[4px] border border-brand-border shadow-2xs">
              <div className="w-8 h-8 rounded-[4px] bg-brand-blue text-white flex items-center justify-center font-serif text-sm font-semibold shrink-0 uppercase">
                {currentUser.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-brand-ink truncate leading-tight">{currentUser.name}</p>
                <p className="text-[10px] text-brand-muted truncate font-mono mt-0.5">{currentUser.staffId}</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border ${getRoleColor(currentUser.role)}`}>
                    {currentUser.role}
                  </span>
                  <span className="text-[9px] bg-blue-50 text-brand-blue border border-blue-200 uppercase px-1.5 py-0.5 rounded block truncate max-w-full">
                    {currentUser.department.split(" ")[0]} Unit
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-red-50 text-brand-error p-3 rounded-[4px] text-xs border border-brand-error/20 mb-3">
            No active staff session. Please register or select a persona.
          </div>
        )}

        {/* SSO Persona Switcher for demonstration */}
        <div className="mt-2.5">
          <label className="block text-[10px] font-bold text-brand-muted tracking-wider uppercase mb-1 font-mono">
            SSO PERSONA SWITCHER (DEMO)
          </label>
          <select
            onChange={(e) => switchPersona(e.target.value)}
            value={currentUser?.email || ""}
            className="w-full bg-white text-xs text-brand-ink border border-brand-border rounded-[4px] p-2 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none cursor-pointer font-sans"
            id="persona-selector"
          >
            {staffList.map((s) => (
              <option key={s.id} value={s.email}>
                {s.name} ({s.role})
              </option>
            ))}
          </select>
          <span className="text-[9px] text-brand-muted mt-1 block leading-normal text-center">
            Morphes the interface & AI assistants instantly based on the active role.
          </span>
        </div>
      </div>
    </aside>
  );
};
