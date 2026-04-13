"use client";

import { useState, useRef, useEffect, FormEvent } from "react";
import {
  Language,
  LANGUAGE_LABELS,
  UI_TEXT,
  QUICK_TOPICS,
  findAnswer,
} from "@/lib/knowledgeBase";

interface Message {
  id: string;
  role: "user" | "bot" | "system";
  content: string;
  timestamp: Date;
}

export default function ChatBot() {
  const [lang, setLang] = useState<Language>("en");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const t = UI_TEXT[lang];

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "bot",
          content: t.welcome,
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  // Update welcome message when language changes
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length > 0 && prev[0].id === "welcome") {
        return [
          { ...prev[0], content: UI_TEXT[lang].welcome },
          ...prev.slice(1),
        ];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  function addBotMessage(content: string) {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "bot",
          content,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 600 + Math.random() * 400);
  }

  function handleSend(e?: FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    const answer = findAnswer(text, lang);
    addBotMessage(answer);
  }

  function handleQuickTopic(topic: string) {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: topic,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    const answer = findAnswer(topic, lang);
    addBotMessage(answer);
  }

  function handleEscalate() {
    const ref = Math.random().toString(36).substring(2, 8).toUpperCase();
    const escalateMsg = t.escalateMsg.replace("{ref}", ref);
    const sysMsg: Message = {
      id: Date.now().toString(),
      role: "system",
      content: escalateMsg,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, sysMsg]);
  }

  function formatContent(text: string) {
    // Basic markdown-like formatting
    return text.split("\n").map((line, i) => {
      // Bold
      let formatted = line.replace(
        /\*\*(.*?)\*\*/g,
        '<strong class="font-semibold">$1</strong>'
      );
      // Italic
      formatted = formatted.replace(
        /\*(.*?)\*/g,
        '<em class="italic">$1</em>'
      );

      if (line.startsWith("- ") || line.startsWith("● ")) {
        return (
          <div key={i} className="flex gap-2 ml-2">
            <span className="text-fwcms-accent mt-0.5">&#8226;</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.slice(2) }} />
          </div>
        );
      }
      if (/^\d+\./.test(line)) {
        return (
          <div key={i} className="ml-2">
            <span dangerouslySetInnerHTML={{ __html: formatted }} />
          </div>
        );
      }
      if (line.trim() === "") return <br key={i} />;
      return (
        <div key={i}>
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
        </div>
      );
    });
  }

  // Floating chat button
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-fwcms-primary hover:bg-fwcms-dark text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-105 z-50"
        aria-label="Open chat"
      >
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-fwcms-accent rounded-full animate-pulse" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-[420px] max-w-[calc(100vw-2rem)] h-[680px] max-h-[calc(100vh-3rem)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-200">
      {/* Header */}
      <div className="bg-gradient-to-r from-fwcms-primary to-fwcms-dark text-white px-5 py-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h2 className="font-bold text-sm leading-tight">{t.title}</h2>
              <p className="text-[11px] text-white/70">{t.subtitle}</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
            aria-label="Close chat"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Language selector */}
        <div className="flex gap-1 mt-3">
          {(Object.keys(LANGUAGE_LABELS) as Language[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                lang === l
                  ? "bg-white text-fwcms-primary"
                  : "bg-white/15 text-white/80 hover:bg-white/25"
              }`}
            >
              {LANGUAGE_LABELS[l]}
            </button>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="px-4 py-2 bg-amber-50 border-b border-amber-100 flex-shrink-0">
        <p className="text-[10px] text-amber-700 leading-snug">
          {t.disclaimer}
        </p>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto chat-scroll p-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "system" ? (
              <div className="bg-fwcms-accent/10 border border-fwcms-accent/30 rounded-xl px-4 py-3 text-sm text-fwcms-dark max-w-[90%]">
                <div className="flex items-center gap-2 mb-1">
                  <svg
                    className="w-4 h-4 text-fwcms-accent"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="font-semibold text-xs text-fwcms-accent">
                    Escalation
                  </span>
                </div>
                <div className="text-xs leading-relaxed">
                  {formatContent(msg.content)}
                </div>
              </div>
            ) : (
              <div
                className={`max-w-[85%] ${
                  msg.role === "user" ? "chat-bubble-user" : "chat-bubble-bot"
                }`}
              >
                <div className="text-sm leading-relaxed">
                  {formatContent(msg.content)}
                </div>
                <p
                  className={`text-[10px] mt-1 ${
                    msg.role === "user" ? "text-white/50" : "text-gray-400"
                  }`}
                >
                  {msg.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="chat-bubble-bot">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-fwcms-secondary rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 bg-fwcms-secondary rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 bg-fwcms-secondary rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}

        {/* Quick topics (show only at start) */}
        {messages.length <= 1 && (
          <div className="pt-2">
            <p className="text-xs font-medium text-gray-500 mb-2">
              {t.quickActions}
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_TOPICS[lang].map((topic, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickTopic(topic)}
                  className="text-xs bg-white border border-fwcms-secondary/30 text-fwcms-secondary px-3 py-1.5 rounded-full hover:bg-fwcms-light transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Escalate button */}
      <div className="px-4 py-2 border-t border-gray-100 flex-shrink-0">
        <button
          onClick={handleEscalate}
          className="w-full text-xs text-fwcms-accent hover:text-fwcms-dark font-medium py-1.5 rounded-lg hover:bg-fwcms-accent/5 transition-colors flex items-center justify-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          {t.escalate}
        </button>
      </div>

      {/* Input */}
      <form
        onSubmit={handleSend}
        className="px-4 pb-4 pt-2 flex gap-2 flex-shrink-0"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.placeholder}
          className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-fwcms-secondary/50 focus:border-fwcms-secondary"
          disabled={isTyping}
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="px-4 py-2.5 bg-fwcms-primary text-white text-sm font-medium rounded-xl hover:bg-fwcms-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {t.send}
        </button>
      </form>

      {/* Footer */}
      <div className="px-4 pb-3 flex-shrink-0">
        <p className="text-[9px] text-center text-gray-400">{t.poweredBy}</p>
      </div>
    </div>
  );
}
