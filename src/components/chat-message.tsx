"use client";

import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Bot, User, Clipboard, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type ChatMessageProps = {
  message: Message;
};

const CodeBlock = ({ node, inline, className, children, ...props }: any) => {
    const { toast } = useToast();
    const [isCopied, setIsCopied] = useState(false);
    const match = /language-(\w+)/.exec(className || '');
    const codeString = String(children).replace(/\n$/, '');

    const handleCopy = () => {
        navigator.clipboard.writeText(codeString).then(() => {
            setIsCopied(true);
            toast({
                title: 'Disalin!',
                description: 'Kode telah disalin ke papan klip.',
            });
            setTimeout(() => setIsCopied(false), 2000);
        });
    };
    
    return !inline && match ? (
      <div className="relative my-2 bg-[#2d2d2d] rounded-md overflow-hidden">
        <div className="flex items-center justify-between px-4 py-1.5 bg-gray-800 text-gray-300 text-xs">
          <span className="font-sans">{match[1]}</span>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCopy}>
            {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Clipboard className="h-4 w-4" />}
          </Button>
        </div>
        <SyntaxHighlighter
          style={atomDark}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {codeString}
        </SyntaxHighlighter>
      </div>
    ) : (
      <code className={cn("bg-muted/50 text-foreground px-1 py-0.5 rounded-sm font-code", className)} {...props}>
        {children}
      </code>
    );
};


export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isAssistant = message.role === 'assistant';
  const [displayedContent, setDisplayedContent] = useState('');

  useEffect(() => {
    if (isAssistant) {
      setDisplayedContent('');
      let index = 0;
      const intervalId = setInterval(() => {
        if (index < message.content.length) {
          setDisplayedContent((prev) => prev + message.content.charAt(index));
          index++;
        } else {
          clearInterval(intervalId);
        }
      }, 10); // Adjust typing speed here (milliseconds)

      return () => clearInterval(intervalId);
    } else {
        setDisplayedContent(message.content)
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
          'max-w-[80%] rounded-lg p-3 text-sm shadow-sm prose prose-sm dark:prose-invert prose-p:my-2 prose-headings:my-3',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground'
        )}
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw]}
          components={{
            code: CodeBlock,
          }}
        >
          {displayedContent}
        </ReactMarkdown>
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
