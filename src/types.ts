/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Staff' | 'HR/Admin' | 'Comms admin' | 'Leadership/Executive';

export interface Staff {
  id: string;
  name: string;
  staffId: string;
  email: string;
  department: string;
  unit: string;
  role: UserRole;
  reportingLine: string; // e.g. Name or ID of Manager
  status: 'Active' | 'Suspended' | 'Leave' | 'Retired';
  dateJoined: string;
  verified: boolean; // HR approval state
}

export type LeaveType = 'Annual' | 'Sick' | 'Casual' | 'Maternity' | 'Study';
export type ApprovalStatus = 'Approved' | 'Pending' | 'Rejected';

export interface LeaveRequest {
  id: string;
  staffId: string;
  name: string;
  department: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  durationDays: number;
  reason: string;
  supervisorStatus: ApprovalStatus;
  supervisorName: string;
  supervisorComment?: string;
  hrStatus: ApprovalStatus;
  hrComment?: string;
  createdAt: string;
}

export interface Correspondence {
  id: string;
  title: string;
  date: string;
  sender: string;
  department: string;
  unit: string;
  attachmentName: string;
  attachmentUrl?: string;
  loggedBy: string;
  summary?: string;
}

export interface SectorNews {
  id: string;
  title: string;
  summary: string;
  category: 'Niger State' | 'Nigeria' | 'Africa' | 'Global';
  date: string;
  link: string;
}

export interface DevelopmentHub {
  id: string;
  title: string;
  type: 'Course' | 'Scholarship' | 'Training';
  provider: string;
  department: string; // "All" or a specific department
  deadline: string;
  url: string;
  description: string;
}

export interface ContentStudioPost {
  id: string;
  text: string;
  template: 'Standard' | 'Announcement' | 'Regulation';
  imageUrl?: string;
  createdAt: string;
}

export interface ContentStudioReference {
  id: string;
  source: string; // e.g. "NERC Nigeria" or "Federal Ministry of Power"
  text: string;
  date: string;
  url: string;
}

export interface FundingWatch {
  id: string;
  title: string;
  grantor: string;
  amount: string;
  deadline: string;
  purpose: string;
  url: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: { source: string; snippet?: string }[];
}
