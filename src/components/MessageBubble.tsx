import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message } from '@/lib/types';
import { User, Bot } from 'lucide-react';
import { clsx } from 'clsx';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={clsx(
        "w-full border-b border-black/10 dark:border-gray-900/50 text-gray-800 dark:text-gray-100 group",
        isUser ? "bg-white dark:bg-[#343541]" : "bg-gray-50 dark:bg-[#444654]"
      )}
    >
      <div className="text-base gap-4 md:gap-6 md:max-w-2xl lg:max-w-xl xl:max-w-3xl p-4 md:py-6 flex lg:px-0 m-auto">
        <div className="w-8 flex flex-col relative items-end">
          <div className={clsx(
            "relative h-7 w-7 p-1 rounded-sm text-white flex items-center justify-center",
            isUser ? "bg-blue-500" : "bg-green-500"
          )}>
            {isUser ? <User size={20} /> : <Bot size={20} />}
          </div>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="prose dark:prose-invert max-w-none break-words">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};
