/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { Staff, LeaveRequest, Correspondence, SectorNews, DevelopmentHub, FundingWatch, UserRole, LeaveType, ApprovalStatus } from "../types";

interface StateContextType {
  currentUser: Staff | null;
  setCurrentUser: (user: Staff | null) => void;
  staffList: Staff[];
  departments: string[];
  departmentUnits: Record<string, string[]>;
  setStaffList: React.Dispatch<React.SetStateAction<Staff[]>>;
  addStaffMember: (staff: Omit<Staff, "id" | "verified" | "status">) => void;
  verifyStaffMember: (id: string, approve: boolean) => void;
  updateStaffRole: (id: string, role: UserRole) => void;
  leaveRequests: LeaveRequest[];
  submitLeaveRequest: (request: Omit<LeaveRequest, "id" | "staffId" | "name" | "department" | "supervisorStatus" | "hrStatus" | "createdAt">) => void;
  approveLeaveSupervisor: (id: string, status: ApprovalStatus, comment?: string) => void;
  approveLeaveHR: (id: string, status: ApprovalStatus, comment?: string) => void;
  correspondence: Correspondence[];
  addCorrespondence: (corr: Omit<Correspondence, "id" | "date" | "loggedBy">) => void;
  news: SectorNews[];
  addNewsItem: (item: Omit<SectorNews, "id" | "date">) => void;
  growthOpportunities: DevelopmentHub[];
  addGrowthOpportunity: (opp: Omit<DevelopmentHub, "id">) => void;
  fundingOpportunities: FundingWatch[];
  addFundingOpportunity: (opp: Omit<FundingWatch, "id">) => void;
  isLoadingServerData: boolean;
  refreshServerData: () => Promise<void>;
  theme: "light" | "dark";
  toggleTheme: () => void;
  
  // Helpers to test different profiles easily in the demo
  switchPersona: (email: string) => void;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

const INITIAL_DEPARTMENTS = [
  "Engineering & Licensing",
  "Consumer Affairs",
  "Government & Media Relations",
  "Administration & HR",
  "Leadership & Executive"
];

const INITIAL_UNITS: Record<string, string[]> = {
  "Engineering & Licensing": ["Licensing", "Technical Standards", "Grid Integration"],
  "Consumer Affairs": ["Consumer Protection", "Dispute Resolution", "Advocacy"],
  "Government & Media Relations": ["Comms & Press", "Public Relations", "Inter-Governmental"],
  "Administration & HR": ["Personnel", "Leave & Benefits", "General Registry"],
  "Leadership & Executive": ["Commissioner's Office", "Policy Advisory", "Audit"]
};

const INITIAL_STAFF: Staff[] = [
  {
    id: "staff-1",
    name: "Alhaji Ibrahim Bello",
    staffId: "NSERC/2024/001",
    email: "ibrahim.bello@nserc.ni.gov.ng",
    department: "Leadership & Executive",
    unit: "Commissioner's Office",
    role: "Leadership/Executive",
    reportingLine: "Governor of Niger State",
    status: "Active",
    dateJoined: "2024-01-10",
    verified: true
  },
  {
    id: "staff-2",
    name: "Amina Umar",
    staffId: "NSERC/2024/003",
    email: "amina.umar@nserc.ni.gov.ng",
    department: "Administration & HR",
    unit: "Personnel",
    role: "HR/Admin",
    reportingLine: "Alhaji Ibrahim Bello",
    status: "Active",
    dateJoined: "2024-02-15",
    verified: true
  },
  {
    id: "staff-3",
    name: "Chinedu Okafor",
    staffId: "NSERC/2024/011",
    email: "chinedu.okafor@nserc.ni.gov.ng",
    department: "Government & Media Relations",
    unit: "Comms & Press",
    role: "Comms admin",
    reportingLine: "Alhaji Ibrahim Bello",
    status: "Active",
    dateJoined: "2024-04-18",
    verified: true
  },
  {
    id: "staff-4",
    name: "Engr. Yusuf Musa",
    staffId: "NSERC/2024/008",
    email: "yusuf.musa@nserc.ni.gov.ng",
    department: "Engineering & Licensing",
    unit: "Grid Integration",
    role: "Staff",
    reportingLine: "Alhaji Ibrahim Bello",
    status: "Active",
    dateJoined: "2024-03-01",
    verified: true
  },
  {
    id: "staff-5",
    name: "Grace John",
    staffId: "NSERC/2024/015",
    email: "grace.john@nserc.ni.gov.ng",
    department: "Consumer Affairs",
    unit: "Dispute Resolution",
    role: "Staff",
    reportingLine: "Alhaji Ibrahim Bello",
    status: "Active",
    dateJoined: "2024-05-12",
    verified: true
  }
];

const INITIAL_LEAVE: LeaveRequest[] = [
  {
    id: "leave-1",
    staffId: "NSERC/2024/008",
    name: "Engr. Yusuf Musa",
    department: "Engineering & Licensing",
    leaveType: "Annual",
    startDate: "2026-07-15",
    endDate: "2026-08-15",
    durationDays: 31,
    reason: "Resting and visiting extended family in Abuja and Minna.",
    supervisorStatus: "Approved",
    supervisorName: "Alhaji Ibrahim Bello",
    supervisorComment: "Fully deserved. Handover note has been submitted.",
    hrStatus: "Pending",
    createdAt: "2026-06-25T14:32:00Z"
  },
  {
    id: "leave-2",
    staffId: "NSERC/2024/015",
    name: "Grace John",
    department: "Consumer Affairs",
    leaveType: "Sick",
    startDate: "2026-06-10",
    endDate: "2026-06-13",
    durationDays: 3,
    reason: "Malaria treatment in Minna General Hospital.",
    supervisorStatus: "Approved",
    supervisorName: "Alhaji Ibrahim Bello",
    hrStatus: "Approved",
    hrComment: "Medical certificate verified.",
    createdAt: "2026-06-09T08:12:00Z"
  }
];

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states from localStorage or use pre-seed
  const [currentUser, setCurrentUser] = useState<Staff | null>(() => {
    const cached = localStorage.getItem("nserc_current_user");
    return cached ? JSON.parse(cached) : INITIAL_STAFF[1]; // default to HR Admin Amina Umar for rich demonstration
  });

