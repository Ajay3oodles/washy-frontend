import React from "react";
import ChatAssistant from "./components/ChatAssistant";

export default function App({ config = {} }) {
  return <ChatAssistant config={config} />;
}
