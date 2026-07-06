/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { StateProvider, useAppState } from "./context/StateContext";
import { Sidebar } from "./components/Sidebar";
import { NsercLogo } from "./components/NsercLogo";
import { Dashboard } from "./components/Dashboard";
import { StaffDatabase } from "./components/StaffDatabase";
import { LeaveManagement } from "./components/LeaveManagement";
import { CorrespondenceDatabase } from "./components/Correspondence";
import { PersonalAssistant } from "./components/PersonalAssistant";
import { GrowthSuite } from "./components/GrowthSuite";
import { PublicAssistant } from "./components/PublicAssistant";
import { FinanceModule } from "./components/FinanceModule";
import { SelfRegistrationModal } from "./components/SelfRegistrationModal";
import { 
  Briefcase, 
  Clock, 
  HelpCircle, 
  BookOpen, 
  Grid,
  CalendarClock,
  FileText,
  Bot,
  Menu,
  X,
  Sun,
  Moon
} from "lucide-react";

const PortalContent: React.FC = () => {
  const { currentUser, theme, toggleTheme } = useAppState();
  const [activeTab, setActiveTab] = useState("staff-hub");
  const [staffSubTab, setStaffSubTab] = useState("dashboard"); // dashboard, leave, correspondence, ai-assistant
  const [isSelfRegOpen, setIsSelfRegOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  // System clock WAT (Minna, Nigeria is UTC+1)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Adjust to WAT
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      };
      setCurrentTime(now.toLocaleTimeString("en-US", options) + " WAT");
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getHeaderTitle = () => {
    switch (activeTab) {
      case "staff-db":
        return "Staff & Role DB";
      case "staff-hub":
        return "Staff Hub";
      case "info-growth":
        return "Growth Suite";
      case "public-assistant":
        return "Regulatory Assistant";
      case "finance":
        return "Financials";
      default:
        return "NSERC Hub";
    }
  };

  return (
    <div className="flex h-screen bg-brand-bg text-brand-ink font-sans overflow-hidden" id="applet-portal">
      {/* Persistent Left-hand Navigation Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === "staff-hub") {
            setStaffSubTab("dashboard");
          }
        }} 
        onOpenSelfReg={() => setIsSelfRegOpen(true)}
        className="hidden md:flex"
      />

      {/* Mobile Drawer (Sidebar) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex" id="mobile-menu-drawer">
          {/* Backdrop overlay */}
          <div 
            className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Drawer Panel */}
          <div className="relative flex flex-col w-80 max-w-[85vw] h-full bg-white dark:bg-[#1A1A18] animate-slide-in shadow-2xl">
            {/* Close button inside drawer */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-brand-muted hover:text-brand-ink border border-brand-border/60 rounded bg-[#F7F6F2] dark:bg-[#262624]"
            >
              <X className="w-4 h-4" />
            </button>
            
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={(tab) => {
                setActiveTab(tab);
                setIsMobileMenuOpen(false); // Close drawer on selection
                if (tab === "staff-hub") {
                  setStaffSubTab("dashboard");
                }
              }} 
              onOpenSelfReg={() => {
                setIsMobileMenuOpen(false);
                setIsSelfRegOpen(true);
              }}
              className="w-full h-full border-none"
            />
          </div>
        </div>
      )}

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Institutional Header */}
        <header className="bg-white border-b border-brand-border md:px-8 px-4 py-3 flex items-center justify-between shrink-0 sticky top-0 z-10" id="main-header">
          <div className="flex items-center gap-2 md:gap-3 min-w-0">
            {/* Hamburger Button for Mobile */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 hover:bg-brand-bg border border-brand-border rounded-[4px] text-brand-blue shrink-0"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            {/* NSERC Logo */}
            <div className="flex items-center gap-2 select-none shrink-0">
              <NsercLogo size={34} showText={false} className="shrink-0 md:hidden" />
              <NsercLogo size={42} showText={true} className="shrink-0 hidden md:flex" />
            </div>
            
            <span className="text-[11px] md:text-xs font-serif font-bold text-brand-blue uppercase tracking-wider bg-brand-surface border border-brand-border px-2 py-0.5 md:px-2.5 md:py-1 rounded truncate">
              {getHeaderTitle()}
            </span>
          </div>

          <div className="flex items-center gap-3 md:gap-6 shrink-0">
            {/* Real-time State Clock */}
            <div className="hidden sm:flex items-center gap-2 text-brand-muted bg-[#F7F6F2] border border-brand-border/60 px-3 py-1.5 rounded-[4px] font-mono text-[11px] font-medium">
              <Clock className="w-3.5 h-3.5 text-brand-gold animate-pulse shrink-0" />
              <span>Minna: {currentTime || "Loading WAT..."}</span>
            </div>

            {/* Quick help link */}
            <a
              href="https://nserc.ni.gov.ng"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-brand-blue hover:text-brand-blue-dark font-semibold flex items-center gap-1.5 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-brand-gold font-bold" />
              <span className="hidden md:inline">Regulations Handbook</span>
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-1.5 md:p-2 rounded bg-[#F7F6F2] hover:bg-brand-border/40 text-brand-blue border border-brand-border/60 transition-colors cursor-pointer shrink-0"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-brand-gold" /> : <Moon className="w-4 h-4 text-brand-blue" />}
            </button>
          </div>
        </header>

        {/* Content workspace wrapper */}
        <main className="flex-1 overflow-y-auto md:p-8 p-4" id="main-content-window">
          
          {/* Module 1: Staff & Role Database */}
          {activeTab === "staff-db" && <StaffDatabase />}

          {/* Module 2: Staff Hub and Leave Sub-tools */}
          {activeTab === "staff-hub" && (
            <div className="space-y-6">
              
              {/* Local top sub-tab selector inside Staff Hub */}
              <div className="flex border-b border-brand-border bg-white px-2 rounded-[4px] border overflow-x-auto whitespace-nowrap scrollbar-none" id="staff-hub-subtabs">
                <button
                  onClick={() => setStaffSubTab("dashboard")}
                  className={`px-3 md:px-4 py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                    staffSubTab === "dashboard"
                      ? "border-brand-gold text-brand-blue font-bold"
                      : "border-transparent text-brand-muted hover:text-brand-ink"
                  }`}
                >
                  <Grid className="w-4 h-4 shrink-0" />
                  Hub Overview
                </button>
                <button
                  onClick={() => setStaffSubTab("leave")}
                  className={`px-3 md:px-4 py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                    staffSubTab === "leave"
                      ? "border-brand-gold text-brand-blue font-bold"
                      : "border-transparent text-brand-muted hover:text-brand-ink"
                  }`}
                >
                  <CalendarClock className="w-4 h-4 shrink-0" />
                  Leave Management
                </button>
                <button
                  onClick={() => setStaffSubTab("correspondence")}
                  className={`px-3 md:px-4 py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                    staffSubTab === "correspondence"
                      ? "border-brand-gold text-brand-blue font-bold"
                      : "border-transparent text-brand-muted hover:text-brand-ink"
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  Correspondence Registry
                </button>
                <button
                  onClick={() => setStaffSubTab("ai-assistant")}
                  className={`px-3 md:px-4 py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 shrink-0 ${
                    staffSubTab === "ai-assistant"
                      ? "border-brand-gold text-brand-blue font-bold"
                      : "border-transparent text-brand-muted hover:text-brand-ink"
                  }`}
                >
                  <Bot className="w-4 h-4 shrink-0" />
                  Personal AI Copilot
                </button>
              </div>

              {/* Sub-tab view router */}
              {staffSubTab === "dashboard" && (
                <Dashboard setActiveTab={setActiveTab} setStaffSubTab={setStaffSubTab} />
              )}
              {staffSubTab === "leave" && <LeaveManagement />}
              {staffSubTab === "correspondence" && <CorrespondenceDatabase />}
              {staffSubTab === "ai-assistant" && <PersonalAssistant />}

            </div>
          )}

          {/* Module 3: Info & Growth Suite */}
          {activeTab === "info-growth" && <GrowthSuite />}

          {/* Module 4: Public Assistant (No Auth Required) */}
          {activeTab === "public-assistant" && <PublicAssistant />}

          {/* Module 5: Finance Module (Spec Landing) */}
          {activeTab === "finance" && <FinanceModule />}

        </main>
      </div>

      {/* Staff Self-Registration Modal Flow */}
      <SelfRegistrationModal 
        isOpen={isSelfRegOpen} 
        onClose={() => setIsSelfRegOpen(false)} 
      />
    </div>
  );
};

export default function App() {
  return (
    <StateProvider>
      <PortalContent />
    </StateProvider>
  );
}
