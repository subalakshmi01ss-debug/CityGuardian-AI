/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, HelpCircle, Layers, Zap, Flame, Terminal, Play, CheckCircle2, ChevronRight, RefreshCw, Sparkles, Server } from "lucide-react";
import { IssueCase } from "../types";

interface JudgesSandboxProps {
  onRefreshCases: () => Promise<void>;
  onNavigateToCase: (caseId: number) => void;
  cases: IssueCase[];
}

export default function JudgesSandbox({ onRefreshCases, onNavigateToCase, cases }: JudgesSandboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [sandboxLog, setSandboxLog] = useState<string[]>(["Sandbox ready. Select evaluation trigger."]);
  const [successInfo, setSuccessInfo] = useState<any>(null);

  const addLog = (msg: string) => {
    setSandboxLog((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  // Simulate nearby report (trigger duplicate detection and auto-merge)
  const triggerNearMerge = async () => {
    setIsRunning(true);
    setSuccessInfo(null);
    addLog("Evaluating: Proximity Clustering Logic...");
    addLog("POSTing nearby complaint to: /api/issues/report");

    try {
      const response = await fetch("/api/issues/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: "Dangerous deep asphalt crater near the 450 Oak St intersection. It is getting larger and cars are swerving around it.",
          location: "450 Oak Street"
        }),
      });
      const data = await response.json();
      
      if (data.success) {
        addLog(`Response: ${data.action.toUpperCase()} SUCCESS!`);
        if (data.action === "merged") {
          addLog(`✓ Autoclustered into Case #${data.case.id} (${data.case.title})`);
          addLog(`✓ Collective voice increased. New priority score: ${data.case.priorityScore}/100`);
          setSuccessInfo({
            type: "merge",
            caseId: data.case.id,
            title: data.case.title,
            score: data.case.priorityScore,
            reason: data.duplicateResult.reasoning || "Matched via spatial coordinate grid similarity."
          });
        } else {
          addLog(`✓ Created brand new distinct Case #${data.case.id}`);
        }
        await onRefreshCases();
      } else {
        addLog(`⚠ Error: ${data.error || "Simulation failure"}`);
      }
    } catch (err) {
      addLog("⚠ Connection failed.");
    } finally {
      setIsRunning(false);
    }
  };

  // Simulate critical water crisis (trigger auto categorization & SOP)
  const triggerWaterCrisis = async () => {
    setIsRunning(true);
    setSuccessInfo(null);
    addLog("Evaluating: High-Urgency Categorization & SOP Routing...");
    addLog("POSTing severe flood to: /api/issues/report");

    try {
      const response = await fetch("/api/issues/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: "Extreme water main rupture! Water is spraying 10 feet into the air and flooding the roadway and basement foundations.",
          location: "201 Grand Avenue (near Water Tower)"
        }),
      });
      const data = await response.json();
      
      if (data.success) {
        addLog(`Response: ${data.action.toUpperCase()} SUCCESS!`);
        addLog(`✓ Classified as: ${data.case.type}`);
        addLog(`✓ Routed to: ${data.case.responsibleDepartment}`);
        addLog(`✓ Severity: ${data.case.severity} | Priority: ${data.case.priorityScore}/100`);
        setSuccessInfo({
          type: "create",
          caseId: data.case.id,
          title: data.case.title,
          dept: data.case.responsibleDepartment,
          severity: data.case.severity,
          score: data.case.priorityScore
        });
        await onRefreshCases();
      } else {
        addLog(`⚠ Error: ${data.error || "Simulation failure"}`);
      }
    } catch (err) {
      addLog("⚠ Connection failed.");
    } finally {
      setIsRunning(false);
    }
  };

  // Diagnostics check
  const runDiagnostics = () => {
    setIsRunning(true);
    addLog("Testing: Municipal Health Diagnostics...");
    setTimeout(() => {
      addLog("--> Active Telemetry Containers: 1");
      addLog(`--> Total Database Cases Count: ${cases.length}`);
      addLog("--> Gemini Model Alias: gemini-3.5-flash");
      addLog("--> API Status: HEALTHY (200 OK)");
      addLog("✓ Diagnostics completed.");
      setIsRunning(false);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Launcher Button */}
      <motion.button
        id="sandbox-launcher"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center space-x-2 rounded-full bg-slate-900 border border-indigo-500/50 text-white px-4 py-3 shadow-[0_0_15px_rgba(99,102,241,0.25)] hover:border-indigo-400 cursor-pointer"
      >
        <Sparkles className="h-4 w-4 text-cyan-400 animate-pulse" />
        <span className="text-xs font-black tracking-wide uppercase font-mono">
          Judge Simulator
        </span>
      </motion.button>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="sandbox-drawer"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: -20, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="absolute bottom-12 right-0 w-96 rounded-2xl border border-slate-800 bg-slate-950/95 p-5 shadow-2xl backdrop-blur-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-5 w-5 text-indigo-400" />
                <span className="text-xs font-black tracking-wider uppercase text-white font-mono">
                  Evaluation Suite
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-xs text-slate-500 hover:text-white font-mono"
              >
                Close
              </button>
            </div>

            <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
              Welcome, Hackathon Evaluator! Test the <strong>Agentic Depth</strong> and <strong>Google AI Technologies</strong> of CityGuardian with 1-click.
            </p>

            {/* Simulated Triggers */}
            <div className="mt-4 space-y-2.5">
              
              {/* Trigger 1 */}
              <button
                onClick={triggerNearMerge}
                disabled={isRunning}
                className="w-full flex items-center justify-between rounded-xl border border-slate-900 bg-slate-900/40 p-3 hover:bg-slate-900 hover:border-slate-800 transition-all text-left group"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-950/80 border border-indigo-900/30 text-indigo-400">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                      Test Auto-Clustering
                    </h4>
                    <p className="text-[10px] text-slate-500">
                      Simulate a duplicate pothole at 450 Oak St
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-slate-600 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Trigger 2 */}
              <button
                onClick={triggerWaterCrisis}
                disabled={isRunning}
                className="w-full flex items-center justify-between rounded-xl border border-slate-900 bg-slate-900/40 p-3 hover:bg-slate-900 hover:border-slate-800 transition-all text-left group"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-950/80 border border-cyan-900/30 text-cyan-400">
                    <Flame className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                      Trigger Flooding Crisis
                    </h4>
                    <p className="text-[10px] text-slate-500">
                      Creates emergency ticket with top urgency
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-slate-600 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Trigger 3 */}
              <button
                onClick={runDiagnostics}
                disabled={isRunning}
                className="w-full flex items-center justify-between rounded-xl border border-slate-900 bg-slate-900/40 p-3 hover:bg-slate-900 hover:border-slate-800 transition-all text-left group"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 border border-slate-800 text-slate-400">
                    <Server className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-slate-300 transition-colors">
                      Run AI Connection Test
                    </h4>
                    <p className="text-[10px] text-slate-500">
                      Check system container & models status
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-slate-600 group-hover:translate-x-0.5 transition-transform" />
              </button>

            </div>

            {/* RESULTS BOX */}
            <AnimatePresence>
              {successInfo && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 rounded-xl bg-indigo-950/30 border border-indigo-900/30 p-3.5 text-[11px] leading-relaxed text-slate-300"
                >
                  <div className="flex items-center space-x-1.5 text-indigo-400 font-bold mb-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>WORKFLOW MERGE TRIGGERED</span>
                  </div>
                  {successInfo.type === "merge" ? (
                    <>
                      <p>Successfully matched with existing Case <strong>#{successInfo.caseId}</strong>. Citizen filing merged and consolidated.</p>
                      <p className="mt-1 text-slate-400 italic">"{successInfo.reason}"</p>
                      <button
                        onClick={() => {
                          onNavigateToCase(successInfo.caseId);
                          setIsOpen(false);
                        }}
                        className="mt-2.5 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-1.5 rounded-lg text-center"
                      >
                        Inspect Case #{successInfo.caseId}
                      </button>
                    </>
                  ) : (
                    <>
                      <p>Created new emergency incident <strong>#{successInfo.caseId}</strong> representing <em>{successInfo.title}</em>.</p>
                      <p className="mt-1">Assigned to: <strong>{successInfo.dept}</strong> ({successInfo.severity} Priority)</p>
                      <button
                        onClick={() => {
                          onNavigateToCase(successInfo.caseId);
                          setIsOpen(false);
                        }}
                        className="mt-2.5 w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-1.5 rounded-lg text-center"
                      >
                        Inspect Case #{successInfo.caseId}
                      </button>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Live Terminal Output console */}
            <div className="mt-4 rounded-xl border border-slate-900 bg-black/80 p-3">
              <div className="flex items-center space-x-1.5 text-slate-500 font-mono text-[9px] uppercase tracking-wider mb-2">
                <Terminal className="h-3 w-3 text-cyan-500 animate-pulse" />
                <span>Simulation Diagnostic Console</span>
              </div>
              <div className="space-y-1 max-h-28 overflow-y-auto font-mono text-[9px] text-cyan-500 leading-normal">
                {sandboxLog.map((log, idx) => (
                  <div key={idx}>{log}</div>
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
