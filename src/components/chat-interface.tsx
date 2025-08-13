'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Message } from '@/lib/types';
import { ChatMessage, ChatMessageSkeleton } from '@/components/chat-message';
import { getAiResponse } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { SendHorizonal, Bot } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const examplePrompts = [
    'Buatkan saya puisi tentang hujan',
    'Apa saja manfaat dari membaca buku?',
    'Jelaskan konsep relativitas dengan sederhana',
    'Beri saya ide resep untuk makan malam',
  ];

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (textAreaRef.current) {
        textAreaRef.current.style.height = 'auto';
        const scrollHeight = textAreaRef.current.scrollHeight;
        if (scrollHeight > 200) { // max-h-48 is roughly 192px + padding
            textAreaRef.current.style.height = '200px';
        } else {
            textAreaRef.current.style.height = `${scrollHeight}px`;
        }
    }
  }, [input]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };
  
  const handleExamplePromptClick = (prompt: string) => {
    setInput(prompt);
    textAreaRef.current?.focus();
  }

  const submitMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await getAiResponse(input);

    setIsLoading(false);

    if (result.success && result.response) {
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: result.response,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } else {
      toast({
        variant: 'destructive',
        title: 'Kesalahan',
        description: result.error || 'Terjadi kesalahan yang tidak diketahui.',
      });
      // remove the user message if AI fails
      setMessages((prev) => prev.slice(0, -1));
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        submitMessage();
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitMessage();
  };
  
  const WelcomeScreen = () => (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <div className="mb-4">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Bot className="w-12 h-12 text-primary" />
        </div>
      </div>
      <h2 className="text-2xl font-bold mb-4">Bagaimana saya bisa membantu Anda hari ini?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
        {examplePrompts.map((prompt, index) => (
          <Card 
            key={index} 
            className="p-4 text-left hover:bg-secondary cursor-pointer transition-colors"
            onClick={() => handleExamplePromptClick(prompt)}
          >
            <p className="text-sm font-medium">{prompt}</p>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-card shadow-lg rounded-lg">
       <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        {messages.length === 0 && !isLoading ? (
          <WelcomeScreen />
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && <ChatMessageSkeleton />}
          </div>
        )}
      </ScrollArea>
      <div className="p-4 border-t bg-card rounded-b-lg">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <Textarea
            ref={textAreaRef}
            placeholder="Ketik pesan Anda..."
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            className="flex-1 resize-none max-h-48"
            rows={1}
          />
          <Button type="submit" disabled={isLoading || !input.trim()} size="icon">
            <SendHorizonal className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
