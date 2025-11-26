"use client";

import React, { useState } from 'react';
import { ChatProvider } from '@/context/ChatContext';
import { Sidebar } from '@/components/Sidebar';
import { ChatArea } from '@/components/ChatArea';
import { InputArea } from '@/components/InputArea';
import { SettingsModal } from '@/components/SettingsModal';

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <ChatProvider>
      <main className="flex h-screen bg-[#343541] overflow-hidden">
        <Sidebar onOpenSettings={() => setIsSettingsOpen(true)} />
        <div className="flex-1 flex flex-col relative bg-white dark:bg-[#343541]">
          <ChatArea />
          <InputArea />
        </div>
        <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      </main>
    </ChatProvider>
  );
}

