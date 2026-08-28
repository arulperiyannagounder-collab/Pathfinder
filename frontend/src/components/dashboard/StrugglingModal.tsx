"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, ArrowDown, HelpCircle, Compass } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

interface StrugglingModalProps {
  isOpen: boolean;
  onClose: () => void;
  milestoneTitle: string;
  onConfirmRecovery: (reason: string) => void;
  isLoading?: boolean;
}

export function StrugglingModal({
  isOpen,
  onClose,
  milestoneTitle,
  onConfirmRecovery,
  isLoading = false,
}: StrugglingModalProps) {
  const [selectedReason, setSelectedReason] = useState<string>("Prerequisites are unclear");
  const [step, setStep] = useState<"diagnose" | "remediation">("diagnose");

  const reasons = [
    "Too difficult",
    "Prerequisites are unclear",
    "Need more practice",
    "Resource isn't helping",
  ];

  const handleNext = () => {
    setStep("remediation");
  };

  const handleConfirm = () => {
    onConfirmRecovery(selectedReason);
    setStep("diagnose");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={step === "diagnose" ? "Having trouble?" : "Adaptive Recovery Recommendation"}
      description={
        step === "diagnose"
          ? `Tell PathFinder what is causing friction with "${milestoneTitle}".`
          : "PathFinder diagnosed a root prerequisite gap and generated a recovery mini-path."
      }
      maxWidth="md"
    >
      {step === "diagnose" ? (
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-mono text-foreground-muted uppercase">
              What best describes the problem?
            </label>
            <div className="space-y-2">
              {reasons.map((reason) => (
                <label
                  key={reason}
                  onClick={() => setSelectedReason(reason)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                    selectedReason === reason
                      ? "border-primary bg-primary/10 text-foreground font-semibold"
                      : "border-border bg-background-subtle text-foreground-muted hover:border-slate-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="struggleReason"
                    checked={selectedReason === reason}
                    onChange={() => setSelectedReason(reason)}
                    className="accent-primary cursor-pointer"
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleNext}>
              Diagnose & Suggest Recovery
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Diagnosis banner */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-start gap-2.5">
            <HelpCircle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <span className="font-semibold text-foreground">Root Cause Detected:</span> Prerequisite concepts and hands-on tensor foundations for <strong>{milestoneTitle}</strong> require reinforcement.
            </div>
          </div>

          {/* Recovery mini-path */}
          <div className="p-4 rounded-xl bg-background-subtle border border-border space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase text-foreground-muted">Suggested Recovery Mini-Path</span>
              <Badge variant="remediation" size="sm">+4.0 Hours</Badge>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-background-card border border-border font-mono text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Prerequisite Concept Reinforcement Lab</span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="p-2.5 rounded-lg bg-background-card border border-border font-mono text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Foundational Guided Code Walkthrough</span>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="p-2.5 rounded-lg bg-background-card border border-primary/40 font-mono text-primary font-semibold flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-primary" />
                <span>Targeted Milestone Diagnostic Lab</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button variant="ghost" size="sm" onClick={() => setStep("diagnose")}>
              Back
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirm} loading={isLoading}>
              Add Recovery Path to Roadmap
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
