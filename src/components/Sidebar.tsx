import React from 'react';
import { useChat } from '@/context/ChatContext';
import { Plus, MessageSquare, Trash2, Settings } from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  onOpenSettings: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenSettings }) => {
  const { sessions, currentSessionId, createNewSession, selectSession, deleteSession } = useChat();

  return (
    <div className="flex flex-col h-full w-[260px] bg-gray-900 text-white p-2">
      <button
        onClick={createNewSession}
        className="flex items-center gap-3 px-3 py-3 rounded-md border border-white/20 hover:bg-gray-500/10 transition-colors mb-4 text-sm text-white cursor-pointer"
      >
        <Plus size={16} />
        New chat
      </button>

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-2">
          {sessions.map((session) => (
            <div
              key={session.id}
              className={clsx(
                "group flex items-center gap-3 px-3 py-3 rounded-md cursor-pointer hover:bg-[#2A2B32] transition-colors text-sm",
                currentSessionId === session.id ? "bg-[#343541]" : ""
              )}
              onClick={() => selectSession(session.id)}
            >
              <MessageSquare size={16} className="text-gray-400" />
              <div className="flex-1 truncate text-gray-100">
                {session.title || "New Chat"}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteSession(session.id);
                }}
                className="opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/20 pt-2">
        <button
          onClick={onOpenSettings}
          className="flex items-center gap-3 px-3 py-3 rounded-md hover:bg-gray-500/10 transition-colors w-full text-sm text-white cursor-pointer"
        >
          <Settings size={16} />
          Settings
        </button>
      </div>
    </div>
  );
};
