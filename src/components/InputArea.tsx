import React, { useState, KeyboardEvent } from 'react';
import { useChat } from '@/context/ChatContext';
import { Send, Loader2 } from 'lucide-react';

export const InputArea: React.FC = () => {
  const { sendMessage, isLoading, currentSessionId } = useChat();
  const [input, setInput] = useState('');

  const handleSend = async () => {
    if (!input.trim() || isLoading || !currentSessionId) return;
    const message = input;
    setInput('');
    await sendMessage(message);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="absolute bottom-0 left-0 w-full border-t md:border-t-0 dark:border-white/20 md:border-transparent md:dark:border-transparent md:bg-gradient-to-t from-white dark:from-gray-800 pt-2">
      <div className="mx-auto md:max-w-2xl lg:max-w-xl xl:max-w-3xl p-4 md:py-6">
        <div className="relative flex items-center w-full p-3 bg-white dark:bg-[#40414f] rounded-xl shadow-xs border border-black/10 dark:border-gray-900/50">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Send a message..."
            className="w-full max-h-[200px] py-2 pr-10 bg-transparent border-0 focus:ring-0 resize-none text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            rows={1}
            style={{ height: 'auto', minHeight: '24px' }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading || !currentSessionId}
            className="absolute right-3 p-2 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-900 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
          >
            {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
          </button>
        </div>
        <div className="text-center text-xs text-gray-400 dark:text-gray-500 mt-2">
          AI can make mistakes. Consider checking important information.
        </div>
      </div>
    </div>
  );
};
