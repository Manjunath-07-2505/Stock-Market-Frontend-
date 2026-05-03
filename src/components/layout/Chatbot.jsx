import React, { useState } from 'react';
import { MessageSquare, Send, X, Bot, User, Sparkles } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hello! I'm your AI Trading Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages([...messages, userMessage]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "I'm analyzing that for you...";
      if (input.toLowerCase().includes('tcs')) {
        botResponse = "TCS is currently showing a bullish trend with a target of ₹4,285 in the next 15 days. Confidence score: 84%.";
      } else if (input.toLowerCase().includes('gainers')) {
        botResponse = "Today's top gainers are TCS (+3.45%), Reliance (+2.10%), and Infosys (+1.95%).";
      }
      
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-primary-600/40 hover:scale-110 active:scale-95 transition-all duration-300 animate-bounce-slow"
        >
          <Bot size={28} />
        </button>
      )}

      {isOpen && (
        <Card className="w-80 md:w-96 h-[500px] flex flex-col p-0 overflow-hidden animate-slide-up shadow-2xl border-white/20">
          {/* Header */}
          <div className="p-4 bg-primary-600 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={20} />
              <span className="font-bold">AI Trading Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-lg">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary-600 text-white rounded-tr-none' 
                    : 'bg-white/10 text-slate-200 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-4 border-t border-panel bg-surface">
            <div className="relative">
              <input
                type="text"
                placeholder="Ask anything..."
                className="w-full bg-white/5 border border-panel rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary-500"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary-500 hover:text-primary-400">
                <Send size={18} />
              </button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
};

export default Chatbot;
