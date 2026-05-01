import React, { useEffect, useRef } from "react";
import MessageBubble from "../MessageBubble";
import { AlertCircle } from "lucide-react";

/**
 * MessageList — Scrollable container for all chat messages.
 * Handles auto-scroll, typing indicator, and error display.
 */
export default function MessageList({ messages, isTyping, error }) {
  const bottomRef = useRef(null);

  // Auto-scroll to bottom on new messages / typing changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <>
      <div className="ca-messages" role="log" aria-live="polite">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="ca-typing-row">
            <div className="ca-avatar ca-avatar-bot">AI</div>
            <div className="ca-typing-bubble">
              <div className="ca-dot" />
              <div className="ca-dot" />
              <div className="ca-dot" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Error */}
      {error && (
        <div className="ca-error">
          <AlertCircle />
          <span>{error}</span>
        </div>
      )}
    </>
  );
}
