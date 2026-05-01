# 🤖 AI Chat Assistant — Wash Oakville
> Gemini-style right-side sliding panel · RAG-ready · Script-injectable

---

## 📁 Project Structure

```
chat-assistant/
├── demo/
│   └── index.html              ← Car wash demo page (test integration here)
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── index.js                ← Entry + window.ChatAssistant injection API
│   ├── components/
│   │   ├── ChatAssistant/      ← Root embeddable component
│   │   ├── ChatPanel/          ← Sliding panel shell + header
│   │   ├── MessageList/        ← Scrollable messages + typing indicator
│   │   ├── MessageBubble/      ← Individual message (markdown + copy)
│   │   ├── ChatInput/          ← Auto-grow textarea + send button
│   │   └── ToggleControl/      ← Edge tab trigger button
│   ├── services/
│   │   └── apiService.js       ← ⭐ Swap this for your RAG backend
│   ├── hooks/
│   │   ├── useChat.js          ← Core chat state logic
│   │   └── useLocalStorage.js  ← Persistent chat history
│   ├── utils/
│   │   └── helpers.js          ← ID gen, time format, clipboard
│   └── styles/
│       └── chatAssistant.css   ← All `ca-` prefixed (no host conflicts)
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Open http://localhost:3000
```

---

## 🏗️ Build for Production

```bash
npm run build
```

The `build/` folder contains optimized assets ready for deployment.

---

## 💉 Script Injection (Inject Into Any Website)

### Step 1 — Build the project
```bash
npm run build
```

### Step 2 — Copy the build files to your server
```
build/static/js/main.[hash].js   → rename to chat-assistant.js
build/static/css/main.[hash].css → rename to chat-assistant.css
```

### Step 3 — Inject into any HTML page
```html
<!-- Add before </body> on any website -->
<link rel="stylesheet" href="/path/to/chat-assistant.css" />
<script src="/path/to/chat-assistant.js"></script>
<script>
  window.ChatAssistant.init({
    // Optional: connect to your RAG backend
    // apiEndpoint: "https://your-api.com/chat",
    // apiKey: "your-api-key"
  });
</script>
```

That's it! The panel will appear with the blue edge tab on the right.

---

## 🔌 Connecting Your RAG Backend

Open `src/services/apiService.js` and find the `PRODUCTION` block:

```js
// Current: mock responses
// Future: replace with your RAG endpoint

export async function sendMessage(message, history, config) {
  // When config.apiEndpoint is set, this automatically
  // calls your backend with { message, history }
  // Expected response: { response: "..." }
}
```

Your backend should accept:
```json
POST /chat
{
  "message": "What packages do you offer?",
  "history": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

And return:
```json
{ "response": "We offer Express, Deluxe, and Full Detail packages..." }
```

Compatible with: **OpenAI API, Anthropic Claude API, LangChain, LlamaIndex, custom RAG pipelines.**

---

## ⌨️ Keyboard Shortcut

Press `Ctrl + Shift + A` to toggle the panel open/closed from anywhere on the page.

---

## 🎨 Customization

### Colors (in `src/styles/chatAssistant.css`)
```css
:root {
  --ca-accent: #4f9df7;        /* Panel accent color */
  --ca-bg: #1e1f20;            /* Panel background */
  --ca-panel-width: 400px;     /* Panel width */
}
```

### Panel title
Edit `src/components/ChatPanel/index.jsx`:
```jsx
<p className="ca-title">Your Custom Title</p>
<p className="ca-subtitle">Your Subtitle Here</p>
```

### Welcome message
Edit `src/hooks/useChat.js` — find the initial `messages` state.

---

## 🧩 Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 |
| Styling | TailwindCSS + Scoped CSS (ca- prefix) |
| Markdown | react-markdown + remark-gfm |
| Icons | lucide-react |
| Persistence | localStorage (useLocalStorage hook) |
| Fonts | Google Sans |

---

## 📋 Features

- ✅ Gemini-style right-side sliding panel
- ✅ Smooth slide-in / slide-out animation
- ✅ Typing indicator (animated dots)
- ✅ Markdown rendering in bot messages
- ✅ Copy-to-clipboard per message
- ✅ Auto-scroll to latest message
- ✅ Chat history persisted in localStorage
- ✅ Clear chat button
- ✅ Enter to send, Shift+Enter for newline
- ✅ Auto-growing textarea
- ✅ Keyboard shortcut (Ctrl+Shift+A)
- ✅ Mobile responsive (full-width on small screens)
- ✅ Script injection API (window.ChatAssistant.init)
- ✅ RAG-ready API abstraction layer
- ✅ Zero conflict with host site (all classes prefixed ca-)

---

## 📄 License

MIT — Use freely for commercial and personal projects.
