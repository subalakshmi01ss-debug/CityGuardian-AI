/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import ReportForm from "./components/ReportForm";
import IssueDetails from "./components/IssueDetails";
import JudgesSandbox from "./components/JudgesSandbox";
import { IssueCase } from "./types";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [selectedCaseId, setSelectedCaseId] = useState<number | null>(null);
  const [cases, setCases] = useState<IssueCase[]>([]);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Fetch initial case list from the Express backend
  const fetchCases = async () => {
    try {
      const response = await fetch("/api/issues");
      const data = await response.json();
      if (data.success) {
        setCases(data.cases);
      }
    } catch (error) {
      console.error("Error fetching cases:", error);
    }
  };

  useEffect(() => {
    fetchCases();
  }, []);

  // Synchronize telemetry with simulated animation delay
  const handleRefreshTelemetry = async () => {
    setIsRefreshing(true);
    // Artificially delay for 800ms for premium fluid UX sensation
    await new Promise((resolve) => setTimeout(resolve, 800));
    await fetchCases();
    setIsRefreshing(false);
  };

  // Submit new citizen report
  const handleSubmitReport = async (reportData: { image?: string; description: string; location: string }) => {
    try {
      const response = await fetch("/api/issues/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportData),
      });
      const data = await response.json();
      if (data.success) {
        // Refresh cases from database
        await fetchCases();
        return data;
      } else {
        throw new Error(data.error || "Report failed");
      }
    } catch (error) {
      console.error("Error submitting report:", error);
      throw error;
    }
  };

  // Advance case workflow stage
  const handleAdvanceProgress = async (caseId: number) => {
    try {
      const response = await fetch(`/api/issues/${caseId}/progress`, {
        method: "POST",
      });
      const data = await response.json();
      if (data.success) {
        await fetchCases();
      } else {
        alert(data.error || "Failed to advance workflow");
      }
    } catch (error) {
      console.error("Error advancing progress:", error);
    }
  };

  // Force resolve case
  const handleResolveImmediately = async (caseId: number) => {
    try {
      const response = await fetch(`/api/issues/${caseId}/resolve`, {
        method: "POST",
      });
      const data = await response.json();
      if (data.success) {
        await fetchCases();
      } else {
        alert(data.error || "Failed to resolve");
      }
    } catch (error) {
      console.error("Error resolving case:", error);
    }
  };

  // Co-sign a complaint
  const handleCosign = async (caseId: number, name: string): Promise<boolean> => {
    try {
      const response = await fetch(`/api/issues/${caseId}/cosign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await response.json();
      if (data.success) {
        await fetchCases();
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error co-signing case:", error);
      return false;
    }
  };

  // Select a specific case to view details
  const handleSelectCase = (caseId: number) => {
    setSelectedCaseId(caseId);
    setCurrentTab("details");
  };

  const selectedCase = cases.find((c) => c.id === selectedCaseId);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-cyan-500/30 selection:text-cyan-300">
      
      {/* GLOBAL NAVBAR */}
      <Navbar currentTab={currentTab} onTabChange={(tab) => {
        setCurrentTab(tab);
        setSelectedCaseId(null);
      }} />

      {/* CORE ROUTING AND VIEWS */}
      <main className="flex-grow">
        {currentTab === "home" && (
          <Home
            onNavigate={(tab) => setCurrentTab(tab)}
            cases={cases}
          />
        )}

        {currentTab === "report" && (
          <ReportForm
            onSubmitReport={handleSubmitReport}
            onNavigateToCase={handleSelectCase}
          />
        )}

        {currentTab === "dashboard" && (
          <Dashboard
            cases={cases}
            onSelectCase={handleSelectCase}
            onRefresh={handleRefreshTelemetry}
            isRefreshing={isRefreshing}
          />
        )}

        {currentTab === "details" && selectedCase ? (
          <IssueDetails
            issue={selectedCase}
            onBack={() => {
              setCurrentTab("dashboard");
              setSelectedCaseId(null);
            }}
            onAdvanceProgress={handleAdvanceProgress}
            onResolveImmediately={handleResolveImmediately}
            onCosign={handleCosign}
          />
        ) : currentTab === "details" ? (
          /* Fallback if details tab accessed without loaded case */
          <div className="flex flex-col items-center justify-center h-96">
            <p className="text-slate-400 font-mono">No case currently selected.</p>
            <button
              onClick={() => setCurrentTab("dashboard")}
              className="mt-4 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white"
            >
              Go to Dashboard
            </button>
          </div>
        ) : null}
      </main>

      {/* FLOATING JUDGE SIMULATOR */}
      <JudgesSandbox
        onRefreshCases={fetchCases}
        onNavigateToCase={handleSelectCase}
        cases={cases}
      />

    </div>
  );
}
