import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/chatAssistant.css";
import App from "./App";

// ─── Script Injection API ─────────────────────────────────────────────────
// When used as <script src="chat-assistant.js"></script>, call:
//   window.ChatAssistant.init({ apiEndpoint: "...", theme: "dark" })
if (typeof window !== "undefined") {
  window.ChatAssistant = {
    init(config = {}) {
      // Don't initialize twice
      if (document.getElementById("chat-assistant-root")) return;

      const finalConfig = {
        apiEndpoint: import.meta.env.VITE_API_ENDPOINT,
        apiKey: import.meta.env.VITE_API_KEY,
        ...config
      };

      const container = document.createElement("div");
      container.id = "chat-assistant-root";
      document.body.appendChild(container);

      ReactDOM.createRoot(container).render(
        <React.StrictMode>
          <App config={finalConfig} />
        </React.StrictMode>
      );
    },
    destroy() {
      const container = document.getElementById("chat-assistant-root");
      if (container) container.remove();
    },
  };

  // ─── Auto Initialization for Local Development ────────────────────────────
  // When running `npm run dev` with Vite, automatically inject the widget
  if (import.meta.env && import.meta.env.DEV) {
    setTimeout(() => {
      window.ChatAssistant.init();
    }, 100);
  }
}

