import React, { useState, useCallback, useEffect } from "react";
import ChatPanel from "../ChatPanel";
import ToggleControl from "../ToggleControl";
import { useChat } from "../../hooks/useChat";

/**
 * ChatAssistant — Root embeddable component.
 *
 * Usage (standalone):   <ChatAssistant />
 * Usage (injected):     window.ChatAssistant.init({ apiEndpoint: "..." })
 *
 * Props:
 *   config.apiEndpoint  — URL of your RAG/LLM backend
 *   config.apiKey       — Optional bearer token
 */
export default function ChatAssistant({ config = {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  const { messages, isTyping, error, sendUserMessage, clearChat, endSession } = useChat(config);

  // Show badge when new bot message arrives while panel is closed
  useEffect(() => {
    if (!isOpen && messages.length > 1) {
      const last = messages[messages.length - 1];
      if (last.role === "assistant") setHasNewMessage(true);
    }
  }, [messages, isOpen]);

  const handleOpen = useCallback(() => {
    setIsOpen(true);
    setIsExiting(false);
    setHasNewMessage(false);
  }, []);

  const handleClose = useCallback(() => {
    endSession();
    setIsExiting(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsExiting(false);
    }, 280); // matches ca-slide-out duration
  }, [endSession]);

  // Keyboard shortcut: Ctrl+Shift+A
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === "A") {
        isOpen ? handleClose() : handleOpen();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, handleClose, handleOpen]);

  return (
    <>
      <ToggleControl
        isOpen={isOpen}
        onToggle={handleOpen}
        hasNewMessage={hasNewMessage}
      />
      <ChatPanel
        isOpen={isOpen}
        isExiting={isExiting}
        onClose={handleClose}
        messages={messages}
        isTyping={isTyping}
        error={error}
        onSend={sendUserMessage}
        onClear={clearChat}
      />
    </>
  );
}
