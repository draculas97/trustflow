
"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Bot, Loader2, Send, Sparkles, User, X } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { guideChat, type GuideChatInput, type GuideChatStream } from "@/ai/flows/guide-chat";
import { usePathname } from 'next/navigation'
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n-provider";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function AiGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { toast } = useToast();
  const { language } = useI18n();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input || isLoading) return;

    setIsLoading(true);
    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    
    // Add an empty message for the assistant that we will stream into
    const assistantId = (Date.now() + 1).toString();
    const assistantMessage: Message = { id: assistantId, role: 'assistant', content: "" };
    setMessages(prev => [...prev, assistantMessage]);

    try {
        const chatInput: GuideChatInput = {
            question: input,
            pathname: pathname,
            language: language,
        };
        const stream: GuideChatStream = await guideChat(chatInput);
        
        for await (const chunk of stream) {
            setMessages(prev => prev.map(msg => 
                msg.id === assistantId 
                    ? { ...msg, content: msg.content + chunk }
                    : msg
            ));
        }

    } catch (error) {
        console.error("SensAi Error:", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "The AI guide is currently unavailable. Please try again later."
        });
        // Remove the empty assistant message and the user's message on failure
        setMessages(prev => prev.filter(msg => msg.id !== userMessage.id && msg.id !== assistantId));
    } finally {
        setIsLoading(false);
    }
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages]);
  
  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen && messages.length === 0) {
        setMessages([
            { id: 'initial', role: 'assistant', content: "Hello! I'm SensAi. How can I help you today? Feel free to ask about this page or any platform feature." }
        ]);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
        <div className="relative">
            {!isOpen && (
                 <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{
                        duration: 2,
                        ease: "easeInOut",
                        repeat: Infinity,
                    }}
                >
                    <Button onClick={handleToggle} className="rounded-full h-16 w-16 shadow-lg flex items-center justify-center sensai-glow">
                        <Bot className="h-8 w-8" />
                    </Button>
                </motion.div>
            )}
            {isOpen && (
                <Card className="w-96 h-[32rem] shadow-2xl flex flex-col border-none sensai-glow rounded-2xl">
                    <div className="flex items-center justify-between p-4 border-b">
                        <div className="flex items-center gap-2">
                             <Sparkles className="h-6 w-6 text-primary" />
                             <h3 className="text-lg font-semibold">SensAi</h3>
                        </div>
                        <Button variant="ghost" size="icon" onClick={handleToggle} className="rounded-full">
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                    <CardContent className="flex-1 p-0 overflow-hidden">
                        <ScrollArea className="h-full" ref={scrollAreaRef}>
                           <div className="p-4 space-y-4">
                            {messages.map((message) => (
                                <div key={message.id} className={cn("flex items-start gap-3 w-full", message.role === 'user' ? 'justify-end' : 'justify-start')}>
                                    {message.role === 'assistant' && (
                                        <div className="p-2 bg-muted rounded-full text-primary">
                                            <Bot className="h-5 w-5" />
                                        </div>
                                    )}
                                    <div className={cn("p-3 rounded-xl max-w-[85%]", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                    </div>
                                    {message.role === 'user' && (
                                         <div className="p-2 bg-muted rounded-full">
                                            <User className="h-5 w-5" />
                                        </div>
                                    )}
                                </div>
                            ))}
                            {isLoading && messages.at(-1)?.role !== 'assistant' && (
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-muted rounded-full text-primary">
                                        <Bot className="h-5 w-5" />
                                    </div>
                                    <div className="p-3 rounded-lg bg-muted flex items-center justify-center">
                                        <Loader2 className="h-5 w-5 animate-spin"/>
                                    </div>
                                </div>
                            )}
                           </div>
                        </ScrollArea>
                    </CardContent>
                    <div className={cn("p-2 border-t", isLoading && 'sensai-loader')}>
                        <form onSubmit={handleSubmit} className="flex items-center gap-2 p-2">
                            <Input 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask SensAi anything..."
                                disabled={isLoading}
                                className="bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0"
                            />
                            <Button type="submit" size="icon" disabled={isLoading || !input} className="rounded-full flex-shrink-0">
                               <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </div>
                </Card>
            )}
        </div>
    </div>
  );
}
