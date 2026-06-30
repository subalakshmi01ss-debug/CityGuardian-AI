/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type IssueType =
  | "Pothole"
  | "Water Leakage"
  | "Garbage Dumping"
  | "Broken Streetlight"
  | "Road Damage"
  | "Illegal Dumping"
  | "Public Infrastructure Damage";

export type Severity = "Low" | "Medium" | "High" | "Critical";

export type RiskLevel = "Low" | "Medium" | "High" | "Extreme";

export type IssueStatus = "Reported" | "Verified" | "Assigned" | "In Progress" | "Resolved";

export interface TimelineEvent {
  status: IssueStatus;
  timestamp: string;
  description: string;
  actor: string;
}

export interface CitizenReport {
  id: string;
  timestamp: string;
  description: string;
  location: string;
  imageUrl?: string;
}

export interface IssueCase {
  id: number;
  title: string;
  type: IssueType;
  status: IssueStatus;
  severity: Severity;
  riskLevel: RiskLevel;
  confidence: number;
  description: string;
  location: string;
  imageUrl?: string;
  responsibleDepartment: string;
  priorityScore: number;
  citizenCount: number;
  estimatedResolutionTime: string;
  createdAt: string;
  updatedAt: string;
  timeline: TimelineEvent[];
  citizenReports: CitizenReport[];
  complaintLetter: string;
  decisionReasoning?: string;
}

export interface AIAnalysisResult {
  issueType: IssueType;
  severity: Severity;
  riskLevel: RiskLevel;
  confidence: number;
  summary: string;
  detailedDescription: string;
  responsibleDepartment: string;
  priorityScore: number;
  estimatedResolutionTime: string;
}

export interface DuplicateCheckResult {
  isDuplicate: boolean;
  matchCaseId?: number;
  similarityScore: number;
  reasoning: string;
}

export interface ReportSubmitRequest {
  image?: string; // base64
  description?: string;
  location?: string;
}

export interface DashboardStats {
  openIssues: number;
  criticalIssues: number;
  resolvedIssues: number;
  mergedReports: number;
}
