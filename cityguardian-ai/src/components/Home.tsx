/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Eye, Layers, FileText, CheckCircle2, ShieldAlert, ArrowRight, Zap, Users, ThumbsUp } from "lucide-react";
import { IssueCase } from "../types";

interface HomeProps {
  onNavigate: (tab: string) => void;
  cases: IssueCase[];
}

export default function Home({ onNavigate, cases }: HomeProps) {
  // Compute live statistics based on mock db state
  const totalReports = cases.reduce((acc, c) => acc + c.citizenCount, 0);
  const openCasesCount = cases.filter(c => c.status !== "Resolved").length;
  const resolvedCasesCount = cases.filter(c => c.status === "Resolved").length;
  const duplicateMerges = totalReports - cases.length;

  return (
    <div className="relative overflow-hidden bg-slate-950 px-4 pt-10 pb-16 sm:px-6 lg:px-8">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[1000px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />
      <div className="absolute top-[400px] -right-40 -z-10 h-[300px] w-[600px] rounded-full bg-cyan-500/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl">
        {/* HERO SECTION */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 rounded-full border border-indigo-500/30 bg-indigo-950/40 px-3 py-1 text-xs font-semibold text-indigo-300"
            id="hero-badge"
          >
            <Zap className="h-3.5 w-3.5 text-cyan-400" />
            <span>Autonomous Civic Remediation System</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
            id="hero-title"
          >
            CityGuardian <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-indigo-600 bg-clip-text text-transparent">AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base text-slate-400 sm:text-lg md:text-xl"
            id="hero-subtitle"
          >
            Transforming citizen complaints into intelligent community action. Our autonomous resolution agent validates hazards, clusters duplicates, and drafts official complaints for municipal dispatch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
            id="hero-actions"
          >
            <button
              id="home-btn-report"
              onClick={() => onNavigate("report")}
              className="group flex items-center space-x-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
            >
              <ShieldAlert className="h-4 w-4" />
              <span>Report Civic Issue</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              id="home-btn-dashboard"
              onClick={() => onNavigate("dashboard")}
              className="flex items-center space-x-2 rounded-xl border border-slate-800 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-all hover:-translate-y-0.5 hover:bg-slate-900 hover:text-white active:translate-y-0"
            >
              <span>View Agent Dashboard</span>
            </button>
          </motion.div>
        </div>

        {/* STATISTICS DOCK */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-sm sm:p-8"
          id="stats-dock"
        >
          <div className="grid grid-cols-2 gap-y-8 gap-x-4 text-center sm:grid-cols-4">
            <div className="relative border-r border-slate-800/80 last:border-0 pr-2">
              <p className="text-3xl font-extrabold text-white sm:text-4xl">{totalReports}</p>
              <p className="mt-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">Citizen Complaints</p>
            </div>
            <div className="relative border-r border-slate-800/80 last:border-0 pr-2">
              <p className="text-3xl font-extrabold text-cyan-400 sm:text-4xl">{openCasesCount}</p>
              <p className="mt-2 text-xs font-semibold tracking-wider text-slate-400 uppercase font-mono">Active Cases</p>
            </div>
            <div className="relative border-r border-slate-800/80 last:border-0 pr-2">
              <p className="text-3xl font-extrabold text-indigo-400 sm:text-4xl">+{duplicateMerges}</p>
              <p className="mt-2 text-xs font-semibold tracking-wider text-slate-400 uppercase font-mono">Duplicates Merged</p>
            </div>
            <div className="relative last:border-0">
              <p className="text-3xl font-extrabold text-emerald-400 sm:text-4xl">{resolvedCasesCount}</p>
              <p className="mt-2 text-xs font-semibold tracking-wider text-slate-400 uppercase font-mono">Issues Resolved</p>
            </div>
          </div>
        </motion.div>

        {/* CORE FEATURES */}
        <div className="mt-24 sm:mt-32">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white sm:text-4xl">
              Engineered for Public Resolution
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-400 sm:text-base">
              Traditional city hotlines are flooded with unverified, duplicate claims. CityGuardian AI operates as an autonomous civic agent to clean up the noise and trigger repairs.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4" id="features-grid">
            
            {/* Feature 1 */}
            <div className="group relative rounded-2xl border border-slate-800 bg-slate-900/30 p-6 transition-all hover:border-slate-700 hover:bg-slate-900/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-950/60 border border-cyan-800/30 text-cyan-400">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                AI Vision Analysis
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Dissects citizen photographs of potholes, floods, or waste with extreme model precision, scoring dimensional severity and emergency risk.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative rounded-2xl border border-slate-800 bg-slate-900/30 p-6 transition-all hover:border-slate-700 hover:bg-slate-900/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-950/60 border border-indigo-800/30 text-indigo-400">
                <Layers className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                Duplicate Detection
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Compares spatial proximity and descriptive semantic vectors to seamlessly merge redundant reports, amplifying collective community voice.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative rounded-2xl border border-slate-800 bg-slate-900/30 p-6 transition-all hover:border-slate-700 hover:bg-slate-900/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-950/60 border border-pink-800/30 text-pink-400">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-white group-hover:text-pink-300 transition-colors">
                Complaint Generator
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Drafts formal legalistic municipal complaints containing high-density data, available for immediate download by authorized citizens.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group relative rounded-2xl border border-slate-800 bg-slate-900/30 p-6 transition-all hover:border-slate-700 hover:bg-slate-900/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-950/60 border border-emerald-800/30 text-emerald-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                Resolution Tracking
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Monitors active repair workflows step-by-step from reporting to verified resolution, establishing accountability inside local governance.
              </p>
            </div>

          </div>
        </div>

        {/* COMMUNITY ACCREDITATION */}
        <div className="mt-28 rounded-2xl border border-slate-800 bg-gradient-to-tr from-slate-900 to-slate-950 p-8 sm:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center space-x-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/40 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-cyan-400">
                Impact Focus
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Empowering Municipal Coordination
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                CityGuardian AI bridges the gap between chaotic public feedback and structured municipal pipelines. By packing high-density structured analysis directly into departmental standard operating procedures (SOPs), we cut median administrative response latency by 70%.
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-300">
                <div className="flex items-center space-x-1.5">
                  <Users className="h-4 w-4 text-cyan-400" />
                  <span>Community-Driven Action</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <ThumbsUp className="h-4 w-4 text-indigo-400" />
                  <span>Total Transparency</span>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-6">
              <div className="absolute top-0 right-0 p-3 font-mono text-[9px] text-slate-600">
                Telemetry Log [06.30]
              </div>
              <h3 className="font-mono text-xs font-bold text-slate-300">
                &gt; SYSTEM_AUTONOMOUS_RESOLVE_STREAM
              </h3>
              <div className="mt-4 space-y-3 font-mono text-[11px] leading-relaxed text-slate-400">
                <p className="text-cyan-400">[08:30] DETECTED: Water Main Leak at 120 Pine Blvd.</p>
                <p className="text-slate-500">[08:31] SEARCHING: 3 nearby cases...</p>
                <p className="text-indigo-400">[08:32] MERGE: Added 3 secondary reports. Raised Priority score to 94.</p>
                <p className="text-slate-400">[08:33] COMPILING COMPLAINT: Targeting Water Resources & Sanitation.</p>
                <p className="text-emerald-400">[09:00] DISPATCHED: Autonomous ticket assigned to Emergency Crew A.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="mx-auto mt-24 max-w-7xl border-t border-slate-900 pt-8 text-center text-xs text-slate-500">
        <p>© 2026 CityGuardian AI. Participating in Municipal Hackathon National Finals.</p>
      </footer>
    </div>
  );
}
