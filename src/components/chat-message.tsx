"use client";

import { useState, useEffect } from 'react';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, User } from 'lucide-react';

type ChatMessageProps = {
  message: Message;
};

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isAssistant = message.role === 'assistant';
  const [displayedContent, setDisplayedContent] = useState(isAssistant ? '' : message.content);

  useEffect(() => {
    if (isAssistant) {
      setDisplayedContent('');
      const words = message.content.split(' ');
      let currentContent = '';
      words.forEach((word, index) => {
        setTimeout(() => {
          currentContent = currentContent + (index > 0 ? ' ' : '') + word;
          setDisplayedContent(currentContent);
        }, 20 * index); 
      });
    }
  }, [message.content, isAssistant]);

  return (
    <div
      className={cn(
        'flex items-start gap-3',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback className='bg-accent text-accent-foreground'>
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-[70%] rounded-lg p-3 text-sm shadow-sm',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground'
        )}
      >
        {displayedContent}
        {isAssistant && displayedContent.length < message.content.length && (
          <span className="animate-pulse">▍</span>
        )}
      </div>
      {isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

export function ChatMessageSkeleton() {
    return (
        <div className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
                <AvatarFallback className='bg-accent text-accent-foreground'>
                    <Bot className="h-5 w-5 animate-pulse" />
                </AvatarFallback>
            </Avatar>
            <div className='max-w-[70%] rounded-lg p-3 text-sm shadow-sm bg-secondary flex items-center space-x-2'>
                <span className="text-muted-foreground">Berpikir...</span>
                <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:-0.3s]"></span>
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:-0.15s]"></span>
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground"></span>
                </div>
            </div>
        </div>
    )
}
