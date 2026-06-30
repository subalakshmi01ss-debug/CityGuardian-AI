/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Calendar, User, FileText, CheckCircle2, ShieldAlert, AlertTriangle, Play, HelpCircle, Download, Landmark, Clock, Users, Flame } from "lucide-react";
import { IssueCase, IssueStatus, TimelineEvent } from "../types";

interface IssueDetailsProps {
  issue: IssueCase;
  onBack: () => void;
  onAdvanceProgress: (caseId: number) => Promise<void>;
  onResolveImmediately: (caseId: number) => Promise<void>;
  onCosign: (caseId: number, name: string) => Promise<boolean>;
}

export default function IssueDetails({ issue, onBack, onAdvanceProgress, onResolveImmediately, onCosign }: IssueDetailsProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [cosignerName, setCosignerName] = useState("");
  const [cosignError, setCosignError] = useState<string | null>(null);
  const [cosignSuccess, setCosignSuccess] = useState(false);

  // Triggering text download of the official Complaint letter
  const downloadComplaintLetter = () => {
    const blob = new Blob([issue.complaintLetter], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `CityGuardian-Complaint-CASE-${issue.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAdvance = async () => {
    setIsProcessing(true);
    await onAdvanceProgress(issue.id);
    setIsProcessing(false);
  };

  const handleResolve = async () => {
    setIsProcessing(true);
    await onResolveImmediately(issue.id);
    setIsProcessing(false);
  };

  const handleCosignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cosignerName.trim()) return;
    setCosignError(null);
    setIsProcessing(true);
    try {
      const success = await onCosign(issue.id, cosignerName);
      if (success) {
        setCosignSuccess(true);
        setCosignerName("");
        setTimeout(() => setCosignSuccess(false), 4000);
      } else {
        setCosignError("Endorsement failed. You may have already co-signed this complaint.");
      }
    } catch (err: any) {
      setCosignError("Failed to register endorsement. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const statuses: IssueStatus[] = ["Reported", "Verified", "Assigned", "In Progress", "Resolved"];
  const currentStatusIndex = statuses.indexOf(issue.status);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      
      {/* BACK NAVIGATION */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
        id="btn-back-to-dashboard"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return to Command Board</span>
      </button>

      {/* CASE TITLE SECTION */}
      <div className="mt-6 flex flex-col justify-between border-b border-slate-900 pb-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold text-slate-500 uppercase">CASE FILE TRACKING</span>
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            <span className="font-mono text-xs font-bold text-cyan-400 uppercase">ID #{issue.id}</span>
          </div>
          <h2 className="mt-2.5 text-2xl font-black text-white sm:text-3xl" id="detail-case-title">
            {issue.title}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <div className="flex items-center space-x-1">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              <span>Created: {new Date(issue.createdAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <User className="h-3.5 w-3.5 text-slate-500" />
              <span>Agent: Autonomous AI Controller</span>
            </div>
          </div>
        </div>

        {/* Big Status Badge */}
        <div className="mt-4 md:mt-0">
          <span className={`inline-flex items-center rounded-xl px-4 py-2 text-sm font-black uppercase tracking-wider shadow-sm font-mono ${
            issue.status === "Resolved" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" :
            issue.status === "In Progress" ? "bg-amber-950 text-amber-400 border border-amber-800" :
            issue.status === "Assigned" ? "bg-indigo-950 text-indigo-400 border border-indigo-800" :
            issue.status === "Verified" ? "bg-cyan-950 text-cyan-400 border border-cyan-800" :
            "bg-slate-900 text-slate-400 border border-slate-700"
          }`} id="detail-status-badge">
            STATUS: {issue.status}
          </span>
        </div>
      </div>

      {/* METRIC SPECS GRID */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" id="detail-metrics-grid">
        
        {/* Metric 1 */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/30 p-4">
          <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-400">
            <Landmark className="h-4 w-4 text-cyan-400" />
            <span>RESPONSIBLE PATH</span>
          </div>
          <p className="mt-2.5 text-sm font-bold text-white line-clamp-1">
            {issue.responsibleDepartment}
          </p>
        </div>

        {/* Metric 2 */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/30 p-4">
          <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-400">
            <Clock className="h-4 w-4 text-indigo-400" />
            <span>RESOLUTION TARGET</span>
          </div>
          <p className="mt-2.5 text-sm font-bold text-white">
            {issue.status === "Resolved" ? "Archived (Resolved)" : issue.estimatedResolutionTime}
          </p>
        </div>

        {/* Metric 3 */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/30 p-4">
          <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-400">
            <Users className="h-4 w-4 text-pink-400" />
            <span>COMMUNITY CLUSTER</span>
          </div>
          <p className="mt-2.5 text-sm font-bold text-white">
            {issue.citizenCount} Unique Citizen Filings
          </p>
        </div>

        {/* Metric 4 */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/30 p-4">
          <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-400">
            <Flame className="h-4 w-4 text-rose-500" />
            <span>PRIORITY SCORE</span>
          </div>
          <p className={`mt-2.5 text-sm font-bold ${
            issue.priorityScore > 80 ? "text-rose-400" :
            issue.priorityScore > 50 ? "text-amber-400" : "text-cyan-400"
          }`}>
            {issue.status === "Resolved" ? "0 (Archived)" : `${issue.priorityScore} / 100`}
          </p>
        </div>

      </div>

      {/* MAIN DETAILS PANEL */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        
        {/* Left Column (Image & Timeline) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Visual Evidence Card */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
            <img
              src={issue.imageUrl || "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=800"}
              alt={issue.title}
              className="h-72 w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-4 bg-slate-900/40 text-xs text-slate-400 leading-relaxed font-mono">
              <span className="text-cyan-400 font-bold">SPATIAL INDEX COORDS:</span> {issue.location}
            </div>
          </div>

          {/* HACKATHON DEMO CONTROL STATION */}
          <div className="rounded-xl border border-indigo-950 bg-indigo-950/10 p-5 backdrop-blur-sm" id="demo-control-station">
            <div className="flex items-center space-x-2 border-b border-indigo-900 pb-2.5">
              <Play className="h-4 w-4 text-cyan-400" />
              <span className="font-mono text-xs font-bold text-slate-300">
                Hackathon Evaluator Command Desk
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Evaluate the live workflow execution. Manually trigger the autonomous pipeline steps to test timeline reactive state binding and database state synchronization.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              {issue.status !== "Resolved" && (
                <button
                  onClick={handleAdvance}
                  disabled={isProcessing}
                  className="rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-indigo-500 disabled:opacity-50"
                  id="btn-trigger-progress"
                >
                  {isProcessing ? "Processing..." : `Advance to: ${statuses[currentStatusIndex + 1]}`}
                </button>
              )}

              {issue.status !== "Resolved" && (
                <button
                  onClick={handleResolve}
                  disabled={isProcessing}
                  className="rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:bg-slate-900 disabled:opacity-50"
                  id="btn-trigger-resolve"
                >
                  Force Resolve Ticket
                </button>
              )}

              {issue.status === "Resolved" && (
                <div className="flex items-center space-x-2 rounded-lg bg-emerald-950/40 border border-emerald-800/30 px-3.5 py-2 text-xs font-mono font-bold text-emerald-400">
                  <span>✓ Pipeline finished. Remediation recorded.</span>
                </div>
              )}
            </div>
          </div>

          {/* INTERACTIVE WORKFLOW PIPELINE */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-6">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono border-b border-slate-900 pb-3">
              Autonomous Remediation Pipeline Flow
            </h3>

            <div className="mt-8 relative" id="workflow-timeline-wrapper">
              
              {/* Connecting vertical pipe line */}
              <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-slate-800" />

              {/* Timeline Steps */}
              <div className="space-y-8 relative">
                {statuses.map((step, idx) => {
                  const isDone = idx <= currentStatusIndex;
                  const isCurrent = idx === currentStatusIndex;
                  
                  // Find event details from case database if exists
                  const eventDetail = issue.timeline.find((t) => t.status === step);

                  return (
                    <div key={step} className="flex space-x-4 items-start" id={`timeline-step-${step}`}>
                      
                      {/* Interactive Connector Ring */}
                      <div className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all z-10 ${
                        isDone
                          ? isCurrent
                            ? "bg-cyan-950 border-cyan-400 text-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.3)]"
                            : "bg-emerald-950 border-emerald-500 text-emerald-400"
                          : "bg-slate-950 border-slate-800 text-slate-600"
                      }`}>
                        {isDone ? (
                          <span className="text-xs font-bold">✓</span>
                        ) : (
                          <span className="text-[10px] font-bold">{idx + 1}</span>
                        )}
                      </div>

                      {/* Content block */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <span className={`text-sm font-bold uppercase tracking-wide ${
                            isDone ? "text-white" : "text-slate-600"
                          }`}>
                            {step}
                          </span>
                          
                          {eventDetail && (
                            <span className="font-mono text-[10px] text-slate-500">
                              {new Date(eventDetail.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          )}
                        </div>

                        {eventDetail ? (
                          <div className="mt-2 text-xs text-slate-400 leading-relaxed bg-slate-950/40 p-3 rounded-lg border border-slate-900">
                            <p>{eventDetail.description}</p>
                            <div className="mt-2 flex items-center space-x-1.5 text-[9px] text-slate-500 font-mono font-bold uppercase">
                              <User className="h-3 w-3 text-slate-500" />
                              <span>Agent ID: {eventDetail.actor}</span>
                            </div>
                          </div>
                        ) : (
                          <p className="mt-1 text-xs text-slate-600 font-mono italic">
                            Awaiting stage dispatch...
                          </p>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </div>

        {/* Right Column (Complaint Preview & Merged reports) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* COMPLAINT LETTER CONTAINER */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-5 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-cyan-400" />
                  <span>Official Complaint Registry Draft</span>
                </h3>
                <span className="text-[10px] font-mono text-slate-500">Legal Standard</span>
              </div>

              {/* Scrollable Document */}
              <div className="mt-4 rounded-lg bg-slate-950 border border-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-300 h-96 overflow-y-auto" id="complaint-preview">
                <pre className="whitespace-pre-wrap font-sans">{issue.complaintLetter}</pre>
              </div>
            </div>

            <button
              onClick={downloadComplaintLetter}
              className="mt-4 w-full flex items-center justify-center space-x-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 py-3 text-xs font-semibold text-white shadow-md hover:brightness-110"
              id="btn-download-complaint"
            >
              <Download className="h-4 w-4" />
              <span>Download Signed Official Draft (.TXT)</span>
            </button>

            {/* CO-SIGN FORM */}
            <div className="mt-5 pt-5 border-t border-slate-900">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
                Co-Sign This Complaint
              </h4>
              <p className="mt-1 text-[11px] text-slate-500">
                Endorse this petition. Adding your signature increases the community weight of this ticket.
              </p>

              {cosignSuccess ? (
                <div className="mt-3 rounded-lg bg-emerald-950/30 border border-emerald-800/30 p-3 text-[11px] font-mono text-emerald-400">
                  ✓ Endorsement registered! Your signature has been appended to the complaint document.
                </div>
              ) : (
                <form onSubmit={handleCosignSubmit} className="mt-3 flex items-center gap-2">
                  <input
                    type="text"
                    value={cosignerName}
                    onChange={(e) => setCosignerName(e.target.value)}
                    placeholder="Enter your name to co-sign"
                    disabled={isProcessing}
                    className="flex-1 rounded-lg border border-slate-800 bg-slate-950 py-1.5 px-3 text-xs text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isProcessing || !cosignerName.trim()}
                    className="rounded-lg bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white disabled:opacity-50"
                  >
                    {isProcessing ? "Signing..." : "Endorse"}
                  </button>
                </form>
              )}

              {cosignError && (
                <p className="mt-2 text-[10px] text-rose-400 font-mono">
                  ⚠ {cosignError}
                </p>
              )}
            </div>
          </div>

          {/* DUPLICATE CLUSTER LOGS */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-5">
            <h3 className="text-sm font-bold text-slate-200 border-b border-slate-900 pb-3 uppercase tracking-wider font-mono flex items-center justify-between">
              <span>Duplicate Cluster Reports</span>
              <span className="text-[10px] text-cyan-400 font-bold">{issue.citizenCount} reports merged</span>
            </h3>

            <div className="mt-4 space-y-3 max-h-60 overflow-y-auto pr-1" id="citizen-comments-list">
              {issue.citizenReports.map((report) => (
                <div key={report.id} className="rounded-lg bg-slate-950/50 p-3 border border-slate-900 space-y-1.5" id={`citizen-comment-${report.id}`}>
                  <div className="flex items-center justify-between font-mono text-[9px] text-slate-500">
                    <span>REPORT {report.id}</span>
                    <span>{new Date(report.timestamp).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    "{report.description}"
                  </p>
                  <div className="text-[9px] text-slate-500 font-mono flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>Location: {report.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
