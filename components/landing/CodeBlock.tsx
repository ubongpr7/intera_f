"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

type CodeBlockProps = {
  code: string | string[];
  language?: "bash" | "shell" | "json" | "text" | string;
};

export function CodeBlock({ code, language = "text" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const rawContent = Array.isArray(code) ? code.join("\n") : code;
  const content = language === "json" ? formatJson(rawContent) : rawContent;
  const lines = content.split("\n");
  const hasShellPrompt = language === "bash" || language === "shell";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-blue-300/20 bg-gray-950 shadow-inner">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-[11px] text-slate-500">{language}</span>
        <button type="button" onClick={copyCode} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-slate-400 transition hover:bg-white/10 hover:text-white active:translate-y-px disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300" aria-label={copied ? "Code copied" : "Copy code"}>
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-sm leading-7 text-blue-100"><code>{lines.map((line, index) => <span key={`${index}-${line}`} className="flex min-w-max"><span className="mr-4 inline-block w-5 select-none text-right text-slate-600">{index + 1}</span>{hasShellPrompt ? <span className="mr-3 select-none text-emerald-300">$</span> : null}<span className="whitespace-pre">{line || " "}</span></span>)}</code></pre>
    </div>
  );
}

function formatJson(value: string) {
  try {
    return JSON.stringify(JSON.parse(value), null, 2);
  } catch {
    return value;
  }
}
