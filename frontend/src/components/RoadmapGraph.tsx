"use client";

import React, { useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  NodeProps,
  Edge,
  Node,
  MarkerType
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { MilestoneNode, GraphEdge } from "@/types";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";
import {
  Lock,
  Unlock,
  PlayCircle,
  CheckCircle2,
  AlertCircle,
  Clock,
  Layers,
  LayoutGrid,
  Zap,
  BookOpen,
  ArrowRight,
  Sliders,
  RotateCcw,
  AlertTriangle
} from "lucide-react";

// Custom Milestone Node Component for React Flow
function CustomMilestoneNode({ data }: NodeProps) {
  const milestone = data.milestone as MilestoneNode;
  const isSelected = data.isSelected;
  const isBottleneck = data.isBottleneck;
  const isDirectAffected = data.isDirectAffected;
  const isIndirectAffected = data.isIndirectAffected;

  const statusIcons = {
    LOCKED: <Lock className="h-3.5 w-3.5 text-slate-400" />,
    AVAILABLE: <Unlock className="h-3.5 w-3.5 text-teal-500" />,
    IN_PROGRESS: <PlayCircle className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />,
    COMPLETED: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />,
    NEEDS_REVIEW: <AlertCircle className="h-3.5 w-3.5 text-amber-500" />,
  };

  let borderStyle = "border-border bg-background-card";
  if (milestone.status === "LOCKED") borderStyle = "border-border bg-background-subtle/80 text-foreground-muted opacity-80";
  if (milestone.status === "AVAILABLE") borderStyle = "border-teal-500/40 bg-background-card shadow-sm hover:border-teal-500";
  if (milestone.status === "IN_PROGRESS") borderStyle = "border-emerald-500 bg-background-card shadow-md ring-2 ring-emerald-500/30";
  if (milestone.status === "COMPLETED") borderStyle = "border-emerald-500/40 bg-emerald-500/10 shadow-xs";

  if (isBottleneck) {
    borderStyle = "border-amber-500 bg-amber-500/10 shadow-lg ring-2 ring-amber-500/50 animate-pulse";
  } else if (isDirectAffected) {
    borderStyle = "border-rose-500 bg-rose-500/10 shadow-md ring-2 ring-rose-500/40";
  } else if (isIndirectAffected) {
    borderStyle = "border-zinc-500 bg-zinc-500/10 shadow-sm ring-1 ring-zinc-500/40";
  }

  return (
    <div
      className={`w-64 p-3.5 rounded-2xl border transition-all duration-300 backdrop-blur-md cursor-pointer ${borderStyle} ${
        isSelected ? "ring-2 ring-emerald-500 scale-105" : "hover:scale-[1.02]"
      } ${milestone.is_remediation ? "border-dashed border-amber-500 bg-amber-500/10" : ""}`}
    >
      <Handle type="target" position={Position.Top} className="!bg-emerald-500 !w-2.5 !h-2.5 !border-white" />
      
      {/* Node Header */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          {statusIcons[milestone.status]}
          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-foreground-muted">
            {milestone.status === "AVAILABLE" ? "UNLOCKED" : milestone.status.replace("_", " ")}
          </span>
        </div>

        {isBottleneck ? (
          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-[9px] font-mono font-extrabold text-amber-600 dark:text-amber-400 border border-amber-500/40">
            BOTTLENECK
          </span>
        ) : isDirectAffected ? (
          <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-[9px] font-mono font-extrabold text-rose-500 border border-rose-500/40">
            DIRECT SLIP
          </span>
        ) : isIndirectAffected ? (
          <span className="px-1.5 py-0.5 rounded bg-zinc-500/20 text-[9px] font-mono font-extrabold text-zinc-300 border border-zinc-500/40">
            CASCADE SLIP
          </span>
        ) : milestone.is_remediation ? (
          <Badge variant="remediation" size="sm">
            Remediation
          </Badge>
        ) : (
          <div className="flex items-center gap-1 text-[11px] font-mono text-foreground-subtle">
            <Clock className="h-3 w-3 text-emerald-500" />
            <span>{milestone.estimated_hours}h</span>
          </div>
        )}
      </div>

      {/* Title */}
      <h4 className="text-xs font-bold text-foreground leading-tight mb-1.5 truncate">
        {milestone.title}
      </h4>

      {/* Description Snippet */}
      <p className="text-[11px] text-foreground-muted line-clamp-2 mb-2.5">
        {milestone.description}
      </p>

      {/* Skills Badges */}
      <div className="flex flex-wrap gap-1">
        {(milestone.skills || []).slice(0, 2).map((s) => (
          <span
            key={s}
            className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
          >
            {s.replace("skill_", "")}
          </span>
        ))}
        {(milestone.skills || []).length > 2 && (
          <span className="px-1.5 py-0.5 rounded bg-background-subtle text-[10px] font-mono text-foreground-subtle border border-border">
            +{(milestone.skills || []).length - 2}
          </span>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-teal-500 !w-2.5 !h-2.5 !border-white" />
    </div>
  );
}

interface RoadmapGraphProps {
  nodes: MilestoneNode[];
  edges: GraphEdge[];
  selectedMilestoneId?: string;
  onSelectMilestone: (milestone: MilestoneNode) => void;
  primaryBottleneckId?: string;
  highlightedDirectIds?: string[];
  highlightedIndirectIds?: string[];
  isSimulatingDelay?: boolean;
  simulatedDelayWeeks?: number;
  onDelayChange?: (weeks: number) => void;
  onResetSimulation?: () => void;
}

const nodeTypes = {
  milestoneNode: CustomMilestoneNode,
};

export function RoadmapGraph({
  nodes,
  edges,
  selectedMilestoneId,
  onSelectMilestone,
  primaryBottleneckId,
  highlightedDirectIds = [],
  highlightedIndirectIds = [],
  isSimulatingDelay = false,
  simulatedDelayWeeks = 0,
  onDelayChange,
  onResetSimulation,
}: RoadmapGraphProps) {
  const [activeTab, setActiveTab] = useState<"graph" | "phases">("graph");

  // React Flow Nodes
  const flowNodes: Node[] = useMemo(() => {
    return nodes.map((m, idx) => {
      const defaultX = 220 + (idx % 2 === 0 ? -70 : 70);
      const defaultY = idx * 150;
      const nodeId = m.node_id || m.id;

      return {
        id: nodeId,
        type: "milestoneNode",
        position: m.position || { x: defaultX, y: defaultY },
        data: {
          milestone: m,
          isSelected: nodeId === selectedMilestoneId,
          isBottleneck: nodeId === primaryBottleneckId || m.id === primaryBottleneckId,
          isDirectAffected: highlightedDirectIds.includes(nodeId) || highlightedDirectIds.includes(m.id),
          isIndirectAffected: highlightedIndirectIds.includes(nodeId) || highlightedIndirectIds.includes(m.id),
        },
      };
    });
  }, [nodes, selectedMilestoneId, primaryBottleneckId, highlightedDirectIds, highlightedIndirectIds]);

  // React Flow Edges
  const flowEdges: Edge[] = useMemo(() => {
    return edges.map((e) => {
      const isSimulatedAffected = highlightedDirectIds.includes(e.target) || highlightedIndirectIds.includes(e.target);
      const strokeColor = isSimulatedAffected ? "#EF4444" : e.style_type === "remediation" ? "#F59E0B" : "#10B981";

      return {
        id: e.id,
        source: e.source,
        target: e.target,
        animated: isSimulatedAffected || e.animated || e.style_type === "remediation",
        style: {
          stroke: strokeColor,
          strokeWidth: isSimulatedAffected ? 2.5 : 2,
          strokeDasharray: isSimulatedAffected || e.style_type === "remediation" ? "4,4" : undefined,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: strokeColor,
        },
      };
    });
  }, [edges, highlightedDirectIds, highlightedIndirectIds]);

  const onNodeClick = (_: any, node: Node) => {
    const m = node.data.milestone as MilestoneNode;
    onSelectMilestone(m);
  };

  // Grouped Phases for Structured Card View
  const phases = useMemo(() => {
    const p1: MilestoneNode[] = [];
    const p2: MilestoneNode[] = [];
    const p3: MilestoneNode[] = [];
    const p4_remediation: MilestoneNode[] = [];

    nodes.forEach((n, idx) => {
      if (n.is_remediation) {
        p4_remediation.push(n);
      } else if (idx < 2 || n.title.toLowerCase().includes("foundation") || n.title.toLowerCase().includes("algebra") || n.title.toLowerCase().includes("python")) {
        p1.push(n);
      } else if (idx < 5 || n.title.toLowerCase().includes("pytorch") || n.title.toLowerCase().includes("vision") || n.title.toLowerCase().includes("learning")) {
        p2.push(n);
      } else {
        p3.push(n);
      }
    });

    return [
      { id: "p1", title: "Phase 1: Foundations", desc: "Mathematical fundamentals, Python runtime, and core numerical computing.", nodes: p1 },
      { id: "p2", title: "Phase 2: Core Competencies", desc: "Deep Learning architectures, PyTorch pipelines, and image processing.", nodes: p2 },
      { id: "p3", title: "Phase 3: Specialization", desc: "Edge AI deployment, YOLOv8 inference, and TensorRT optimization.", nodes: p3 },
      { id: "p4", title: "Phase 4: Adaptive Remediation", desc: "Diagnostic recovery tracks dynamically inserted to bridge prerequisite gaps.", nodes: p4_remediation },
    ];
  }, [nodes]);

  return (
    <div className="space-y-4">
      {/* View Switcher & Simulation Controller Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-background-subtle rounded-xl border border-border text-xs">
          <button
            onClick={() => setActiveTab("graph")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              activeTab === "graph"
                ? "bg-background-card text-foreground shadow-xs border border-border"
                : "text-foreground-muted hover:text-foreground"
            }`}
          >
            <Layers className="h-3.5 w-3.5 text-emerald-500" />
            <span>Interactive Topological DAG</span>
          </button>

          <button
            onClick={() => setActiveTab("phases")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              activeTab === "phases"
                ? "bg-background-card text-foreground shadow-xs border border-border"
                : "text-foreground-muted hover:text-foreground"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5 text-teal-500" />
            <span>Structured Phase View</span>
          </button>
        </div>

        {/* In-Canvas Delay Simulator Controls */}
        {isSimulatingDelay && (
          <div className="flex items-center gap-3 p-2 px-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono">
            <div className="flex items-center gap-2">
              <Sliders className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span className="font-bold text-foreground">Simulate Delay:</span>
              <input
                type="range"
                min="0"
                max="4"
                step="0.5"
                value={simulatedDelayWeeks}
                onChange={(e) => onDelayChange?.(parseFloat(e.target.value))}
                className="w-24 accent-amber-500 cursor-pointer"
              />
              <span className="font-extrabold text-amber-500">+{simulatedDelayWeeks} Wks</span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={onResetSimulation}
              className="text-[10px] h-7 px-2 gap-1 border-amber-500/40 text-amber-600 dark:text-amber-400"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </Button>
          </div>
        )}
      </div>

      {/* Main Graph Canvas or Phase Grid */}
      {activeTab === "graph" ? (
        <div className="w-full h-[620px] rounded-3xl border border-border bg-background-card/50 overflow-hidden relative shadow-card">
          <ReactFlow
            nodes={flowNodes}
            edges={flowEdges}
            nodeTypes={nodeTypes}
            onNodeClick={onNodeClick}
            fitView
            attributionPosition="bottom-right"
          >
            <Background gap={22} size={1.5} color="currentColor" className="text-slate-300 dark:text-zinc-800" />
            <Controls className="bg-background-card border border-border rounded-2xl fill-foreground text-foreground shadow-card p-1" />
          </ReactFlow>

          {/* Canvas Legend */}
          <div className="absolute top-4 left-4 p-3 rounded-2xl bg-background-card/90 border border-border backdrop-blur-md text-[11px] font-mono space-y-1.5 shadow-sm pointer-events-none">
            <div className="text-[10px] uppercase font-bold text-foreground-subtle mb-1">DAG Legend</div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span className="text-foreground">Completed / Active</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
              <span className="text-foreground">Unlocked Available</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              <span className="text-foreground-muted">Prerequisite Locked</span>
            </div>
            {primaryBottleneckId && (
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-amber-500 font-bold">Key Bottleneck</span>
              </div>
            )}
            {isSimulatingDelay && (
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="text-rose-500 font-bold">Delayed Ripple Node</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {phases.map((phase) => (
            <div
              key={phase.id}
              className="p-5 rounded-3xl bg-background-card border border-border shadow-card space-y-3"
            >
              <div>
                <h4 className="text-sm font-bold text-foreground">{phase.title}</h4>
                <p className="text-xs text-foreground-muted mt-0.5">{phase.desc}</p>
              </div>

              <div className="space-y-2">
                {phase.nodes.map((node) => (
                  <div
                    key={node.id}
                    onClick={() => onSelectMilestone(node)}
                    className="p-3 rounded-2xl bg-background-subtle border border-border hover:border-emerald-500/40 transition-all cursor-pointer flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2 w-2 rounded-full ${
                        node.status === "COMPLETED" ? "bg-emerald-500" : node.status === "IN_PROGRESS" ? "bg-emerald-400 animate-ping" : node.status === "AVAILABLE" ? "bg-teal-500" : "bg-slate-400"
                      }`} />
                      <span className="text-xs font-semibold text-foreground">{node.title}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-foreground-subtle">
                      <span>{node.estimated_hours}h</span>
                      <ArrowRight className="h-3.5 w-3.5 text-foreground-subtle" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
