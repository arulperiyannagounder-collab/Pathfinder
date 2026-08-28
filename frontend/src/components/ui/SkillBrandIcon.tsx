"use client";

import React from "react";

interface SkillBrandIconProps {
  name?: string;
  skillName?: string;
  className?: string;
  size?: number;
}

export function SkillBrandIcon({ name, skillName, className = "h-5 w-5", size = 20 }: SkillBrandIconProps) {
  const rawName = name || skillName || "";
  const normalized = rawName.toLowerCase();

  // PyTorch Official Brand Icon
  if (normalized.includes("pytorch") || normalized.includes("torch")) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.5 3L11 5.5L12.5 7L15 4.5L13.5 3Z" fill="#EE4C2C" />
        <path d="M12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17C14.7614 17 17 14.7614 17 12C17 11.2335 16.8276 10.5074 16.5186 9.8584" stroke="#EE4C2C" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16" cy="8" r="1.5" fill="#EE4C2C" />
      </svg>
    );
  }

  // OpenCV Official Brand Icon
  if (normalized.includes("opencv") || normalized.includes("vision")) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="7" r="3.5" stroke="#E52321" strokeWidth="2" />
        <circle cx="7.5" cy="15" r="3.5" stroke="#009639" strokeWidth="2" />
        <circle cx="16.5" cy="15" r="3.5" stroke="#0072CE" strokeWidth="2" />
      </svg>
    );
  }

  // Python Official Brand Icon
  if (normalized.includes("python")) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.88 2C7.38 2 7.66 3.95 7.66 3.95L7.67 5.98H12.01V6.59H5.56C5.56 6.59 2 6.18 2 10.67C2 15.17 5.11 14.97 5.11 14.97H6.94V12.44C6.94 9.53 9.4 9.59 9.4 9.59H13.78C14.73 9.59 15.5 8.78 15.5 7.82V3.79C15.5 2.76 14.47 2 11.88 2ZM9.44 3.42C9.9 3.42 10.27 3.79 10.27 4.25C10.27 4.71 9.9 5.08 9.44 5.08C8.98 5.08 8.61 4.71 8.61 4.25C8.61 3.79 8.98 3.42 9.44 3.42Z" fill="#3776AB"/>
        <path d="M12.12 22C16.62 22 16.34 20.05 16.34 20.05L16.33 18.02H11.99V17.41H18.44C18.44 17.41 22 17.82 22 13.33C22 8.83 18.89 9.03 18.89 9.03H17.06V11.56C17.06 14.47 14.6 14.41 14.6 14.41H10.22C9.27 14.41 8.5 15.22 8.5 16.18V20.21C8.5 21.24 9.53 22 12.12 22ZM14.56 20.58C14.1 20.58 13.73 20.21 13.73 19.75C13.73 19.29 14.1 18.92 14.56 18.92C15.02 18.92 15.39 19.29 15.39 19.75C15.39 20.21 15.02 20.58 14.56 20.58Z" fill="#FFD43B"/>
      </svg>
    );
  }

  // YOLO / Ultralytics Official Brand Icon
  if (normalized.includes("yolo") || normalized.includes("detection") || normalized.includes("ultralytics")) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="#00D26A" strokeWidth="2" strokeDasharray="3 2" />
        <path d="M9 12L11 14L15 10" stroke="#00D26A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="2" fill="#00D26A" />
      </svg>
    );
  }

  // Linear Algebra & SVD Matrix Symbol
  if (normalized.includes("algebra") || normalized.includes("matrix") || normalized.includes("svd") || normalized.includes("math")) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4V20H7M20 4V20H17" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="9" cy="9" r="1.5" fill="#38BDF8" />
        <circle cx="15" cy="9" r="1.5" fill="#38BDF8" />
        <circle cx="9" cy="15" r="1.5" fill="#38BDF8" />
        <circle cx="15" cy="15" r="1.5" fill="#38BDF8" />
      </svg>
    );
  }

  // FastAPI
  if (normalized.includes("fastapi") || normalized.includes("async")) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="#009688" strokeWidth="2" />
        <path d="M13 6L7 14H12L11 18L17 10H12L13 6Z" fill="#009688" />
      </svg>
    );
  }

  // Docker
  if (normalized.includes("docker") || normalized.includes("container")) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 13.5C3 13.5 5 13 6.5 14C8 15 10 15 11.5 14C13 13 15 13 16.5 14C18 15 20 14 21 13.5C21.5 17 19 20 12 20C5 20 2.5 17 3 13.5Z" stroke="#2496ED" strokeWidth="2" />
        <rect x="6" y="9" width="2" height="2" fill="#2496ED" />
        <rect x="9" y="9" width="2" height="2" fill="#2496ED" />
        <rect x="12" y="9" width="2" height="2" fill="#2496ED" />
        <rect x="9" y="6" width="2" height="2" fill="#2496ED" />
      </svg>
    );
  }

  // HuggingFace / Transformers
  if (normalized.includes("hugging") || normalized.includes("transformer") || normalized.includes("rag") || normalized.includes("llm")) {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="#FFD21E" strokeWidth="2" />
        <circle cx="9" cy="10" r="1.5" fill="#FFD21E" />
        <circle cx="15" cy="10" r="1.5" fill="#FFD21E" />
        <path d="M8 15C9.5 17 14.5 17 16 15" stroke="#FFD21E" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // Default Technology Core Icon
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="16" height="16" rx="4" stroke="#10B981" strokeWidth="2" />
      <circle cx="12" cy="12" r="3" fill="#10B981" />
    </svg>
  );
}
