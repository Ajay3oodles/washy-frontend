import React from "react";
import { X, Trash2, Sparkles } from "lucide-react";
import MessageList from "../MessageList";
import ChatInput from "../ChatInput";

/**
 * ChatPanel — The main sliding panel UI.
 * Contains header, messages, and input. Manages its open/exit animation.
 */
export default function ChatPanel({
  isOpen,
  isExiting,
  onClose,
  messages,
  isTyping,
  error,
  onSend,
  onClear,
}) {
  if (!isOpen && !isExiting) return null;

  return (
    <div className={`ca-panel-wrapper ${isExiting ? "ca-panel-exit" : "ca-panel-enter"}`}>
      <div className="ca-panel" role="complementary" aria-label="AI Assistant Panel">
        {/* ── Header ───────────────────────────────────── */}
        <div className="ca-header">
          <div className="ca-header-left">
            <div className="ca-logo">
              <Sparkles />
            </div>
            <div>
              <p className="ca-title">AI Assistant</p>
              <p className="ca-subtitle">Wash Oakville · Powered by AI</p>
            </div>
          </div>

          <div className="ca-header-actions">
            <button
              className="ca-icon-btn"
              onClick={onClear}
              title="Clear conversation"
              aria-label="Clear conversation"
            >
              <Trash2 />
            </button>
            <button
              className="ca-icon-btn"
              onClick={onClose}
              title="Close panel"
              aria-label="Close panel"
            >
              <X />
            </button>
          </div>
        </div>

        {/* ── Messages ─────────────────────────────────── */}
        <MessageList messages={messages} isTyping={isTyping} error={error} />

        {/* ── Input ────────────────────────────────────── */}
        <ChatInput onSend={onSend} disabled={isTyping} />
      </div>
    </div>
  );
}
