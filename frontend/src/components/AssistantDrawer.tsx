"use client";

import React, { useState } from "react";
import { AssistantChatMessage, AssistantChatResponse } from "@/types";
import { Button } from "./ui/Button";
import { FormattedMarkdown } from "./ui/FormattedMarkdown";
import {
  X,
  Bot,
  Send,
  User,
  HelpCircle,
  Clock,
  Compass
} from "lucide-react";

interface AssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage: (message: string, history?: AssistantChatMessage[]) => Promise<AssistantChatResponse | null>;
  targetRoleName: string;
  readinessScore: number;
  learnerName?: string;
}

export function AssistantDrawer({
  isOpen,
  onClose,
  onSendMessage,
  targetRoleName,
  readinessScore,
  learnerName = "Learner",
}: AssistantDrawerProps) {
  const [messages, setMessages] = useState<AssistantChatMessage[]>([
    {
      role: "assistant",
      content: `Hello ${learnerName}! I am your Mission Control Learning Assistant. I'm actively tracking your progress towards becoming a ${targetRoleName} (current readiness: ${Math.round(readinessScore)}%). Ask me anything about your roadmap, prerequisites, or why specific milestones were recommended!`,
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    "Why do I need linear algebra?",
    "Can I finish this in 4 months?",
    "Why is PyTorch locked?",
    "Give me an easier resource for NumPy.",
  ];

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || loading) return;

    const newMsg: AssistantChatMessage = { role: "user", content: query };
    const updatedHistory = [...messages, newMsg];
    setMessages(updatedHistory);
    setInputText("");
    setLoading(true);

    try {
      const response = await onSendMessage(query, updatedHistory);
      if (response) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: response.reply },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white border-l border-slate-200 shadow-2xl backdrop-blur-2xl flex flex-col transition-all duration-300">
      
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-500/20">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 tracking-tight">
              Mission Control Assistant
            </h3>
            <p className="text-[10px] text-emerald-600 font-mono font-medium">
              Grounded in your Active DAG
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Quick Prompts */}
      <div className="p-3 border-b border-slate-100 bg-emerald-50/30 overflow-x-auto">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSend(prompt)}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-50 hover:border-emerald-300 transition-all font-mono cursor-pointer shadow-2xs"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {m.role === "assistant" && (
              <div className="h-7 w-7 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                <Bot className="h-3.5 w-3.5 text-emerald-700" />
              </div>
            )}

            <div
              className={`p-3.5 rounded-2xl text-xs leading-relaxed max-w-[85%] ${
                m.role === "user"
                  ? "bg-emerald-600 text-white font-medium rounded-tr-none shadow-sm"
                  : "bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none shadow-xs"
              }`}
            >
              <FormattedMarkdown content={m.content} isUser={m.role === "user"} />
            </div>

            {m.role === "user" && (
              <div className="h-7 w-7 rounded-lg bg-slate-200 border border-slate-300 flex items-center justify-center shrink-0">
                <User className="h-3.5 w-3.5 text-slate-700" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-2.5 justify-start">
            <div className="h-7 w-7 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
              <Compass className="h-3.5 w-3.5 text-emerald-700 animate-spin" />
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
              Analyzing roadmap context & formulating response...
            </div>
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/70 flex items-center gap-2">
        <input
          type="text"
          placeholder="Ask a question grounded in your roadmap..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className="flex-1 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 shadow-xs"
        />
        <Button
          variant="primary"
          size="sm"
          onClick={() => handleSend()}
          disabled={!inputText.trim() || loading}
          className="px-3"
        >
          <Send className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
