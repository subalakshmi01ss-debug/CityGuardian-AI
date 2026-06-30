/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Search, Filter, AlertCircle, Shield, CheckCircle2, RefreshCw, BarChart2, Users, FileText, MapPin, Activity } from "lucide-react";
import { IssueCase, IssueType, IssueStatus } from "../types";

interface DashboardProps {
  cases: IssueCase[];
  onSelectCase: (caseId: number) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function Dashboard({ cases, onSelectCase, onRefresh, isRefreshing }: DashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Compute stats
  const totalReports = cases.reduce((acc, c) => acc + c.citizenCount, 0);
  const openCases = cases.filter(c => c.status !== "Resolved");
  const openCount = openCases.length;
  const resolvedCount = cases.filter(c => c.status === "Resolved").length;
  const criticalCount = cases.filter(c => c.severity === "Critical" && c.status !== "Resolved").length;
  const mergedCount = totalReports - cases.length;

  // Filter cases
  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(c.id).includes(searchTerm);
    
    const matchesType = typeFilter === "All" || c.type === typeFilter;
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  // Analytics helper - group by category
  const categories: IssueType[] = [
    "Pothole",
    "Water Leakage",
    "Garbage Dumping",
    "Broken Streetlight",
    "Road Damage",
    "Illegal Dumping",
    "Public Infrastructure Damage"
  ];

  const categoryData = categories.map(cat => {
    const catCases = cases.filter(c => c.type === cat);
    const count = catCases.length;
    const reports = catCases.reduce((acc, c) => acc + c.citizenCount, 0);
    return { name: cat, count, reports };
  }).filter(item => item.count > 0 || item.reports > 0);

  // Severity metrics for Bento visualization
  const severityLevels = ["Critical", "High", "Medium", "Low"];
  const severityCount = severityLevels.map(level => {
    const count = cases.filter(c => c.severity === level && c.status !== "Resolved").length;
    return { name: level, count };
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      
      {/* HEADER ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-900 pb-6 mb-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white" id="dashboard-title">
            Autonomous Resolution Command
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Real-time telemetry and diagnostic dispatch systems for municipal coordination.
          </p>
        </div>
        
        {/* Refresh button to simulate active telemetry pull */}
        <button
          id="btn-refresh"
          onClick={onRefresh}
          className="mt-4 md:mt-0 flex items-center justify-center space-x-1.5 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:text-white"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-cyan-400 ${isRefreshing ? "animate-spin" : ""}`} />
          <span>Synchronize Telemetry</span>
        </button>
      </div>

      {/* STAT CARDS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" id="stats-grid">
        
        {/* Stat 1 */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">Active Pipeline</span>
            <Activity className="h-5 w-5 text-cyan-400 animate-pulse" />
          </div>
          <p className="mt-4 text-3xl font-black text-white">{openCount}</p>
          <span className="mt-1 block text-xs text-slate-500 font-mono">Unresolved Open Cases</span>
        </div>

        {/* Stat 2 */}
        <div className="rounded-xl border border-red-950 bg-red-950/20 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-rose-400">Critical Priority</span>
            <AlertCircle className="h-5 w-5 text-rose-400" />
          </div>
          <p className="mt-4 text-3xl font-black text-rose-400">{criticalCount}</p>
          <span className="mt-1 block text-xs text-slate-500 font-mono">Severe Emergency Hazards</span>
        </div>

        {/* Stat 3 */}
        <div className="rounded-xl border border-emerald-950 bg-emerald-950/20 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">Remediation Rate</span>
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          </div>
          <p className="mt-4 text-3xl font-black text-emerald-400">
            {cases.length > 0 ? Math.round((resolvedCount / cases.length) * 100) : 0}%
          </p>
          <span className="mt-1 block text-xs text-slate-500 font-mono">{resolvedCount} of {cases.length} Resolved</span>
        </div>

        {/* Stat 4 */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-indigo-400">Duplicate Clusters</span>
            <Users className="h-5 w-5 text-indigo-400" />
          </div>
          <p className="mt-4 text-3xl font-black text-indigo-400">+{mergedCount}</p>
          <span className="mt-1 block text-xs text-slate-500 font-mono">Redundant Filings Avoided</span>
        </div>

      </div>

      {/* CUSTOM HIGH-END BENTO-GRID CHARTS */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2" id="dashboard-charts-grid">
        
        {/* Category Weight Chart */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <h3 className="text-sm font-bold text-slate-300 flex items-center space-x-2">
              <BarChart2 className="h-4 w-4 text-cyan-400" />
              <span>Issue Categories & Community Reporting Densities</span>
            </h3>
            <span className="text-[10px] font-mono text-slate-500">Live Weights</span>
          </div>

          <div className="mt-6 space-y-4">
            {categoryData.map((data, idx) => {
              const maxReports = Math.max(...categoryData.map(d => d.reports), 1);
              const percent = Math.min(100, Math.round((data.reports / maxReports) * 100));

              return (
                <div key={idx} className="space-y-1.5" id={`category-bar-${idx}`}>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300 font-semibold">{data.name}</span>
                    <span className="text-slate-400">
                      {data.count} <span className="text-[10px] text-slate-600">cases</span> / {data.reports} <span className="text-[10px] text-slate-600">reports</span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-950">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.8, delay: idx * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Severity splits donut representation */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-6 backdrop-blur-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <h3 className="text-sm font-bold text-slate-300 flex items-center space-x-2">
                <Shield className="h-4 w-4 text-rose-400" />
                <span>Active Severity Matrix (Unresolved)</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-500">SOP Urgency</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {severityCount.map((level, idx) => {
                const totalActive = openCount || 1;
                const ratio = Math.round((level.count / totalActive) * 100);

                return (
                  <div key={idx} className="rounded-lg border border-slate-900 bg-slate-950/40 p-4 relative overflow-hidden" id={`severity-split-${idx}`}>
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                      level.name === "Critical" ? "text-rose-400" :
                      level.name === "High" ? "text-amber-400" :
                      level.name === "Medium" ? "text-cyan-400" : "text-slate-400"
                    }`}>
                      {level.name}
                    </span>
                    <div className="mt-2 flex items-baseline space-x-2">
                      <span className="text-2xl font-black text-white">{level.count}</span>
                      <span className="text-[10px] text-slate-500 font-mono">({ratio}%)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 border-t border-slate-900 pt-4 text-center text-[11px] text-slate-500 font-mono">
            Autonomous verification agent escalates any critical severity ticket within 15 mins.
          </div>
        </div>

      </div>

      {/* FILTER & SEARCH */}
      <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900/10 p-5 backdrop-blur-sm" id="search-filter-controls">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-slate-500" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search database by Case ID, address, keywords..."
              className="block w-full rounded-xl border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              id="dashboard-search-input"
            />
          </div>

          {/* Filters Selectors */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Category selection */}
            <div className="flex items-center space-x-1.5 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-1.5 text-xs font-semibold text-slate-400">
              <Filter className="h-3.5 w-3.5 text-cyan-400" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="bg-transparent text-slate-300 focus:outline-none cursor-pointer"
                id="select-type-filter"
              >
                <option value="All">All Types</option>
                <option value="Pothole">Pothole</option>
                <option value="Water Leakage">Water Leakage</option>
                <option value="Garbage Dumping">Garbage Dumping</option>
                <option value="Broken Streetlight">Broken Streetlight</option>
                <option value="Road Damage">Road Damage</option>
                <option value="Illegal Dumping">Illegal Dumping</option>
                <option value="Public Infrastructure Damage">Public Infrastructure</option>
              </select>
            </div>

            {/* Status selection */}
            <div className="flex items-center space-x-1.5 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-1.5 text-xs font-semibold text-slate-400">
              <Filter className="h-3.5 w-3.5 text-indigo-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-slate-300 focus:outline-none cursor-pointer"
                id="select-status-filter"
              >
                <option value="All">All Statuses</option>
                <option value="Reported">Reported</option>
                <option value="Verified">Verified</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>

        </div>
      </div>

      {/* CASES DATAGRID */}
      <div className="mt-8">
        {filteredCases.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/20 py-12 text-center" id="empty-search-state">
            <AlertCircle className="mx-auto h-8 w-8 text-slate-600" />
            <h4 className="mt-4 text-base font-bold text-white">No matches found</h4>
            <p className="mt-1 text-xs text-slate-500">Adjust filters or refine the query coordinates.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" id="cases-grid">
            {filteredCases.map((c, idx) => {
              return (
                <motion.div
                  key={c.id}
                  id={`case-card-${c.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
                  className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-slate-900/20 overflow-hidden hover:border-slate-700/80 transition-all hover:shadow-lg hover:shadow-indigo-500/5 group"
                >
                  {/* Visual Header Thumbnail */}
                  <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
                    <img
                      src={c.imageUrl || "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&q=80&w=800"}
                      alt={c.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                      <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold uppercase tracking-wider shadow-sm font-mono ${
                        c.status === "Resolved" ? "bg-emerald-950 text-emerald-400 border border-emerald-800/30" :
                        c.status === "In Progress" ? "bg-amber-950 text-amber-400 border border-amber-800/30" :
                        c.status === "Assigned" ? "bg-indigo-950 text-indigo-400 border border-indigo-800/30" :
                        c.status === "Verified" ? "bg-cyan-950 text-cyan-400 border border-cyan-800/30" :
                        "bg-slate-950 text-slate-400 border border-slate-800"
                      }`}>
                        {c.status}
                      </span>
                    </div>

                    {/* Case ID Overlay */}
                    <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-lg px-2.5 py-1 text-[10px] font-mono tracking-wider font-bold text-slate-300">
                      CASE #{c.id}
                    </div>
                  </div>

                  {/* Details block */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-400">
                        <span>{c.type}</span>
                        <span>CONF: {Math.round(c.confidence * 100)}%</span>
                      </div>
                      
                      <h3 className="mt-2 text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                        {c.title}
                      </h3>
                      
                      <p className="mt-1.5 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {c.description}
                      </p>

                      <div className="mt-4 flex items-center space-x-1.5 text-[11px] text-slate-500 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                        <span className="line-clamp-1">{c.location}</span>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-900">
                      {/* Priority rating bar */}
                      {c.status !== "Resolved" ? (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                            <span>REDI PRIORITY METRIC</span>
                            <span className={
                              c.priorityScore > 80 ? "text-rose-400" :
                              c.priorityScore > 60 ? "text-amber-400" : "text-cyan-400"
                            }>{c.priorityScore}/100</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-slate-950 overflow-hidden">
                            <div
                              style={{ width: `${c.priorityScore}%` }}
                              className={`h-full rounded-full ${
                                c.priorityScore > 80 ? "bg-rose-500" :
                                c.priorityScore > 60 ? "bg-amber-500" : "bg-cyan-500"
                              }`}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-1.5 text-emerald-400 text-xs font-mono">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Remediation fully completed</span>
                        </div>
                      )}

                      {/* Citizen Reports Count */}
                      <div className="mt-3.5 flex items-center justify-between text-[10px] font-mono text-slate-500">
                        <span>CLUSTER SIZE:</span>
                        <span className="text-white font-semibold">{c.citizenCount} citizen filings</span>
                      </div>

                      {/* Select button */}
                      <button
                        onClick={() => onSelectCase(c.id)}
                        className="mt-4 w-full flex items-center justify-center space-x-1.5 rounded-lg border border-slate-800 bg-slate-900/40 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-900 hover:text-white"
                        id={`btn-inspect-case-${c.id}`}
                      >
                        <FileText className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Inspect Case File</span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
