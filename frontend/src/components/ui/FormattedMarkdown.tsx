"use client";

import React from "react";

interface FormattedMarkdownProps {
  content: string;
  className?: string;
  isUser?: boolean;
}

export function FormattedMarkdown({
  content,
  className = "",
  isUser = false,
}: FormattedMarkdownProps) {
  if (isUser) {
    return <div className={`whitespace-pre-wrap ${className}`}>{content}</div>;
  }

  // Parse lines into structured blocks
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className={`space-y-2 text-xs leading-relaxed ${className}`}>
      {blocks.map((block, idx) => {
        if (block.type === "codeblock") {
          return (
            <div key={idx} className="my-2 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-md">
              {block.language && (
                <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-3 py-1 text-[10px] font-mono text-emerald-400">
                  <span>{block.language}</span>
                  <span className="text-slate-500 uppercase">Code</span>
                </div>
              )}
              <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-emerald-200">
                <code>{block.text}</code>
              </pre>
            </div>
          );
        }

        if (block.type === "header") {
          const level = block.level || 3;
          if (level === 1) {
            return (
              <h3 key={idx} className="text-sm font-bold text-slate-900 dark:text-white mt-3 mb-1 border-b border-slate-200 pb-1">
                {renderInline(block.text)}
              </h3>
            );
          }
          if (level === 2) {
            return (
              <h4 key={idx} className="text-xs font-bold text-emerald-800 dark:text-emerald-300 mt-2.5 mb-1 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
                {renderInline(block.text)}
              </h4>
            );
          }
          return (
            <h5 key={idx} className="text-xs font-semibold text-slate-900 dark:text-slate-100 mt-2 mb-0.5">
              {renderInline(block.text)}
            </h5>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={idx} className="my-1.5 space-y-1 pl-1">
              {block.items?.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span className="flex-1 text-slate-800 dark:text-slate-200">
                    {renderInline(item)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "ordered-list") {
          return (
            <ol key={idx} className="my-1.5 space-y-1 pl-1">
              {block.items?.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-2">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-md bg-emerald-100 dark:bg-emerald-900/50 text-[10px] font-bold text-emerald-800 dark:text-emerald-300">
                    {itemIdx + 1}
                  </span>
                  <span className="flex-1 text-slate-800 dark:text-slate-200">
                    {renderInline(item)}
                  </span>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "quote") {
          return (
            <div
              key={idx}
              className="my-2 border-l-2 border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30 px-3 py-1.5 text-xs text-emerald-900 dark:text-emerald-200 rounded-r-lg"
            >
              {renderInline(block.text)}
            </div>
          );
        }

        return (
          <p key={idx} className="text-slate-800 dark:text-slate-200">
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}

// ----------------------------------------------------
// Markdown Block Parser
// ----------------------------------------------------

interface MarkdownBlock {
  type: "paragraph" | "header" | "list" | "ordered-list" | "codeblock" | "quote";
  text: string;
  level?: number;
  language?: string;
  items?: string[];
}

function parseMarkdownBlocks(text: string): MarkdownBlock[] {
  const lines = text.split("\n");
  const blocks: MarkdownBlock[] = [];

  let inCodeBlock = false;
  let codeBuffer: string[] = [];
  let codeLang = "";

  let currentList: string[] = [];
  let currentListType: "unordered" | "ordered" | null = null;

  const flushList = () => {
    if (currentList.length > 0) {
      blocks.push({
        type: currentListType === "ordered" ? "ordered-list" : "list",
        text: "",
        items: [...currentList],
      });
      currentList = [];
      currentListType = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Codeblock start / end
    if (trimmed.startsWith("```")) {
      flushList();
      if (inCodeBlock) {
        blocks.push({
          type: "codeblock",
          text: codeBuffer.join("\n"),
          language: codeLang,
        });
        inCodeBlock = false;
        codeBuffer = [];
        codeLang = "";
      } else {
        inCodeBlock = true;
        codeLang = trimmed.replace("```", "").trim();
        codeBuffer = [];
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    // Empty line
    if (!trimmed) {
      flushList();
      continue;
    }

    // Headers (# Header, ## Header, ### Header)
    const headerMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (headerMatch) {
      flushList();
      blocks.push({
        type: "header",
        level: headerMatch[1].length,
        text: headerMatch[2],
      });
      continue;
    }

    // Blockquote (> Quote)
    if (trimmed.startsWith(">")) {
      flushList();
      blocks.push({
        type: "quote",
        text: trimmed.replace(/^>\s*/, ""),
      });
      continue;
    }

    // Unordered List (- item, * item, • item)
    const ulMatch = trimmed.match(/^[-*•]\s+(.*)$/);
    if (ulMatch) {
      if (currentListType === "ordered") flushList();
      currentListType = "unordered";
      currentList.push(ulMatch[1]);
      continue;
    }

    // Ordered List (1. item, 2. item)
    const olMatch = trimmed.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (currentListType === "unordered") flushList();
      currentListType = "ordered";
      currentList.push(olMatch[1]);
      continue;
    }

    // Normal paragraph line
    flushList();
    blocks.push({
      type: "paragraph",
      text: line,
    });
  }

  flushList();

  if (inCodeBlock && codeBuffer.length > 0) {
    blocks.push({
      type: "codeblock",
      text: codeBuffer.join("\n"),
      language: codeLang,
    });
  }

  return blocks;
}

// ----------------------------------------------------
// Inline Formatting Parser (Bold, Italic, Code, Math)
// ----------------------------------------------------

function renderInline(text: string): React.ReactNode {
  if (!text) return null;

  // Split by inline markdown tokens: `code`, **bold**, *italic*, $math$
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_|\$[^$]+\$)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (!part) return null;

    // Inline Code: `some_code`
    if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
      const code = part.slice(1, -1);
      return (
        <code
          key={index}
          className="mx-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60"
        >
          {code}
        </code>
      );
    }

    // Bold: **bold text** or __bold text__
    if (
      (part.startsWith("**") && part.endsWith("**") && part.length > 3) ||
      (part.startsWith("__") && part.endsWith("__") && part.length > 3)
    ) {
      const boldText = part.slice(2, -2);
      return (
        <strong key={index} className="font-semibold text-slate-900 dark:text-white">
          {boldText}
        </strong>
      );
    }

    // Italic: *italic text* or _italic text_
    if (
      (part.startsWith("*") && part.endsWith("*") && part.length > 1) ||
      (part.startsWith("_") && part.endsWith("_") && part.length > 1)
    ) {
      const italicText = part.slice(1, -1);
      return (
        <em key={index} className="italic text-slate-700 dark:text-slate-300">
          {italicText}
        </em>
      );
    }

    // Math: $E = mc^2$ or $Wx + b$
    if (part.startsWith("$") && part.endsWith("$") && part.length > 1) {
      const mathExpr = part.slice(1, -1);
      return (
        <span
          key={index}
          className="mx-0.5 inline-block rounded bg-amber-50 dark:bg-amber-950/40 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50"
        >
          {mathExpr}
        </span>
      );
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}
