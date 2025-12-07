import React, { useState } from "react";
import { Copy, ChevronDown, ChevronUp, Check } from "lucide-react";

export const JsonBlock = ({ json, maxLines = 12 }) => {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const jsonText = JSON.stringify(json, null, 2);
  const lines = jsonText.split("\n");
  const isLong = lines.length > maxLines;
  const displayed = expanded ? jsonText : lines.slice(0, maxLines).join("\n") + (isLong ? "\n..." : "");

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative group border border-gray-300 dark:border-slate-700 rounded-lg overflow-hidden">

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="
          absolute top-2 right-2 p-2 rounded-md text-white
          bg-primary dark:bg-primbutton
          hover:bg-fillbg dark:hover:bg-primbuttonhov
          opacity-70 group-hover:opacity-100 cursor-pointer
        "
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-500 dark:text-white" />
        ) : (
          <Copy className="w-4 h-4 text-white dark:text-gray-300" />
        )}
      </button>

      {/* PRE block */}
      <pre className="bg-gray-100 dark:bg-[#333] p-4 text-sm overflow-auto whitespace-pre-wrap">
        {displayed}
      </pre>

      {/* Collapse / Expand */}
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-center gap-1 py-2 
                     bg-gray-200 dark:bg-neutral-900 
                     hover:bg-gray-300 dark:hover:bg-neutral-800
                     text-sm text-gray-700 dark:text-gray-200"
        >
          {expanded ? "Show less" : "Show more"}
          {expanded ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
        </button>
      )}
    </div>
  );
};
