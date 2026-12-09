
"use client";

import { useState, useRef, useEffect } from "react";

const QUICK_QUESTIONS = [
  "What is Tanjid's tech stack?",
  "EduManage features & links",
  "DevPilot AI challenges & solutions",
  "tanjid ki pare?",
];


function renderMessageWithLinks(text) {
  const tokenRegex = /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s]+)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (!part) return null;

    const mdMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (mdMatch) {
      const [, label, url] = mdMatch;
      return (
        <a
          key={index}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
        >
          {label}
        </a>
      );
    }

    if (/^https?:\/\/[^\s]+$/.test(part)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-medium text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
        >
          {part}
        </a>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm Tanjid's AI assistant. Ask me anything about his verified skills, projects, live links, or GitHub repositories.",
    },
  ]);

  const messagesEndRef = useRef(null);

  // Footer-এ গেলে চ্যাট বাটন ও বক্স লুকিয়ে যাবে, ফুটার থেকে ওপরে স্ক্রল করলে আবার দেখা যাবে
  useEffect(() => {
    const checkFooterPosition = () => {
      const footerEl = document.getElementById("site-footer");
      if (!footerEl) return;

      const rect = footerEl.getBoundingClientRect();
      const isAtFooter = rect.top <= window.innerHeight - 20;

      setNearFooter(isAtFooter);
      if (isAtFooter) {
        setIsOpen(false);
      }
    };

    checkFooterPosition();
    window.addEventListener("scroll", checkFooterPosition, { passive: true });
    window.addEventListener("resize", checkFooterPosition);

    return () => {
      window.removeEventListener("scroll", checkFooterPosition);
      window.removeEventListener("resize", checkFooterPosition);
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = async (textToSend) => {
    const trimmed = (textToSend || input).trim();
    if (!trimmed || loading) return;

    const updatedMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply || "Sorry, no response could be generated right now.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Network error. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end transition-all duration-300 ${
        nearFooter
          ? "pointer-events-none translate-y-4 opacity-0"
          : "pointer-events-auto translate-y-0 opacity-100"
      }`}
    >
      {/* Chat Window */}
      {isOpen && !nearFooter && (
        <div className="mb-4 flex h-[430px] w-[340px] sm:w-[380px] flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/95 text-slate-100 shadow-2xl backdrop-blur-md">
          {/* Header (No Avatar) */}
          <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 animate-pulse" />
              <div>
                <h3 className="text-sm font-semibold leading-none">
                  Ask Tanjid&apos;s AI
                </h3>
                <p className="mt-1 text-[11px] text-white/85">
                  Based only on verified portfolio context
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-sm text-white/85 hover:bg-white/20 hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Messages Area (No Avatar + Clickable Links) */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <span className="mb-1 px-1 text-[10px] font-medium tracking-wide text-slate-400">
                  {msg.role === "user" ? "Visitor" : "Tanjid's AI"}
                </span>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "rounded-br-none bg-gradient-to-tr from-indigo-600 to-purple-600 text-white"
                      : "rounded-bl-none border border-slate-700/60 bg-slate-800 text-slate-200"
                  }`}
                >
                  {msg.role === "assistant"
                    ? renderMessageWithLinks(msg.content)
                    : msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex flex-col items-start">
                <span className="mb-1 px-1 text-[10px] font-medium text-slate-400">
                  Tanjid&apos;s AI
                </span>
                <div className="rounded-2xl rounded-bl-none border border-slate-700/60 bg-slate-800 px-4 py-2.5 text-xs text-slate-400">
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-1.5 px-4 pb-2">
              {QUICK_QUESTIONS.map((q, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(q)}
                  className="rounded-full border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1 text-[11px] text-indigo-300 transition hover:bg-indigo-500/25"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Box */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800 bg-slate-900 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in Bangla or English..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 px-3.5 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Gradient Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Chat"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/40 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/40 active:scale-95"
      >
        {isOpen ? (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
        )}
      </button>
    </div>
  );
}