import React, { useState, useRef, useEffect } from "react";
import { SendHorizontal } from "lucide-react";

/**
 * ChatInput — Auto-growing textarea with send button.
 * Supports Enter to send, Shift+Enter for newlines.
 */
export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 120)}px`;
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
    // Reset height
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div className="ca-input-area">
      <div className="ca-input-wrap">
        <textarea
          ref={textareaRef}
          className="ca-textarea"
          placeholder="Ask about pricing, hours, packages…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={1}
          aria-label="Chat message input"
        />
        <button
          className="ca-send-btn"
          onClick={handleSend}
          disabled={!canSend}
          aria-label="Send message"
          title="Send (Enter)"
        >
          <SendHorizontal />
        </button>
      </div>
      <p className="ca-input-hint">Press Enter to send · Shift+Enter for new line</p>
    </div>
  );
}
