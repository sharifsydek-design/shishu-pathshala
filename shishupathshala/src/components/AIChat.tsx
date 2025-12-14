
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, MessageCircle } from 'lucide-react';
import { getChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { playSound, speak } from '../services/audioService';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'হ্যালো! আমি রোবো বন্ধু 🤖। তোমার কী জানার আছে?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    playSound('pop');
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
    }));

    const responseText = await getChatResponse(userMsg.text, history);

    const botMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'model', text: responseText };
    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
    
    // Auto speak the response
    speak(responseText);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-w-4xl mx-auto bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-teal-200">
      
      {/* Header */}
      <div className="bg-teal-100 p-6 border-b-4 border-teal-200 flex items-center text-teal-800">
        <div className="bg-white p-3 rounded-full mr-4 border-4 border-teal-300">
            <span className="text-4xl">🤖</span>
        </div>
        <div>
            <h2 className="text-3xl font-black">রোবো বন্ধু</h2>
            <div className="flex items-center gap-2 text-teal-600 font-bold text-sm">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                অনলাইন
            </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#F0FAFA]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'model' && (
                <div className="w-12 h-12 bg-teal-200 rounded-full flex items-center justify-center mr-3 border-2 border-teal-300 flex-shrink-0 self-end mb-2">
                    <span className="text-2xl">🤖</span>
                </div>
            )}
            
            <div
              className={`max-w-[75%] rounded-[2rem] p-6 shadow-sm border-2 ${
                msg.role === 'user'
                  ? 'bg-teal-500 text-white rounded-br-none border-teal-600'
                  : 'bg-white text-gray-800 rounded-bl-none border-teal-100'
              }`}
            >
              <p className="whitespace-pre-wrap text-xl md:text-2xl font-medium leading-relaxed">{msg.text}</p>
            </div>

            {msg.role === 'user' && (
                <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center ml-3 border-2 border-teal-700 flex-shrink-0 self-end mb-2">
                    <User className="text-white w-6 h-6" />
                </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex justify-start items-end">
             <div className="w-12 h-12 bg-teal-200 rounded-full flex items-center justify-center mr-3 border-2 border-teal-300 mb-2">
                <span className="text-2xl">🤖</span>
             </div>
             <div className="bg-white rounded-[2rem] rounded-bl-none p-5 shadow-sm border-2 border-teal-100 flex items-center gap-2">
                <div className="flex gap-1">
                    <div className="w-3 h-3 bg-teal-400 rounded-full animate-bounce delay-0"></div>
                    <div className="w-3 h-3 bg-teal-400 rounded-full animate-bounce delay-150"></div>
                    <div className="w-3 h-3 bg-teal-400 rounded-full animate-bounce delay-300"></div>
                </div>
             </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t-4 border-teal-100">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="তোমার প্রশ্ন লেখ..."
            className="flex-1 border-4 border-teal-100 rounded-3xl px-6 py-4 text-xl font-bold focus:outline-none focus:border-teal-400 text-gray-700 bg-teal-50 placeholder-teal-300"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="bg-teal-500 hover:bg-teal-600 text-white p-4 rounded-full disabled:opacity-50 transition-all shadow-lg active:scale-90 border-b-4 border-teal-700 active:border-b-0 active:translate-y-1"
          >
            <Send className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
