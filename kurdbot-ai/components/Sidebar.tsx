"use client";

import { useState } from "react";

type Conversation = {
  id: string;
  title: string;
  updatedAt: string;
};

type Props = {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  onDelete: (id: string) => void;
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function Sidebar({ conversations, activeId, onSelect, onNewChat, onDelete }: Props) {
  const [hoverId, setHoverId] = useState<string | null>(null);

  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-zinc-800/60 w-64">
      <div className="p-3 flex-shrink-0">
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
        >
          <span className="text-lg leading-none font-light">+</span>
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {conversations.length === 0 ? (
          <p className="text-center text-xs text-gray-400 dark:text-zinc-500 mt-6 px-3">
            No chats yet. Start a new conversation!
          </p>
        ) : (
          conversations.map((conv) => (
            <div
              key={conv.id}
              className={`group relative rounded-lg mb-0.5 cursor-pointer transition-colors ${
                activeId === conv.id
                  ? "bg-indigo-50 dark:bg-indigo-900/30"
                  : "hover:bg-gray-100 dark:hover:bg-zinc-700/60"
              }`}
              onMouseEnter={() => setHoverId(conv.id)}
              onMouseLeave={() => setHoverId(null)}
              onClick={() => onSelect(conv.id)}
            >
              <div className="px-3 py-2.5 pr-8">
                <p
                  className={`text-sm truncate ${
                    activeId === conv.id
                      ? "text-indigo-700 dark:text-indigo-300 font-medium"
                      : "text-gray-800 dark:text-gray-200"
                  }`}
                >
                  {conv.title}
                </p>
                <p className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">
                  {timeAgo(conv.updatedAt)}
                </p>
              </div>
              {(hoverId === conv.id || activeId === conv.id) && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(conv.id);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 dark:text-zinc-500 dark:hover:text-red-400 rounded transition-colors text-base leading-none"
                  title="Delete chat"
                >
                  ×
                </button>
              )}
            </div>
          ))
        )}
      </div>

      <div className="p-3 flex-shrink-0 border-t border-gray-200 dark:border-zinc-700">
        <p className="text-xs text-center text-gray-400 dark:text-zinc-500">Chat History</p>
      </div>
    </div>
  );
}
