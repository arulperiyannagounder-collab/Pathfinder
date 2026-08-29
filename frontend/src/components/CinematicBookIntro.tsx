"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { PathFinderLogo } from "@/components/ui/PathFinderLogo";

export interface CinematicBookIntroProps {
  onComplete: () => void;
  onLoginDemo?: (personaName?: string) => void;
}

export default function CinematicBookIntro({ onComplete }: CinematicBookIntroProps) {
  // States: "closed" -> "opening" -> "flashing" -> "complete"
  const [stage, setStage] = useState<"closed" | "opening" | "flashing" | "complete">("closed");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // 1. Initial 0.8s hold on closed vintage leather book
    timerRef.current = setTimeout(() => {
      // 2. Front cover swings open
      setStage("opening");

      // 3. After cover fully opens, trigger the radiant cinematic light flash (1.1s)
      timerRef.current = setTimeout(() => {
        setStage("flashing");

        // 4. At the peak of the light flash, seamlessly transition to the login page (0.35s)
        timerRef.current = setTimeout(() => {
          setStage("complete");
          onComplete();
        }, 380);
      }, 1200);
    }, 800);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [onComplete]);

  // Click on book or skip button to warp immediately
  const handleImmediateWarp = () => {
    setStage("flashing");
    setTimeout(() => {
      setStage("complete");
      onComplete();
    }, 250);
  };

  const isCoverOpen = stage === "opening" || stage === "flashing" || stage === "complete";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020704] text-slate-100 select-none overflow-hidden font-sans">
      
      {/* 🌌 Atmospheric Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-emerald-950/30 blur-[150px]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-gradient-to-b from-amber-500/15 via-emerald-600/5 to-transparent blur-[110px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#010403] via-transparent to-[#010403]/90" />
      </div>

      {/* 🧭 Top Bar: Brand & Skip Button */}
      <header className="absolute top-0 left-0 right-0 p-5 sm:p-7 flex items-center justify-between z-40 pointer-events-auto">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-slate-900/90 border border-emerald-500/40 flex items-center justify-center p-1 shadow-lg">
            <PathFinderLogo size={28} variant="emerald" />
          </div>
          <div className="flex flex-col text-left leading-none">
            <span className="font-extrabold text-sm tracking-widest text-emerald-400 font-mono">
              PATHFINDER
            </span>
            <span className="text-[10px] text-slate-400 font-sans mt-0.5">
              Knowledge & Career Engine
            </span>
          </div>
        </div>

        <button
          onClick={handleImmediateWarp}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-slate-200 transition shadow-xl cursor-pointer group"
        >
          <span>Skip to Login</span>
          <ArrowRight className="h-3.5 w-3.5 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </header>

      {/* ========================================================================= */}
      {/* 📖 DEAD-CENTER 3D STAGE */}
      {/* ========================================================================= */}
      <main
        className="relative w-full max-w-4xl h-[560px] sm:h-[640px] flex items-center justify-center z-30"
        style={{ perspective: 2000 }}
      >
        
        {/* Book Wrapper */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={
            stage === "flashing"
              ? {
                  scale: 1.15,
                  opacity: 0.9,
                  transition: { duration: 0.4, ease: "easeIn" },
                }
              : isCoverOpen
              ? {
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  x: 75, // Centering offset compensation on open
                  rotateX: 0,
                  rotateY: 0,
                }
              : {
                  scale: 1,
                  opacity: 1,
                  y: 0,
                  x: 0,
                  rotateX: 4,
                  rotateY: -4,
                }
          }
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-[340px] sm:w-[410px] h-[500px] sm:h-[580px] cursor-pointer"
          onClick={handleImmediateWarp}
        >
          {/* Inner Light Glow when open */}
          {isCoverOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1.25 }}
              transition={{ duration: 0.7 }}
              className="absolute -inset-8 bg-gradient-to-r from-emerald-500/30 via-amber-400/35 to-emerald-500/30 rounded-full blur-[80px] pointer-events-none"
            />
          )}

          {/* ----------------------------------------------------------------- */}
          {/* 1. BACK LEATHER BASE & THICK PAGES (Placed at Z: -10px) */}
          {/* ----------------------------------------------------------------- */}
          <div
            style={{
              transform: "translateZ(-10px)",
              transformStyle: "preserve-3d",
            }}
            className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0c3824] via-[#062417] to-[#02140d] border-2 border-emerald-800/60 shadow-[0_30px_70px_rgba(0,0,0,0.9)]"
          >
            {/* Stacked White Pages on Right Edge */}
            <div
              style={{
                transform: "translateZ(8px) translateX(18px) rotateY(90deg)",
                backgroundImage: `repeating-linear-gradient(to bottom, #FFFFFF 0px, #F1F5F9 2px, #CBD5E1 3px, #E2E8F0 4px)`,
              }}
              className="absolute top-2 bottom-2 right-0 w-8 rounded-r border-r-2 border-slate-300 shadow-md"
            />

            {/* Stacked White Pages on Bottom Edge */}
            <div
              style={{
                transform: "translateZ(8px) translateY(14px) rotateX(90deg)",
                backgroundImage: `repeating-linear-gradient(to right, #FFFFFF 0px, #F1F5F9 2px, #CBD5E1 3px, #E2E8F0 4px)`,
              }}
              className="absolute left-4 right-4 bottom-0 h-6 rounded-b border-b-2 border-slate-300 shadow-md"
            />

            {/* Stacked White Pages on Top Edge */}
            <div
              style={{
                transform: "translateZ(8px) translateY(-14px) rotateX(-90deg)",
                backgroundImage: `repeating-linear-gradient(to right, #FFFFFF 0px, #F1F5F9 2px, #CBD5E1 3px, #E2E8F0 4px)`,
              }}
              className="absolute left-4 right-4 top-0 h-6 rounded-t border-t-2 border-slate-300 shadow-md"
            />

            {/* Rounded Spine on Left */}
            <div
              style={{ transform: "translateZ(10px) rotateY(-90deg)" }}
              className="absolute top-0 bottom-0 -left-6 w-8 bg-gradient-to-r from-[#031c12] via-[#094129] to-[#05281a] rounded-l-2xl border-l-2 border-emerald-500/50 flex items-center justify-center shadow-xl"
            >
              <span className="text-[10px] font-mono tracking-widest text-amber-300 font-bold uppercase rotate-90 whitespace-nowrap drop-shadow">
                PATHFINDER
              </span>
            </div>

            {/* 📄 CLEAN WHITE / IVORY PARCHMENT PAGE (Visible UNDER the cover) */}
            <div
              style={{ transform: "translateZ(2px)" }}
              className="absolute inset-2 sm:inset-3 rounded-xl bg-[#FAF9F5] border border-slate-300/80 p-7 flex flex-col justify-between overflow-hidden shadow-xl text-center"
            >
              {/* Fine paper lines */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(16, 185, 129, 0.08) 28px)`,
                }}
              />

              {/* White Page Header */}
              <div className="space-y-3 pt-4 relative z-10">
                <div className="inline-flex p-3 rounded-2xl bg-white border border-emerald-200 shadow-md">
                  <PathFinderLogo size={48} variant="emerald" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 font-mono tracking-tight">
                    PATHFINDER
                  </h3>
                  <p className="text-xs text-emerald-700 font-bold italic">
                    Find Your Path. Build Your Future.
                  </p>
                </div>
              </div>

              {/* Status callout */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 space-y-2 relative z-10 shadow-xs">
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-800">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-ping" />
                  <span>Entering PathFinder Portal...</span>
                </div>
                <p className="text-[11px] text-slate-600 font-medium">
                  Initializing personalized AI Career Readiness & Skill Twin Engine.
                </p>
              </div>

              <div className="text-[10px] font-mono font-semibold text-slate-400 relative z-10 pb-1">
                CAMPUS EDITION • AI ROADMAP ENGINE
              </div>
            </div>

            {/* 🔖 Silk Bookmark Ribbon */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4 h-12 bg-gradient-to-b from-[#0a3824] to-[#041a10] border-x border-amber-400/40 shadow-lg [clip-path:polygon(0_0,100%_0,100%_80%,50%_100%,0_80%)] pointer-events-none z-0" />
          </div>

          {/* ----------------------------------------------------------------- */}
          {/* 2. REALISTIC VINTAGE LEATHER FRONT COVER (Firmly on TOP at Z: +15px) */}
          {/* ----------------------------------------------------------------- */}
          <motion.div
            animate={{
              rotateY: isCoverOpen ? -168 : 0,
            }}
            transition={{
              duration: 1.1,
              ease: [0.25, 1, 0.5, 1],
            }}
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              transform: "translateZ(15px)", // Always physically in front of pages when closed!
            }}
            className="absolute inset-0 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.95)] z-50"
          >
            {/* FRONT OF LEATHER COVER (Matching Image 2 Reference) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transformStyle: "preserve-3d",
              }}
              className="absolute inset-0 rounded-2xl bg-[#0e3b25] border-2 border-emerald-600/70 p-7 flex flex-col justify-between shadow-2xl overflow-hidden text-center"
            >
              {/* Pebble Leather Texture */}
              <div
                className="absolute inset-0 pointer-events-none opacity-45"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 60%),
                                    repeating-linear-gradient(45deg, rgba(0,0,0,0.2) 0px, rgba(0,0,0,0.2) 1px, transparent 1px, transparent 3px)`,
                }}
              />

              {/* Ornate Gold Triple Border */}
              <div className="absolute inset-3 rounded-xl border-2 border-amber-400/80 pointer-events-none" />
              <div className="absolute inset-4 rounded-lg border border-amber-300/40 pointer-events-none" />
              <div className="absolute inset-5 rounded-md border border-dashed border-amber-400/50 pointer-events-none" />

              {/* 4 Vintage Floral Corner Ornaments */}
              <div className="absolute top-5 left-5 w-8 h-8 pointer-events-none">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full text-amber-300">
                  <path d="M4 36 C4 16, 16 4, 36 4 M8 32 C8 18, 18 8, 32 8" stroke="currentColor" strokeWidth="2" />
                  <circle cx="16" cy="16" r="3.5" fill="currentColor" />
                  <circle cx="28" cy="8" r="2.5" fill="currentColor" />
                  <circle cx="8" cy="28" r="2.5" fill="currentColor" />
                </svg>
              </div>

              <div className="absolute top-5 right-5 w-8 h-8 pointer-events-none rotate-90">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full text-amber-300">
                  <path d="M4 36 C4 16, 16 4, 36 4 M8 32 C8 18, 18 8, 32 8" stroke="currentColor" strokeWidth="2" />
                  <circle cx="16" cy="16" r="3.5" fill="currentColor" />
                  <circle cx="28" cy="8" r="2.5" fill="currentColor" />
                  <circle cx="8" cy="28" r="2.5" fill="currentColor" />
                </svg>
              </div>

              <div className="absolute bottom-5 left-5 w-8 h-8 pointer-events-none -rotate-90">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full text-amber-300">
                  <path d="M4 36 C4 16, 16 4, 36 4 M8 32 C8 18, 18 8, 32 8" stroke="currentColor" strokeWidth="2" />
                  <circle cx="16" cy="16" r="3.5" fill="currentColor" />
                  <circle cx="28" cy="8" r="2.5" fill="currentColor" />
                  <circle cx="8" cy="28" r="2.5" fill="currentColor" />
                </svg>
              </div>

              <div className="absolute bottom-5 right-5 w-8 h-8 pointer-events-none rotate-180">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full text-amber-300">
                  <path d="M4 36 C4 16, 16 4, 36 4 M8 32 C8 18, 18 8, 32 8" stroke="currentColor" strokeWidth="2" />
                  <circle cx="16" cy="16" r="3.5" fill="currentColor" />
                  <circle cx="28" cy="8" r="2.5" fill="currentColor" />
                  <circle cx="8" cy="28" r="2.5" fill="currentColor" />
                </svg>
              </div>

              {/* Top Medallion Circle */}
              <div className="relative z-10 pt-3 flex flex-col items-center">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-double border-amber-300 bg-gradient-to-b from-[#09331f] to-[#041a10] flex items-center justify-center p-3 shadow-[0_0_25px_rgba(245,158,11,0.3)]">
                  <PathFinderLogo size={66} variant="emerald" />
                  <div className="absolute inset-1.5 rounded-full border border-amber-400/40 pointer-events-none" />
                </div>
              </div>

              {/* Title Typography */}
              <div className="relative z-10 space-y-1.5 py-3">
                <h1 className="text-2xl sm:text-3xl font-black tracking-widest text-amber-200 font-mono drop-shadow-[0_2px_10px_rgba(245,158,11,0.4)]">
                  PATHFINDER
                </h1>
                <p className="text-xs font-bold tracking-widest text-emerald-300 uppercase font-sans">
                  The Tome of Career Mastery
                </p>
                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-2" />
              </div>

              {/* Open Prompt */}
              <div className="relative z-10 pb-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/60 border border-amber-400/50 text-[11px] font-mono text-amber-300 animate-pulse">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Opening Tome...</span>
                </span>
              </div>
            </div>

            {/* INSIDE OF FLIPPED COVER */}
            <div
              style={{
                transform: "rotateY(180deg)",
                backfaceVisibility: "hidden",
              }}
              className="absolute inset-0 rounded-2xl bg-[#09291b] border-2 border-emerald-700/60 shadow-2xl p-6"
            />
          </motion.div>
        </motion.div>
      </main>

      {/* ⚡ RADIANT CINEMATIC LIGHT FLASH BURST (Zero-Latency Masking Transition) */}
      <AnimatePresence>
        {stage === "flashing" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            className="fixed inset-0 z-50 pointer-events-none bg-gradient-to-r from-white via-emerald-100 to-white flex items-center justify-center"
          >
            {/* Center Supernova Flare */}
            <div className="w-96 h-96 rounded-full bg-emerald-400/40 blur-[120px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 📜 Bottom Subtitle */}
      <footer className="absolute bottom-5 left-0 right-0 text-center z-30 pointer-events-none px-4">
        <p className="text-xs text-slate-400 font-mono tracking-wide">
          {isCoverOpen
            ? "Unfolding knowledge pathways • Launching PathFinder..."
            : "The PathFinder Tome of Knowledge • Opening..."}
        </p>
      </footer>
    </div>
  );
}
