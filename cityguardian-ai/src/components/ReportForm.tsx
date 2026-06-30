/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Camera, Upload, MapPin, Send, RotateCcw, AlertTriangle, ShieldCheck, Check, Search, FileText } from "lucide-react";

interface ReportFormProps {
  onSubmitReport: (data: { image?: string; description: string; location: string }) => Promise<any>;
  onNavigateToCase: (caseId: number) => void;
}

export default function ReportForm({ onSubmitReport, onNavigateToCase }: ReportFormProps) {
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  // Camera state
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Loading animation state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const loadingStages = [
    { label: "Analyzing image dimensions and pixel artifacts...", icon: "🔍" },
    { label: "Assessing civic severity and risk parameters...", icon: "⚠️" },
    { label: "Searching surrounding coordinates for active cases...", icon: "📡" },
    { label: "Resolving duplicate criteria and matching history...", icon: "⚖️" },
    { label: "Generating formal municipal grievance document...", icon: "📝" }
  ];

  // Handle loading stages sequence
  useEffect(() => {
    let interval: any;
    if (isSubmitting && !analysisResult) {
      interval = setInterval(() => {
        setLoadingStage((prev) => {
          if (prev < loadingStages.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 1800);
    }
    return () => clearInterval(interval);
  }, [isSubmitting, analysisResult]);

  // Quick fill buttons to make hackathon testing extremely fast!
  const quickTestCases = [
    {
      label: "Oak St Pothole",
      desc: "There is a massive, hazardous pothole on Oak street that needs filling. It's causing cars to swerve.",
      loc: "450 Oak St"
    },
    {
      label: "Pine Blvd Flood",
      desc: "Water is bubbling up rapidly from the concrete near the library. Major leak, sidewalk is starting to buckle.",
      loc: "122 Pine Boulevard"
    },
    {
      label: "New Waste Dump",
      desc: "Illegal garbage dumping found! Several tires and massive garbage bags left by the industrial road.",
      loc: "320 River Road"
    },
    {
      label: "Broken Light",
      desc: "The street light is completely black here, making the crosswalk dangerous at night.",
      loc: "910 Maple Lane"
    }
  ];

  // Camera methods
  const startCamera = async () => {
    try {
      setCameraActive(true);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera access failed:", err);
      alert("Could not access camera. Please upload an image instead.");
      setCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg");
        setImage(dataUrl);
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setCameraActive(false);
  };

  // Drag and drop image handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setImage(event.target.result as string);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !location) {
      alert("Please provide both a description and location.");
      return;
    }

    setIsSubmitting(true);
    setLoadingStage(0);
    setAnalysisResult(null);

    try {
      const res = await onSubmitReport({
        image: image || undefined,
        description,
        location
      });
      setAnalysisResult(res);
    } catch (err) {
      console.error(err);
      alert("An error occurred during AI analysis. Please try again.");
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setDescription("");
    setLocation("");
    setIsSubmitting(false);
    setLoadingStage(0);
    setAnalysisResult(null);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl" id="report-title">
          Citizen Grievance Portal
        </h2>
        <p className="mt-2 text-sm text-slate-400 sm:text-base">
          Submit evidence. Our autonomous engine immediately conducts computer vision validation and coordinates duplication checking.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isSubmitting ? (
          <motion.div
            key="report-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 shadow-xl backdrop-blur-md sm:p-8"
          >
            {/* Quick Presets Section */}
            <div className="mb-8" id="quick-presets">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
                ⚡ Hackathon Tester Presets (Quick Fill)
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {quickTestCases.map((tc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    id={`preset-${idx}`}
                    onClick={() => {
                      setDescription(tc.desc);
                      setLocation(tc.loc);
                    }}
                    className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all hover:border-cyan-500/50 hover:bg-slate-900 hover:text-cyan-400"
                  >
                    {tc.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" id="report-main-form">
              {/* IMAGE INPUT FIELD */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Visual Evidence (Image File or Live Camera)
                </label>
                
                {/* Camera Container or DragDrop Container */}
                <div className="mt-3">
                  {cameraActive ? (
                    <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950" id="camera-stream-container">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="h-64 w-full object-cover"
                      />
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-3">
                        <button
                          type="button"
                          onClick={capturePhoto}
                          className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-600"
                          id="btn-capture"
                        >
                          Capture Snapshot
                        </button>
                        <button
                          type="button"
                          onClick={stopCamera}
                          className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-slate-700"
                          id="btn-close-camera"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : image ? (
                    <div className="relative rounded-xl border border-slate-800 bg-slate-950 p-2" id="image-preview-container">
                      <img
                        src={image}
                        alt="Civic issue evidence preview"
                        className="h-64 w-full rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setImage(null)}
                        className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/90 text-slate-400 shadow-md transition-colors hover:text-white"
                        id="btn-remove-photo"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`flex h-44 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all ${
                        isDragging
                          ? "border-cyan-500 bg-cyan-950/20"
                          : "border-slate-800 bg-slate-950/40 hover:border-slate-700 hover:bg-slate-950/80"
                      }`}
                      id="upload-dropzone"
                    >
                      <Upload className="h-8 w-8 text-slate-500" />
                      <p className="mt-3 text-xs font-medium text-slate-300">
                        Drag and drop image here, or{" "}
                        <span className="text-cyan-400 underline">browse computer</span>
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        PNG, JPG, JPEG up to 10MB
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </div>
                  )}
                </div>

                {/* Optional Activate Camera Button */}
                {!cameraActive && !image && (
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={startCamera}
                      className="inline-flex items-center space-x-1.5 rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-500/30 hover:text-cyan-400"
                      id="btn-activate-camera"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      <span>Use Mobile/Web Camera</span>
                    </button>
                  </div>
                )}
              </div>

              {/* LOCATION FIELD */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Defect Location Address
                </label>
                <div className="relative mt-2 rounded-xl shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <MapPin className="h-4 w-4 text-slate-500" />
                  </div>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. 455 Oak Street near Grand Ave intersection"
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950/60 py-3 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/50"
                    id="input-location"
                  />
                </div>
              </div>

              {/* DESCRIPTION FIELD */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Problem Description
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue. Include dimensions, public risks, or unique landmarks so our AI model can cross-reference databases..."
                  className="mt-2 block w-full rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-white placeholder-slate-500 focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/50"
                  id="input-description"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="flex w-full items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/15 hover:brightness-110"
                id="btn-submit-report"
              >
                <Send className="h-4 w-4" />
                <span>Transmit to Autonomous Decision Agent</span>
              </button>
            </form>
          </motion.div>
        ) : (
          /* MULTI-STAGE AI LOADING SCREEN */
          <motion.div
            key="loading-screen"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -15 }}
            className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-center shadow-2xl backdrop-blur-md sm:p-12"
          >
            {!analysisResult ? (
              <div id="ai-loading-sequence">
                {/* Hologram Pulse Indicator */}
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                  <div className="absolute inset-0 animate-ping rounded-full bg-cyan-500/20" />
                  <div className="absolute inset-2 animate-pulse rounded-full bg-indigo-500/30" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-md">
                    <Search className="h-7 w-7 text-white animate-spin-slow" />
                  </div>
                </div>

                <h3 className="mt-8 text-xl font-bold text-white sm:text-2xl">
                  Executing Autonomous Diagnostic
                </h3>
                <p className="mx-auto mt-2 max-w-md text-xs text-slate-400">
                  Processing metadata and conducting neural analysis on spatial databases. Please stand by.
                </p>

                {/* Progressive Checklist Display */}
                <div className="mx-auto mt-8 max-w-md space-y-4 text-left border-t border-slate-800/80 pt-6">
                  {loadingStages.map((stage, idx) => {
                    const isActive = idx === loadingStage;
                    const isCompleted = idx < loadingStage;

                    return (
                      <div
                        key={idx}
                        className={`flex items-center space-x-3 text-sm transition-all duration-300 ${
                          isActive
                            ? "text-cyan-400 font-semibold translate-x-1"
                            : isCompleted
                            ? "text-emerald-400"
                            : "text-slate-600"
                        }`}
                        id={`loading-step-${idx}`}
                      >
                        <span className="text-base">
                          {isCompleted ? "✓" : stage.icon}
                        </span>
                        <span>{stage.label}</span>
                        {isActive && (
                          <div className="h-1.5 w-1.5 animate-ping rounded-full bg-cyan-400" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* REAL TIME DECISION DECISION CARD */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
                id="ai-decision-card"
              >
                {analysisResult.action === "merged" ? (
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-950 border border-indigo-700/40 text-indigo-400">
                    <ShieldCheck className="h-7 w-7" />
                  </div>
                ) : (
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-950 border border-emerald-700/40 text-emerald-400">
                    <Check className="h-7 w-7" />
                  </div>
                )}

                <div>
                  <h3 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                    {analysisResult.action === "merged"
                      ? "Existing Duplicate Resolved"
                      : "New Case Created"}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    {analysisResult.action === "merged"
                      ? `AUTONOMOUS ACTION: Complaint merged into Case #${analysisResult.case.id}`
                      : `AUTONOMOUS ACTION: Initiated Case #${analysisResult.case.id}`}
                  </p>
                </div>

                {/* Autonomous reasoning explanation block */}
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-left">
                  <div className="flex items-center space-x-2 border-b border-slate-900 pb-2.5">
                    <AlertTriangle className="h-4 w-4 text-cyan-400" />
                    <span className="font-mono text-xs font-bold text-slate-300">
                      Autonomous Audit reasoning log
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300 font-mono">
                    {analysisResult.case.decisionReasoning || "Duplicate analysis complete. The geographic coordinate overlays and physical parameters matched active system indices."}
                  </p>
                </div>

                {/* Quick Details of the Case */}
                <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-800 bg-slate-900/30 p-4 text-left text-xs font-mono">
                  <div>
                    <span className="text-slate-500 block">DESIGNATED PATH:</span>
                    <span className="text-white font-semibold">{analysisResult.case.responsibleDepartment}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">SEVERITY ASSIGNED:</span>
                    <span className={`font-semibold ${
                      analysisResult.case.severity === "Critical" ? "text-rose-400" : "text-amber-400"
                    }`}>
                      {analysisResult.case.severity}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">PRIORITY METRIC:</span>
                    <span className="text-cyan-400 font-semibold">{analysisResult.case.priorityScore}/100</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">CITIZEN COUNT:</span>
                    <span className="text-indigo-400 font-semibold">{analysisResult.case.citizenCount} reports</span>
                  </div>
                </div>

                {/* Navigation actions */}
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={() => onNavigateToCase(analysisResult.case.id)}
                    className="flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-xs font-semibold text-white shadow-md hover:brightness-110"
                    id="btn-goto-case"
                  >
                    <FileText className="h-4 w-4" />
                    <span>View Case File & Official Complaint</span>
                  </button>

                  <button
                    onClick={handleReset}
                    className="rounded-xl border border-slate-800 bg-slate-900/50 px-5 py-3 text-xs font-semibold text-slate-300 hover:text-white"
                    id="btn-submit-another"
                  >
                    File Another Report
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
