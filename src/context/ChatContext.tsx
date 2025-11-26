"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ChatSession, Message, Settings, ThinkingLevel } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

interface ChatContextType {
  sessions: ChatSession[];
  currentSessionId: string | null;
  settings: Settings;
  isLoading: boolean;
  createNewSession: () => void;
  selectSession: (id: string) => void;
  sendMessage: (content: string) => Promise<void>;
  updateSettings: (newSettings: Partial<Settings>) => void;
  deleteSession: (id: string) => void;
}

const defaultSettings: Settings = {
  apiKey: '',
  baseUrl: 'https://api.openai.com/v1',
  model: 'gpt-3.5-turbo',
  enableWebSearch: false,
  thinkingLevel: 'none',
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedSessions = localStorage.getItem('chat_sessions');
    const savedSettings = localStorage.getItem('chat_settings');
    if (savedSessions) setSessions(JSON.parse(savedSessions));
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('chat_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('chat_settings', JSON.stringify(settings));
  }, [settings]);

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: uuidv4(),
      title: 'New Chat',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
  };

  const selectSession = (id: string) => {
    setCurrentSessionId(id);
  };

  const deleteSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      setCurrentSessionId(null);
    }
  };

  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const sendMessage = async (content: string) => {
    if (!currentSessionId) return;

    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    // Optimistic update
    setSessions(prev => prev.map(session => {
      if (session.id === currentSessionId) {
        return {
          ...session,
          messages: [...session.messages, userMessage],
          updatedAt: Date.now(),
        };
      }
      return session;
    }));

    setIsLoading(true);

    try {
      // Prepare system prompt based on settings
      let systemPrompt = "You are a helpful AI assistant.";
      if (settings.thinkingLevel === 'light') systemPrompt += " Please think briefly before answering.";
      if (settings.thinkingLevel === 'medium') systemPrompt += " Please think carefully and step-by-step before answering.";
      if (settings.thinkingLevel === 'deep') systemPrompt += " Please think deeply, analyze all aspects, and provide a comprehensive answer.";
      if (settings.enableWebSearch) systemPrompt += " You have access to real-time information (simulated).";

      const currentSession = sessions.find(s => s.id === currentSessionId);
      const history = currentSession ? currentSession.messages : [];
      
      const messagesPayload = [
        { role: 'system', content: systemPrompt },
        ...history.map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content }
      ];

      // Call LLM API
      const response = await fetch(`${settings.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${settings.apiKey}`
        },
        body: JSON.stringify({
          model: settings.model,
          messages: messagesPayload,
          stream: false // For simplicity in this version, we use non-streaming. Streaming can be added later.
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      const assistantContent = data.choices[0].message.content;

      const assistantMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: assistantContent,
        timestamp: Date.now(),
      };

      setSessions(prev => prev.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, assistantMessage],
            updatedAt: Date.now(),
          };
        }
        return session;
      }));

      // Sync to backend (Mock)
      try {
        console.log("Syncing chat to backend...", { sessionId: currentSessionId, messages: [...history, userMessage, assistantMessage] });
        // await fetch('/api/save-chat', { method: 'POST', body: JSON.stringify({ sessionId: currentSessionId, messages: [...history, userMessage, assistantMessage] }) });
      } catch (err) {
        console.error("Failed to sync chat:", err);
      }

    } catch (error) {
      console.error("Failed to send message:", error);
      // Add error message to chat
      const errorMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: "Sorry, I encountered an error processing your request. Please check your API settings.",
        timestamp: Date.now(),
      };
       setSessions(prev => prev.map(session => {
        if (session.id === currentSessionId) {
          return {
            ...session,
            messages: [...session.messages, errorMessage],
            updatedAt: Date.now(),
          };
        }
        return session;
      }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ChatContext.Provider value={{
      sessions,
      currentSessionId,
      settings,
      isLoading,
      createNewSession,
      selectSession,
      sendMessage,
      updateSettings,
      deleteSession
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
