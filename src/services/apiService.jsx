// ─── API Service ─────────────────────────────────────────────────────────────
// This is the single abstraction layer for all AI communication.
// Updated to support Dify Backend Service API.

const CONVERSATION_KEY = "ca_conversation_id";
const USER_KEY = "ca_user_id";

// Helper to get or create a unique user ID for Dify
export function getOrCreateUserId() {
  let userId = localStorage.getItem(USER_KEY);
  if (!userId) {
    userId = `user_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem(USER_KEY, userId);
  }
  return userId;
}

export function getSessionToken() {
  return sessionStorage.getItem(CONVERSATION_KEY);
}

export function clearSessionToken() {
  sessionStorage.removeItem(CONVERSATION_KEY);
}

// Clean up endpoint so we can append safely
const getBaseUrl = (endpoint) => {
  return endpoint.endsWith("/") ? endpoint.slice(0, -1) : endpoint;
};

/**
 * Simulates a network request to an AI/RAG backend (Dify).
 *
 * @param {string} message  - User's chat message
 * @param {Array}  history  - Full conversation history [{role, content}]
 * @param {Object} config   - Runtime config (apiEndpoint, apiKey, etc.)
 * @returns {Promise<string>} - AI response string (supports markdown)
 */
export async function sendMessage(message, history = [], config = {}) {
  if (config.apiEndpoint) {
    const conversationId = getSessionToken();
    const userId = getOrCreateUserId();
    
    const payload = {
      inputs: {},
      query: message,
      response_mode: "blocking",
      user: userId,
    };
    
    if (conversationId) {
      payload.conversation_id = conversationId;
    }

    const baseUrl = getBaseUrl(config.apiEndpoint);
    const res = await fetch(`${baseUrl}/chat-messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      body: JSON.stringify(payload),
    });
    
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const result = await res.json();
    
    // Dify returns conversation_id which we should store
    if (result.conversation_id) {
      sessionStorage.setItem(CONVERSATION_KEY, result.conversation_id);
    }
    
    // Dify 'blocking' mode returns the answer in 'answer' field
    if (result.answer) {
      return result.answer;
    }
    
    return result.response || result.message || result.text || "No response received";
  }

  // Mock
  const delay = 800 + Math.random() * 800;
  await new Promise((r) => setTimeout(r, delay));
  return "Mock response: Please provide an apiEndpoint in config.";
}

export async function getChatHistory(config = {}) {
  if (!config.apiEndpoint) return null;
  const conversationId = getSessionToken();
  const userId = getOrCreateUserId();
  if (!conversationId) return null;

  try {
    const baseUrl = getBaseUrl(config.apiEndpoint);
    const requestUrl = `${baseUrl}/messages?user=${encodeURIComponent(userId)}&conversation_id=${encodeURIComponent(conversationId)}`;

    const res = await fetch(requestUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      }
    });

    if (!res.ok) return null;
    const result = await res.json();
    
    if (result.data && Array.isArray(result.data)) {
      const messages = [];
      // Dify returns history ascending or descending, typically descending so we might need to reverse or format
      // the data usually contains { query: "...", answer: "...", created_at: ... }
      // We need to map each item into two messages (user and assistant) to match our UI state
      
      // Let's ensure it's ordered by created_at ascending
      const sortedData = [...result.data].sort((a, b) => a.created_at - b.created_at);
      
      sortedData.forEach((m, idx) => {
        if (m.query) {
          messages.push({
            id: `hist_u_${m.id || idx}`,
            role: "user",
            content: m.query,
            timestamp: m.created_at ? m.created_at * 1000 : Date.now() - 1000,
          });
        }
        if (m.answer) {
          messages.push({
            id: `hist_a_${m.id || idx}`,
            role: "assistant",
            content: m.answer,
            timestamp: m.created_at ? (m.created_at * 1000) + 1 : Date.now(),
          });
        }
      });
      return messages.length > 0 ? messages : null;
    }
    return null;
  } catch (err) {
    console.error("Failed to fetch history", err);
    return null;
  }
}

export async function closeSession(config = {}) {
  if (!config.apiEndpoint) return;
  const conversationId = getSessionToken();
  const userId = getOrCreateUserId();
  if (!conversationId) return;

  try {
    const baseUrl = getBaseUrl(config.apiEndpoint);
    
    // Dify API allows deleting a conversation or stopping generation. 
    // Usually for end-user chat widgets, just deleting the local session is enough.
    // If we want to delete it on the backend:
    await fetch(`${baseUrl}/conversations/${conversationId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      body: JSON.stringify({ user: userId }),
    });
  } catch (e) {
    console.error("Failed to delete conversation on backend", e);
  }
}
