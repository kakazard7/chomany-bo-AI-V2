"use client";

import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Chat from "./Chat";

type Conversation = {
  id: string;
  title: string;
  updatedAt: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type Props = {
  userId: string;
  conversations: Conversation[];
  initialConversationId: string | null;
  initialMessages: ChatMessage[];
};

export default function ChatLayout({
  userId,
  conversations: initialConversations,
  initialConversationId,
  initialMessages,
}: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeConvId, setActiveConvId] = useState<string | null>(initialConversationId);
  const [currentMessages, setCurrentMessages] = useState<ChatMessage[]>(initialMessages);
  const [loadingConv, setLoadingConv] = useState(false);
  const [chatKey, setChatKey] = useState(0);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  async function switchConversation(id: string) {
    if (id === activeConvId) {
      if (isMobile) setSidebarOpen(false);
      return;
    }
    setLoadingConv(true);
    if (isMobile) setSidebarOpen(false);
    try {
      const res = await fetch(`/api/conversations/${id}`);
      const msgs = await res.json();
      setCurrentMessages(msgs);
      setActiveConvId(id);
      setChatKey((k) => k + 1);
    } finally {
      setLoadingConv(false);
    }
  }

  function newChat() {
    setActiveConvId(null);
    setCurrentMessages([]);
    setChatKey((k) => k + 1);
    if (isMobile) setSidebarOpen(false);
  }

  function onConversationCreated(conv: Conversation) {
    setConversations((prev) => [conv, ...prev]);
    setActiveConvId(conv.id);
    // No chatKey change here — Chat keeps running with its current messages
  }

  function onConversationUpdated(id: string) {
    setConversations((prev) =>
      [...prev.map((c) => (c.id === id ? { ...c, updatedAt: new Date().toISOString() } : c))].sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      )
    );
  }

  async function deleteConversation(id: string) {
    await fetch(`/api/conversations/${id}`, { method: "DELETE" });
    const remaining = conversations.filter((c) => c.id !== id);
    setConversations(remaining);
    if (activeConvId === id) {
      if (remaining.length > 0) {
        switchConversation(remaining[0].id);
      } else {
        setActiveConvId(null);
        setCurrentMessages([]);
        setChatKey((k) => k + 1);
      }
    }
  }

  return (
    <div className="flex h-full w-full overflow-hidden relative">
      {/* Mobile overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="absolute inset-0 bg-black/40 z-20"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out z-30 ${
          isMobile
            ? `absolute inset-y-0 left-0 ${sidebarOpen ? "w-72" : "w-0"}`
            : sidebarOpen
            ? "w-64"
            : "w-0"
        }`}
      >
        <Sidebar
          conversations={conversations}
          activeId={activeConvId}
          onSelect={switchConversation}
          onNewChat={newChat}
          onDelete={deleteConversation}
        />
      </div>

      {/* Desktop divider + toggle */}
      {!isMobile && (
        <div className="relative flex-shrink-0 flex items-stretch">
          <div className="w-px bg-gray-200 dark:bg-zinc-700" />
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-full w-5 h-5 flex items-center justify-center text-gray-500 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-700 shadow-sm transition-colors text-xs"
            title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            {sidebarOpen ? "‹" : "›"}
          </button>
        </div>
      )}

      {/* Main chat */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Mobile header bar */}
        {isMobile && (
          <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-200 dark:border-zinc-700 flex-shrink-0">
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
              title="Toggle sidebar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">
              {activeConvId
                ? conversations.find((c) => c.id === activeConvId)?.title ?? "Chat"
                : "New Chat"}
            </span>
          </div>
        )}

        {loadingConv ? (
          <div className="flex items-center justify-center flex-1 text-gray-400 dark:text-zinc-500 text-sm">
            Loading...
          </div>
        ) : (
          <Chat
            key={chatKey}
            userId={userId}
            conversationId={activeConvId}
            initialMessages={currentMessages}
            onConversationCreated={onConversationCreated}
            onConversationUpdated={onConversationUpdated}
          />
        )}
      </div>
    </div>
  );
}