  const [staffList, setStaffList] = useState<Staff[]>(() => {
    const cached = localStorage.getItem("nserc_staff_list");
    return cached ? JSON.parse(cached) : INITIAL_STAFF;
  });

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(() => {
    const cached = localStorage.getItem("nserc_leave_requests");
    return cached ? JSON.parse(cached) : INITIAL_LEAVE;
  });

  const [correspondence, setCorrespondence] = useState<Correspondence[]>([]);
  const [news, setNews] = useState<SectorNews[]>([]);
  const [growthOpportunities, setGrowthOpportunities] = useState<DevelopmentHub[]>([]);
  const [fundingOpportunities, setFundingOpportunities] = useState<FundingWatch[]>([]);
  const [isLoadingServerData, setIsLoadingServerData] = useState(true);

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("nserc-theme");
    if (saved === "dark" || saved === "light") return saved;
    return "light";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("nserc-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  // Fetch news, growth, correspondence, and funding from server-side APIs
  const fetchServerData = async () => {
    setIsLoadingServerData(true);
    try {
      const [resNews, resGrowth, resFunding, resCorr] = await Promise.all([
        fetch("/api/news").then(r => r.json()),
        fetch("/api/growth").then(r => r.json()),
        fetch("/api/funding").then(r => r.json()),
        fetch("/api/correspondence").then(r => r.json())
      ]);
      setNews(resNews);
      setGrowthOpportunities(resGrowth);
      setFundingOpportunities(resFunding);
      setCorrespondence(resCorr);
    } catch (e) {
      console.warn("Could not fetch server data, falling back to empty arrays", e);
    } finally {
      setIsLoadingServerData(false);
    }
  };

  useEffect(() => {
    fetchServerData();
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem("nserc_current_user", JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("nserc_staff_list", JSON.stringify(staffList));
  }, [staffList]);

  useEffect(() => {
    localStorage.setItem("nserc_leave_requests", JSON.stringify(leaveRequests));
  }, [leaveRequests]);

  // Self-registration or admin adding staff
  const addStaffMember = (staff: Omit<Staff, "id" | "verified" | "status">) => {
    const newStaff: Staff = {
      ...staff,
      id: `staff-${Date.now()}`,
      status: "Active",
      verified: false // Must be verified by HR
    };
    setStaffList(prev => [...prev, newStaff]);
  };

  // Switch persona helper (SSO Simulation)
  const switchPersona = (email: string) => {
    const found = staffList.find(s => s.email === email);
    if (found) {
      setCurrentUser(found);
    }
  };

  // Verify self-registered staff member (HR admin action)
  const verifyStaffMember = (id: string, approve: boolean) => {
    setStaffList(prev =>
      prev.map(s => {
        if (s.id === id) {
          return {
            ...s,
            verified: approve,
            status: approve ? "Active" : "Suspended"
          };
        }
        return s;
      })
    );
  };

  // Update staff role
  const updateStaffRole = (id: string, role: UserRole) => {
    setStaffList(prev =>
      prev.map(s => (s.id === id ? { ...s, role } : s))
    );
    // Sync current user if changed
    if (currentUser && currentUser.id === id) {
      setCurrentUser(prev => prev ? { ...prev, role } : null);
    }
  };

  // Leave Management submissions
  const submitLeaveRequest = (request: Omit<LeaveRequest, "id" | "staffId" | "name" | "department" | "supervisorStatus" | "hrStatus" | "createdAt">) => {
    if (!currentUser) return;
    const newLeave: LeaveRequest = {
      ...request,
      id: `leave-${Date.now()}`,
      staffId: currentUser.staffId,
      name: currentUser.name,
      department: currentUser.department,
      supervisorStatus: "Pending",
      hrStatus: "Pending",
      createdAt: new Date().toISOString()
    };
    setLeaveRequests(prev => [newLeave, ...prev]);
  };

  // Leave step 1: Supervisor Approvals
  const approveLeaveSupervisor = (id: string, status: ApprovalStatus, comment?: string) => {
    setLeaveRequests(prev =>
      prev.map(l => {
        if (l.id === id) {
          return {
            ...l,
            supervisorStatus: status,
            supervisorName: currentUser?.name || "Supervisor",
            supervisorComment: comment,
            // If rejected by supervisor, HR status is automatically rejected
            hrStatus: status === "Rejected" ? "Rejected" : l.hrStatus
          };
        }
        return l;
      })
    );
  };

  // Leave step 2: HR Admin final approvals
  const approveLeaveHR = (id: string, status: ApprovalStatus, comment?: string) => {
    setLeaveRequests(prev =>
      prev.map(l => {
        if (l.id === id) {
          return {
            ...l,
            hrStatus: status,
            hrComment: comment
          };
        }
        return l;
      })
    );
  };

  // Log Correspondence
  const addCorrespondence = async (corr: Omit<Correspondence, "id" | "date" | "loggedBy">) => {
    try {
      const res = await fetch("/api/correspondence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...corr,
          loggedBy: currentUser?.name || "Staff"
        })
      });
      if (res.ok) {
        const logged = await res.json();
        setCorrespondence(prev => [logged, ...prev]);
      }
    } catch (e) {
      // Offline fallback
      const offlineCorr: Correspondence = {
        ...corr,
        id: `corr-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        loggedBy: currentUser?.name || "Staff"
      };
      setCorrespondence(prev => [offlineCorr, ...prev]);
    }
  };

  // Add news item
  const addNewsItem = async (item: Omit<SectorNews, "id" | "date">) => {
    try {
      const res = await fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item)
      });
      if (res.ok) {
        const logged = await res.json();
        setNews(prev => [logged, ...prev]);
      }
    } catch (e) {
      const offlineNews: SectorNews = {
        ...item,
        id: `news-${Date.now()}`,
        date: new Date().toISOString().split('T')[0]
      };
      setNews(prev => [offlineNews, ...prev]);
    }
  };

  // Add training/scholarship opportunity
  const addGrowthOpportunity = async (opp: Omit<DevelopmentHub, "id">) => {
    try {
      const res = await fetch("/api/growth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(opp)
      });
      if (res.ok) {
        const logged = await res.json();
        setGrowthOpportunities(prev => [logged, ...prev]);
      }
    } catch (e) {
      const offlineOpp: DevelopmentHub = {
        ...opp,
        id: `dev-${Date.now()}`
      };
      setGrowthOpportunities(prev => [offlineOpp, ...prev]);
    }
  };

  // Add funding watch
  const addFundingOpportunity = async (opp: Omit<FundingWatch, "id">) => {
    try {
      const res = await fetch("/api/funding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(opp)
      });
      if (res.ok) {
        const logged = await res.json();
        setFundingOpportunities(prev => [logged, ...prev]);
      }
    } catch (e) {
      const offlineOpp: FundingWatch = {
        ...opp,
        id: `fund-${Date.now()}`
      };
      setFundingOpportunities(prev => [...prev, offlineOpp]);
    }
  };

  return (
    <StateContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        staffList,
        setStaffList,
        departments: INITIAL_DEPARTMENTS,
        departmentUnits: INITIAL_UNITS,
        addStaffMember,
        verifyStaffMember,
        updateStaffRole,
        leaveRequests,
        submitLeaveRequest,
        approveLeaveSupervisor,
        approveLeaveHR,
        correspondence,
        addCorrespondence,
        news,
        addNewsItem,
        growthOpportunities,
        addGrowthOpportunity,
        fundingOpportunities,
        addFundingOpportunity,
        isLoadingServerData,
        refreshServerData: fetchServerData,
        theme,
        toggleTheme,
        switchPersona
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error("useAppState must be used within a StateProvider");
  }
  return context;
};
