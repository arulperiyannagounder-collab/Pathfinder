"use client";

import React from "react";

interface PathFinderLogoProps {
  className?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | number;
  variant?: "original" | "emerald";
  layout?: "icon-only" | "stacked" | "horizontal";
  showWordmark?: boolean;
  textColor?: string;
}

export function PathFinderLogo({
  className = "",
  size = "md",
  variant = "original",
  layout = "icon-only",
  showWordmark = false,
  textColor,
}: PathFinderLogoProps) {
  // Dimension mapping
  const sizeMap = {
    xs: 20,
    sm: 28,
    md: 36,
    lg: 48,
    xl: 64,
  };

  const pixelSize = typeof size === "number" ? size : sizeMap[size] || 36;

  // Colors for variants
  const isEmerald = variant === "emerald";
  
  // Mortarboard Cap
  const capTop = isEmerald ? "#064E3B" : "#1E2A4A";
  const capBottom = isEmerald ? "#022C22" : "#0F172A";
  const capEdge = isEmerald ? "#047857" : "#2D3F6E";
  const capButton = isEmerald ? "#34D399" : "#38BDF8";
  
  // 3D Book Left Face
  const bookLeftStart = isEmerald ? "#34D399" : "#38BDF8";
  const bookLeftMid = isEmerald ? "#059669" : "#0284C7";
  const bookLeftEnd = isEmerald ? "#047857" : "#0369A1";
  
  // 3D Book Right Face
  const bookRightStart = isEmerald ? "#059669" : "#0284C7";
  const bookRightMid = isEmerald ? "#047857" : "#0369A1";
  const bookRightEnd = isEmerald ? "#064E3B" : "#075985";

  // Spine & Page
  const spineColor = isEmerald ? "#064E3B" : "#0C4A6E";
  const defaultTextColor = textColor || (isEmerald ? "text-emerald-950 dark:text-emerald-300" : "text-[#1E2A4A] dark:text-slate-100");

  const IconSVG = (
    <svg
      viewBox="0 0 200 170"
      width={pixelSize}
      height={Math.round(pixelSize * (170 / 200))}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 drop-shadow-sm select-none"
    >
      <defs>
        <linearGradient id={`capGrad-${variant}`} x1="40" y1="20" x2="160" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={capTop} />
          <stop offset="100%" stopColor={capBottom} />
        </linearGradient>
        
        <linearGradient id={`capEdgeGrad-${variant}`} x1="45" y1="55" x2="155" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={capEdge} />
          <stop offset="100%" stopColor={capBottom} />
        </linearGradient>

        <linearGradient id={`bookLeftGrad-${variant}`} x1="55" y1="85" x2="100" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={bookLeftStart} />
          <stop offset="50%" stopColor={bookLeftMid} />
          <stop offset="100%" stopColor={bookLeftEnd} />
        </linearGradient>

        <linearGradient id={`bookRightGrad-${variant}`} x1="100" y1="95" x2="145" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={bookRightStart} />
          <stop offset="60%" stopColor={bookRightMid} />
          <stop offset="100%" stopColor={bookRightEnd} />
        </linearGradient>

        <linearGradient id={`pageFoldGrad-${variant}`} x1="65" y1="65" x2="135" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>

      {/* 1. Open White Pages (M-Shape burst) */}
      <path d="M 68 88 L 78 68 L 100 86 L 88 100 Z" fill="#E2E8F0" />
      <path d="M 132 88 L 122 68 L 100 86 L 112 100 Z" fill="#CBD5E1" />
      <path d="M 72 86 L 86 64 L 100 80 L 114 64 L 128 86 L 100 100 Z" fill={`url(#pageFoldGrad-${variant})`} />
      <path d="M 100 80 L 100 100" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />

      {/* 2. Left Book Cover (3D isometric face) */}
      <path d="M 60 88 L 100 104 L 100 164 L 60 148 Z" fill={`url(#bookLeftGrad-${variant})`} />
      <path d="M 60 114 Q 78 124 60 148 L 60 88 Q 78 102 60 114 Z" fill={bookLeftStart} opacity="0.45" />

      {/* 3. Right Book Cover (3D isometric face) */}
      <path d="M 100 104 L 140 88 L 140 148 L 100 164 Z" fill={`url(#bookRightGrad-${variant})`} />
      
      {/* Right Cover Bookmark Window */}
      <path
        d="M 112 114 Q 112 110 116 108 L 128 103 Q 132 101 132 105 L 132 116 Q 132 120 128 122 L 116 127 Q 112 129 112 125 Z"
        fill="#FFFFFF"
        opacity="0.92"
      />

      {/* 4. Center Spine Fold */}
      <path d="M 99 104 L 101 104 L 101 164 L 99 164 Z" fill={spineColor} />

      {/* 5. Graduation Cap (Mortarboard) */}
      {/* Skull cap underside base */}
      <path d="M 72 58 L 100 73 L 128 58 L 128 68 Q 100 86 72 68 Z" fill={`url(#capEdgeGrad-${variant})`} />
      
      {/* Mortarboard Top Isometric Rhombus */}
      <path
        d="M 100 24 L 156 52 L 100 74 L 44 52 Z"
        fill={`url(#capGrad-${variant})`}
        stroke={capEdge}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Center Button */}
      <ellipse cx="100" cy="50" rx="3.5" ry="2" fill={capButton} />

      {/* Tassel Cord & Droplet */}
      <path d="M 100 50 Q 135 48 147 62 L 149 84" stroke={capTop} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M 100 50 Q 135 48 147 62 L 149 84" stroke={bookLeftMid} strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M 149 84 C 145 88, 143 96, 149 104 C 155 96, 153 88, 149 84 Z" fill={capTop} />
    </svg>
  );

  if (layout === "horizontal" || (showWordmark && layout !== "stacked")) {
    return (
      <div className={`inline-flex items-center gap-2.5 ${className}`}>
        {IconSVG}
        <div className="flex flex-col text-left leading-none">
          <span className={`font-black tracking-wider text-base uppercase font-mono ${defaultTextColor}`}>
            PATHFINDER
          </span>
          <span className="text-[10px] font-semibold text-slate-500 tracking-tight font-sans">
            AI Career Readiness Engine
          </span>
        </div>
      </div>
    );
  }

  if (layout === "stacked") {
    return (
      <div className={`inline-flex flex-col items-center justify-center gap-1.5 ${className}`}>
        {IconSVG}
        <span className={`font-black tracking-widest text-sm uppercase font-mono ${defaultTextColor}`}>
          PATHFINDER
        </span>
      </div>
    );
  }

  // Default Icon Only
  return (
    <div className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      {IconSVG}
    </div>
  );
}

export function PathFinderLogoIcon({
  size = 28,
  className = "",
  variant = "original",
}: {
  size?: number;
  className?: string;
  variant?: "original" | "emerald";
}) {
  return <PathFinderLogo size={size} className={className} variant={variant} layout="icon-only" />;
}
