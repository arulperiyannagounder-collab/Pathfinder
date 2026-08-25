"use client";

import React, { useMemo } from "react";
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
import { Lock, Unlock, PlayCircle, CheckCircle2, AlertCircle, Clock, Sparkles } from "lucide-react";

// Custom Milestone Node Component for React Flow (Light Theme)
function CustomMilestoneNode({ data }: NodeProps) {
  const milestone = data.milestone as MilestoneNode;
  const isSelected = data.isSelected;

  const statusIcons = {
    LOCKED: <Lock className="h-3.5 w-3.5 text-slate-400" />,
    AVAILABLE: <Unlock className="h-3.5 w-3.5 text-teal-600" />,
    IN_PROGRESS: <PlayCircle className="h-3.5 w-3.5 text-emerald-600 animate-pulse" />,
    COMPLETED: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />,
    NEEDS_REVIEW: <AlertCircle className="h-3.5 w-3.5 text-amber-600" />,
  };

  const statusBorders = {
    LOCKED: "border-slate-200 bg-slate-50/90 text-slate-400 opacity-75",
    AVAILABLE: "border-teal-300 bg-white shadow-sm hover:border-teal-500",
    IN_PROGRESS: "border-emerald-500 bg-white shadow-md ring-2 ring-emerald-400/40",
    COMPLETED: "border-emerald-300 bg-emerald-50/40 shadow-xs",
    NEEDS_REVIEW: "border-amber-400 bg-amber-50/40",
  };

  return (
    <div
      className={`w-64 p-3.5 rounded-2xl border transition-all duration-300 backdrop-blur-md cursor-pointer ${
        statusBorders[milestone.status]
      } ${isSelected ? "ring-2 ring-emerald-600 scale-105" : "hover:scale-[1.02]"} ${
        milestone.is_remediation ? "border-dashed border-amber-500 bg-amber-50/60" : ""
      }`}
    >
      <Handle type="target" position={Position.Top} className="!bg-emerald-600 !w-2.5 !h-2.5 !border-white" />
      
      {/* Node Header */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          {statusIcons[milestone.status]}
          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-600">
            {milestone.status.replace("_", " ")}
          </span>
        </div>

        {milestone.is_remediation ? (
          <Badge variant="remediation" size="sm">
            Remediation
          </Badge>
        ) : (
          <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
            <Clock className="h-3 w-3 text-emerald-600" />
            <span>{milestone.estimated_hours}h</span>
          </div>
        )}
      </div>

      {/* Title */}
      <h4 className="text-xs font-bold text-slate-900 leading-tight mb-1.5">
        {milestone.title}
      </h4>

      {/* Description Snippet */}
      <p className="text-[11px] text-slate-500 line-clamp-2 mb-2.5">
        {milestone.description}
      </p>

      {/* Skills Badges */}
      <div className="flex flex-wrap gap-1">
        {milestone.skills.slice(0, 2).map((s) => (
          <span
            key={s}
            className="px-1.5 py-0.5 rounded bg-emerald-50 text-[10px] font-mono text-emerald-700 border border-emerald-200"
          >
            {s.replace("skill_", "")}
          </span>
        ))}
        {milestone.skills.length > 2 && (
          <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-mono text-slate-600">
            +{milestone.skills.length - 2}
          </span>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-teal-600 !w-2.5 !h-2.5 !border-white" />
    </div>
  );
}

interface RoadmapGraphProps {
  nodes: MilestoneNode[];
  edges: GraphEdge[];
  selectedMilestoneId?: string;
  onSelectMilestone: (milestone: MilestoneNode) => void;
}

const nodeTypes = {
  milestoneNode: CustomMilestoneNode,
};

export function RoadmapGraph({
  nodes,
  edges,
  selectedMilestoneId,
  onSelectMilestone,
}: RoadmapGraphProps) {
  const flowNodes: Node[] = useMemo(() => {
    return nodes.map((m, idx) => {
      const defaultX = 220 + (idx % 2 === 0 ? -60 : 60);
      const defaultY = idx * 140;

      return {
        id: m.node_id,
        type: "milestoneNode",
        position: m.position || { x: defaultX, y: defaultY },
        data: {
          milestone: m,
          isSelected: m.node_id === selectedMilestoneId || m.id === selectedMilestoneId,
        },
      };
    });
  }, [nodes, selectedMilestoneId]);

  const flowEdges: Edge[] = useMemo(() => {
    return edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      animated: e.animated || e.style_type === "remediation",
      style: {
        stroke: e.style_type === "remediation" ? "#D97706" : "#059669",
        strokeWidth: 2,
        strokeDasharray: e.style_type === "remediation" ? "4,4" : undefined,
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: e.style_type === "remediation" ? "#D97706" : "#059669",
      },
    }));
  }, [edges]);

  const onNodeClick = (_: any, node: Node) => {
    const m = node.data.milestone as MilestoneNode;
    onSelectMilestone(m);
  };

  return (
    <div className="w-full h-[600px] rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden relative shadow-xs">
      <ReactFlow
        nodes={flowNodes}
        edges={flowEdges}
        nodeTypes={nodeTypes}
        onNodeClick={onNodeClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={1.5}
      >
        <Background color="#CBD5E1" gap={24} size={1} />
        <Controls
          className="!bg-white !border-slate-200 !rounded-xl !overflow-hidden !shadow-sm"
        />
      </ReactFlow>
      
      {/* Overlay Legend */}
      <div className="absolute top-4 left-4 p-3 rounded-xl bg-white/95 border border-slate-200 shadow-md backdrop-blur-md text-[11px] space-y-1.5 pointer-events-none hidden sm:block">
        <div className="font-semibold text-slate-800 font-mono uppercase tracking-wider text-[10px] mb-1">
          Graph Status
        </div>
        <div className="flex items-center gap-2 text-emerald-700">
          <span className="w-2 h-2 rounded-full bg-emerald-600" />
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2 text-teal-700">
          <span className="w-2 h-2 rounded-full bg-teal-600 animate-ping" />
          <span>In Progress / Ready</span>
        </div>
        <div className="flex items-center gap-2 text-amber-700">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span>Remediation Sub-Path</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="w-2 h-2 rounded-full bg-slate-400" />
          <span>Prerequisites Locked</span>
        </div>
      </div>
    </div>
  );
}
