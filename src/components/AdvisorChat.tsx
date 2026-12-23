import React, { useState } from 'react';
import { TargetRole } from '../types';
import { 
  Sparkles, 
  Send, 
  Loader2, 
  User, 
  Bot, 
  Lightbulb
} from 'lucide-react';

interface AdvisorChatProps {
  targetRole: TargetRole;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AdvisorChat: React.FC<AdvisorChatProps> = ({ targetRole }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hey MJ! I'm your dedicated Tech Career Strategist and Portfolio Coach. My goal is simple: get you employed as a **${targetRole}** before the end of this year.\n\nWhenever you build something, run into an interview question, or wonder how to frame a class project for www.mjnyamdavaa.com, ask me! How can I help your job hunt today?`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/advisor-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages,
          targetRole,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || data.error || 'Failed to get advisor response');
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, I encountered an issue thinking through that question. Please try again!' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const sampleQuestions = [
    'How should I talk about my CompTIA A+ Core 1 certification in an IT support interview?',
    'What should the hero tagline on www.mjnyamdavaa.com say to target tech recruiters?',
    'How do I present my Google AI Career Certificate as practical prompt engineering discipline?',
    'How do I explain my 98% placement rate at Monarch Agency as proof of operational dependability?',
  ];

  return (
    <div className="bg-[#f9fafb] border border-gray-200 rounded-[28px] shadow-sm flex flex-col h-[700px] overflow-hidden text-gray-800">
      
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-gray-200 bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight flex items-center gap-2 font-sans">
              <span>Career & Portfolio Strategist</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ebf1ec] text-[#2b4434] border border-[#d2ded4]">
                Online
              </span>
            </h3>
            <p className="text-xs text-gray-500">
              Personalized for MJ Nyamdavaa • Target: {targetRole}
            </p>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-indigo-600 border border-gray-200 shadow-xs'
              }`}
            >
              {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-xs ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white font-medium'
                  : 'bg-white border border-gray-200 text-gray-800'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-white text-indigo-600 border border-gray-200 flex items-center justify-center shadow-xs">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-white border border-gray-200 flex items-center gap-2 text-xs text-gray-500 shadow-xs">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
              <span>Analyzing recruiter criteria & formulating response...</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggested Quick Prompts */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold mb-2">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          <span>Quick Strategy Questions:</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
          {sampleQuestions.map((q, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSend(q)}
              className="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 text-xs whitespace-nowrap transition-colors cursor-pointer font-medium"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 sm:p-4 border-t border-gray-200 bg-white flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask anything about www.mjnyamdavaa.com, recruiter outreach, or interview prep...`}
          className="flex-1 bg-gray-50 text-gray-900 placeholder-gray-400 rounded-xl px-4 py-2.5 text-xs sm:text-sm border border-gray-200 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors shadow-xs"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white transition-all shadow-sm cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
