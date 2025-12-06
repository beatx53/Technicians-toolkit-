
import React, { useState, useRef, useEffect } from 'react';
import { createChatSession } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Chat, GenerateContentResponse } from '@google/genai';
import ReactMarkdown from 'react-markdown';

interface TechChatProps {
    initialMessage?: string;
    clearInitialMessage?: () => void;
}

type Language = 'english' | 'sinhala' | 'tamil';

const TechChat: React.FC<TechChatProps> = ({ initialMessage, clearInitialMessage }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Hello! I am your AI Tech Assistant. How can I help you fix a vehicle today?', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('english');
  
  const chatSession = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Handle external initial message
  useEffect(() => {
    if (initialMessage && !loading) {
        setInput(initialMessage);
        const timer = setTimeout(() => {
            handleSend(initialMessage);
            if (clearInitialMessage) clearInitialMessage();
        }, 500);
        return () => clearTimeout(timer);
    }
  }, [initialMessage]);

  useEffect(() => {
    if (!chatSession.current) {
        try {
            chatSession.current = createChatSession();
        } catch (e) {
            console.error("Chat init failed");
        }
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
        if (!chatSession.current) throw new Error("Chat not initialized");
        
        // Prefix with language instruction if not English
        let finalPrompt = textToSend;
        if (language === 'sinhala') {
            finalPrompt = `(Please reply in Sinhala Language) ${textToSend}`;
        } else if (language === 'tamil') {
            finalPrompt = `(Please reply in Tamil Language) ${textToSend}`;
        }

        const result = await chatSession.current.sendMessageStream({ message: finalPrompt });
        
        let fullResponse = "";
        const botMsgId = (Date.now() + 1).toString();
        
        setMessages(prev => [...prev, { id: botMsgId, role: 'model', text: '', timestamp: Date.now() }]);

        for await (const chunk of result) {
            const c = chunk as GenerateContentResponse;
            const text = c.text || "";
            fullResponse += text;
            
            setMessages(prev => prev.map(msg => 
                msg.id === botMsgId ? { ...msg, text: fullResponse } : msg
            ));
        }

    } catch (error) {
        setMessages(prev => [...prev, { 
            id: Date.now().toString(), 
            role: 'model', 
            text: "Network error. Please try again.", 
            timestamp: Date.now() 
        }]);
    } finally {
        setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 shadow-lg h-[600px] flex flex-col">
      <div className="p-4 border-b border-slate-700 bg-slate-800 rounded-t-xl flex flex-col sm:flex-row justify-between items-center gap-3">
        <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center mr-2">
                <i className="fa-solid fa-robot text-green-400"></i>
            </div>
            <h2 className="text-lg font-bold text-white">Tech Assistant</h2>
        </div>
        
        <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-600">
            <button 
                onClick={() => setLanguage('english')}
                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${language === 'english' ? 'bg-electric-blue text-white' : 'text-gray-400 hover:text-white'}`}
            >
                ENG
            </button>
            <button 
                onClick={() => setLanguage('sinhala')}
                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${language === 'sinhala' ? 'bg-electric-blue text-white' : 'text-gray-400 hover:text-white'}`}
            >
                SIN
            </button>
            <button 
                onClick={() => setLanguage('tamil')}
                className={`px-3 py-1 rounded text-xs font-bold transition-colors ${language === 'tamil' ? 'bg-electric-blue text-white' : 'text-gray-400 hover:text-white'}`}
            >
                TAM
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-600">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-lg p-3 ${
                msg.role === 'user'
                  ? 'bg-electric-blue text-white rounded-br-none'
                  : 'bg-slate-700 text-gray-200 rounded-bl-none border border-slate-600'
              }`}
            >
               {msg.role === 'user' ? (
                   <p>{msg.text}</p>
               ) : (
                   <div className="prose prose-invert prose-sm">
                       <ReactMarkdown>{msg.text}</ReactMarkdown>
                   </div>
               )}
            </div>
          </div>
        ))}
        {loading && (
            <div className="flex justify-start">
                <div className="bg-slate-700 rounded-lg p-3 rounded-bl-none">
                    <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                    </div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-800 rounded-b-xl">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Ask in ${language === 'english' ? 'English' : language === 'sinhala' ? 'Sinhala' : 'Tamil'}...`}
            className="w-full bg-slate-900 border border-slate-600 rounded-full py-3 pl-4 pr-12 text-white focus:outline-none focus:border-electric-blue transition-colors"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="absolute right-2 top-2 bg-electric-blue hover:bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
          >
            <i className="fa-solid fa-paper-plane text-xs"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TechChat;
