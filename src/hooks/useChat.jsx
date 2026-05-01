import { useState, useCallback, useEffect } from "react";
import { sendMessage, getChatHistory, closeSession, clearSessionToken } from "../services/apiService";
import { generateId } from "../utils/helpers";

const DEFAULT_WELCOME = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! 👋 I'm your **Wash Oakville** AI assistant. Ask me anything about our car wash packages, pricing, hours, or memberships!",
  timestamp: Date.now(),
};

/**
 * Core chat state management hook.
 * Handles message sending, loading states, error handling, and persistence.
 */
export function useChat(config = {}) {
  const [messages, setMessages] = useState([DEFAULT_WELCOME]);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);

  // Load chat history on mount if session exists
  useEffect(() => {
    let active = true;
    const fetchHistory = async () => {
      const history = await getChatHistory(config);
      if (active && history && history.length > 0) {
        setMessages(history);
      }
    };
    fetchHistory();
    return () => {
      active = false;
    };
  }, [config.apiEndpoint, config.apiKey]);

  const sendUserMessage = useCallback(
    async (text) => {
      if (!text.trim() || isTyping) return;

      setError(null);

      // Add user message immediately
      const userMsg = {
        id: generateId(),
        role: "user",
        content: text.trim(),
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      try {
        // Build history for context (last 10 messages)
        const history = messages.slice(-10).map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const response = await sendMessage(text, history, config);

        const botMsg = {
          id: generateId(),
          role: "assistant", // match frontend format
          content: response,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, botMsg]);
      } catch (err) {
        setError("Something went wrong. Please try again.");
        console.error("[ChatAssistant] API error:", err);
      } finally {
        setIsTyping(false);
      }
    },
    [messages, isTyping, config]
  );

  const clearChat = useCallback(() => {
    clearSessionToken();
    setMessages([DEFAULT_WELCOME]);
    setError(null);
  }, []);

  const endSession = useCallback(() => {
    closeSession(config);
    clearSessionToken();
    setMessages([DEFAULT_WELCOME]);
    setError(null);
  }, [config]);

  return { messages, isTyping, error, sendUserMessage, clearChat, endSession };
}
