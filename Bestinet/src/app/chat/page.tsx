"use client";

import { useState, useRef, useEffect, FormEvent, useCallback } from "react";
import { Language, LANGUAGE_LABELS, UI_TEXT, QUICK_TOPICS } from "@/lib/knowledgeBase";
import { useToast } from "@/components/Toast";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const [lang, setLang] = useState<Language>("en");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast, ToastContainer } = useToast();
  const t = UI_TEXT[lang];

  useEffect(() => {
    setMessages([{ id: "welcome", role: "assistant", content: t.welcome, timestamp: new Date() }]);
  }, []);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length > 0 && prev[0].id === "welcome") {
        return [{ ...prev[0], content: UI_TEXT[lang].welcome }, ...prev.slice(1)];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const sendToAI = useCallback(async (userText: string, allMessages: Message[]) => {
    setIsTyping(true);
    try {
      // Build conversation history for API (exclude system messages and welcome)
      const apiMessages = allMessages
        .filter((m) => m.role !== "system" && m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));
      apiMessages.push({ role: "user", content: userText });

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, language: lang }),
      });

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString(), role: "assistant", content: data.response, timestamp: new Date() },
      ]);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Unknown error";
      showToast(`AI Error: ${errorMsg}`, "error");
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: "I'm sorry, I encountered an error processing your request. Please try again or speak to an officer for assistance.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  }, [lang, showToast]);

  function handleSend(e?: FormEvent) {
    e?.preventDefault();
    const text = input.trim();
    if (!text || isTyping) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    sendToAI(text, messages);
  }

  function handleQuickTopic(topic: string) {
    if (isTyping) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: topic, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    sendToAI(topic, messages);
  }

  function handleEscalate() {
    const ref = Math.random().toString(36).substring(2, 8).toUpperCase();
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: "system", content: t.escalateMsg.replace("{ref}", ref), timestamp: new Date() },
    ]);
    showToast(`Escalation #ESC-${ref} created. An officer will be notified.`, "success");
  }

  function handleClearChat() {
    setMessages([{ id: "welcome", role: "assistant", content: t.welcome, timestamp: new Date() }]);
    showToast("Chat cleared", "info");
  }

  function formatContent(text: string) {
    return text.split("\n").map((line, i) => {
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>');
      formatted = formatted.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
      if (line.startsWith("- ") || line.startsWith("● ")) {
        return (<div key={i} className="flex gap-2 ml-2"><span className="text-gov-blue mt-0.5">&#8226;</span><span dangerouslySetInnerHTML={{ __html: formatted.slice(2) }} /></div>);
      }
      if (/^\d+\./.test(line)) {
        return <div key={i} className="ml-2"><span dangerouslySetInnerHTML={{ __html: formatted }} /></div>;
      }
      if (line.trim() === "") return <br key={i} />;
      return <div key={i}><span dangerouslySetInnerHTML={{ __html: formatted }} /></div>;
    });
  }

  return (
    <div className="max-w-4xl h-[calc(100vh-4rem)] flex flex-col">
      <ToastContainer />

      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gov-navy">{t.title}</h1>
          <p className="text-sm text-gov-muted mt-1">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleClearChat}
            className="px-3 py-1.5 text-xs text-gov-muted hover:text-gov-text hover:bg-gov-pale rounded-lg transition-colors"
          >
            Clear Chat
          </button>
          <div className="flex gap-1">
            {(Object.keys(LANGUAGE_LABELS) as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  lang === l ? "bg-gov-blue text-white" : "bg-white text-gov-text border border-gov-border hover:bg-gov-pale"
                }`}
              >
                {LANGUAGE_LABELS[l]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 rounded-lg px-4 py-2 mb-4">
        <p className="text-[11px] text-amber-700">{t.disclaimer}</p>
      </div>

      <div className="flex-1 bg-white rounded-lg border border-gov-border shadow-sm flex flex-col overflow-hidden">
        <div ref={scrollRef} className="flex-1 overflow-y-auto chat-scroll p-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}>
              {msg.role === "system" ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3 max-w-[80%]">
                  <div className="flex items-center gap-2 mb-1">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="font-semibold text-xs text-emerald-700">Escalated to Officer</span>
                  </div>
                  <div className="text-xs text-emerald-800 leading-relaxed">{formatContent(msg.content)}</div>
                </div>
              ) : (
                <div className={`max-w-[75%] ${msg.role === "user" ? "chat-bubble-user" : "chat-bubble-bot"}`}>
                  {msg.role === "assistant" && (
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <div className="w-5 h-5 rounded-full bg-gov-pale flex items-center justify-center">
                        <svg className="w-3 h-3 text-gov-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <span className="text-[10px] font-medium text-gov-blue">AI Assistant</span>
                    </div>
                  )}
                  <div className="text-sm leading-relaxed">{formatContent(msg.content)}</div>
                  <p className={`text-[10px] mt-2 ${msg.role === "user" ? "text-white/50" : "text-gov-muted/60"}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="chat-bubble-bot">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-gov-blue rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-2 h-2 bg-gov-blue rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-2 h-2 bg-gov-blue rounded-full animate-bounce" />
                  </div>
                  <span className="text-xs text-gov-muted/60 ml-2">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}

          {messages.length <= 1 && !isTyping && (
            <div className="pt-2">
              <p className="text-xs font-medium text-gov-muted mb-3">{t.quickActions}</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_TOPICS[lang].map((topic, i) => (
                  <button key={i} onClick={() => handleQuickTopic(topic)} className="text-xs bg-white border border-gov-blue/30 text-gov-blue px-4 py-2 rounded-full hover:bg-gov-pale transition-colors">
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-gov-border px-6 py-4">
          <form onSubmit={handleSend} className="flex gap-3">
            <button
              type="button"
              onClick={handleEscalate}
              className="px-4 py-2.5 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-lg hover:bg-emerald-100 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {t.escalate}
            </button>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              className="flex-1 px-4 py-2.5 text-sm border border-gov-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gov-blue/30 focus:border-gov-blue"
              disabled={isTyping}
            />
            <button type="submit" disabled={!input.trim() || isTyping} className="gov-btn-primary rounded-lg disabled:opacity-40 px-6 py-2.5 text-sm font-medium">
              {t.send}
            </button>
          </form>
          <p className="text-[10px] text-center text-gov-muted/60 mt-3">{t.poweredBy}</p>
        </div>
      </div>
    </div>
  );
}
