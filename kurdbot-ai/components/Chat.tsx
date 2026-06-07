"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useTheme } from "./ThemeProvider";
import Message from "./Message";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Conversation = {
  id: string;
  title: string;
  updatedAt: string;
};

type Props = {
  userId: string;
  conversationId: string | null;
  initialMessages: ChatMessage[];
  onConversationCreated: (conv: Conversation) => void;
  onConversationUpdated: (id: string) => void;
};

export default function Chat({
  userId: _userId,
  conversationId,
  initialMessages,
  onConversationCreated,
  onConversationUpdated,
}: Props) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentConvId, setCurrentConvId] = useState<string | null>(conversationId);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const newMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages, conversationId: currentConvId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `Server error ${res.status}`);
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);

      if (!currentConvId && data.conversationId) {
        setCurrentConvId(data.conversationId);
        onConversationCreated({
          id: data.conversationId,
          title: text.slice(0, 60),
          updatedAt: new Date().toISOString(),
        });
      } else if (currentConvId) {
        onConversationUpdated(currentConvId);
      }
    } catch {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex flex-col h-full relative overflow-hidden">
      {/* Background mesh */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: isDark
          ? "radial-gradient(at 0% 0%, rgba(124,58,237,0.45) 0px, transparent 55%), radial-gradient(at 100% 0%, rgba(14,165,233,0.35) 0px, transparent 55%), radial-gradient(at 100% 100%, rgba(79,70,229,0.4) 0px, transparent 55%), radial-gradient(at 0% 100%, rgba(16,185,129,0.25) 0px, transparent 55%), radial-gradient(at 50% 50%, rgba(236,72,153,0.2) 0px, transparent 50%), #060612"
          : "radial-gradient(at 0% 0%, rgba(167,139,250,0.5) 0px, transparent 55%), radial-gradient(at 100% 0%, rgba(147,197,253,0.45) 0px, transparent 55%), radial-gradient(at 100% 100%, rgba(165,180,252,0.5) 0px, transparent 55%), radial-gradient(at 0% 100%, rgba(110,231,183,0.3) 0px, transparent 55%), radial-gradient(at 50% 50%, rgba(249,168,212,0.25) 0px, transparent 50%), #f8f7ff",
      }} />

      <div className="flex-1 overflow-y-auto px-4 py-4 relative">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 dark:text-zinc-500 gap-3">
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <Image src="/logo.png" alt="Chomany-Bot AI" width={64} height={64} className="object-cover w-full h-full" />
            </div>
            <p className="text-lg font-medium text-gray-600 dark:text-gray-300">Chomany-Bot AI</p>
            <p className="text-sm max-w-xs">
              Chat in English or Kurdish (Sorani). I&apos;ll reply in your language automatically.
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <Message key={i} role={msg.role} content={msg.content} />
        ))}

        {loading && (
          <div className="flex justify-start mb-3">
            <div className="w-8 h-8 rounded-full overflow-hidden mr-2 flex-shrink-0 mt-1">
              <Image src="/logo.png" alt="Chomany-Bot AI" width={32} height={32} className="object-cover w-full h-full" />
            </div>
            <div className="bg-gray-100 dark:bg-zinc-800 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5 items-center">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="border-t border-gray-200 dark:border-zinc-700/60 px-4 py-3 relative" style={{ background: isDark ? "rgba(6,6,18,0.7)" : "rgba(255,255,255,0.7)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
        <div className="flex gap-2 items-end">
          <textarea
            className="flex-1 resize-none rounded-xl border border-gray-300 dark:border-zinc-600 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-gray-100 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-gray-400 dark:placeholder:text-zinc-500 max-h-32"
            rows={1}
            placeholder="Type in English or Kurdish..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl px-4 py-2.5 text-sm font-medium transition-colors flex-shrink-0"
          >
            Send
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 dark:text-zinc-600 mt-2">
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
