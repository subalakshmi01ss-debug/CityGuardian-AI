/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShieldAlert, BarChart3, PlusCircle, Home, Radio } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navbar({ currentTab, onTabChange }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          className="flex cursor-pointer items-center space-x-2.5" 
          onClick={() => onTabChange("home")}
          id="nav-logo"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-lg shadow-indigo-500/20">
            <ShieldAlert className="h-5 w-5 text-white" />
            <div className="absolute -top-0.5 -right-0.5 h-2 w-2 animate-ping rounded-full bg-emerald-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              CityGuardian<span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">AI</span>
            </h1>
            <p className="hidden text-[10px] font-mono tracking-wider text-slate-400 uppercase sm:block">
              Autonomous Civic Resolution Agent
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2">
          <button
            id="nav-tab-home"
            onClick={() => onTabChange("home")}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all sm:text-sm ${
              currentTab === "home"
                ? "bg-slate-800/80 text-cyan-400 shadow-sm"
                : "text-slate-400 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <Home className="h-4 w-4" />
            <span className="hidden md:inline">Home</span>
          </button>

          <button
            id="nav-tab-dashboard"
            onClick={() => onTabChange("dashboard")}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all sm:text-sm ${
              currentTab === "dashboard" || currentTab === "details"
                ? "bg-slate-800/80 text-cyan-400 shadow-sm"
                : "text-slate-400 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <BarChart3 className="h-4 w-4" />
            <span>Dashboard</span>
          </button>

          <button
            id="nav-tab-report"
            onClick={() => onTabChange("report")}
            className={`flex items-center space-x-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/10 transition-all hover:brightness-110 sm:px-4 sm:text-sm`}
          >
            <PlusCircle className="h-4 w-4" />
            <span>Report Issue</span>
          </button>
        </nav>

        {/* System Online Badge */}
        <div className="hidden items-center space-x-2 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 md:flex">
          <Radio className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-semibold tracking-wider text-emerald-400 uppercase">
            Agent Core Active
          </span>
        </div>

      </div>
    </header>
  );
}
