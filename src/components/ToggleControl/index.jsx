import React from "react";
import { SparklesIcon, ChevronLeftIcon } from "lucide-react";

/**
 * ToggleControl — The edge-tab button that opens/closes the panel.
 * Styled as a subtle vertical pill on the right edge (Gemini-like).
 */
export default function ToggleControl({ isOpen, onToggle, hasNewMessage }) {
  if (isOpen) return null; // Hidden when panel is open

  return (
    <button
      className="ca-toggle"
      onClick={onToggle}
      aria-label="Open AI Assistant"
      title="AI Assistant"
    >
      {hasNewMessage && <span className="ca-badge" />}
      <span className="ca-toggle-icon">
        <SparklesIcon />
      </span>
      <span className="ca-toggle-label">AI</span>
    </button>
  );
}