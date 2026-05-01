import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, Check } from "lucide-react";
import { formatTime, copyToClipboard } from "../../utils/helpers";

/**
 * MessageBubble — Renders a single chat message with markdown, copy-to-clipboard,
 * and a timestamp. Adapts layout for user vs assistant messages.
 */
export default function MessageBubble({ message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = async () => {
    await copyToClipboard(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`ca-message-row ${isUser ? "ca-user" : ""}`}>
      {/* Avatar */}
      <div className={`ca-avatar ${isUser ? "ca-avatar-user" : "ca-avatar-bot"}`}>
        {isUser ? "U" : "AI"}
      </div>

      {/* Bubble + meta */}
      <div className="ca-bubble-wrap">
        <div className={`ca-bubble ${isUser ? "ca-bubble-user" : "ca-bubble-bot"}`}>
          {isUser ? (
            <p style={{ margin: 0 }}>{message.content}</p>
          ) : (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          )}
        </div>

        {/* Time + Copy */}
        <div className="ca-bubble-meta">
          {!isUser && (
            <button className="ca-copy-btn" onClick={handleCopy} title="Copy">
              {copied ? <Check /> : <Copy />}
            </button>
          )}
          <span className="ca-time">{formatTime(message.timestamp)}</span>
        </div>
      </div>
    </div>
  );
}
