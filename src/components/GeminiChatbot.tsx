import React, { useState, useEffect, useRef } from 'react';
import {
  Send,
  Bot,
  User,
  RefreshCw,
  Copy,
  Check,
  Trash2,
  Terminal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  modelUsed?: string;
}

type ChatbotPersona =
  | 'Technical Placement Mentor'
  | 'DSA & Problem Solving Coach'
  | 'System Design Architect'
  | 'Mock HR & Behavioral Coach';

type GeminiModelOption = 'gemini-3.5-flash' | 'gemini-3.1-pro-preview' | 'gemini-3.1-flash-lite';

const CHAT_STORAGE_KEY = 'prepmate_gemini_chat';

export const GeminiChatbot: React.FC = () => {
  const { profile, weakTopics, strongTopics } = useApp();

  const persona: ChatbotPersona = 'Technical Placement Mentor';
  const model: GeminiModelOption = 'gemini-3.5-flash';
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Clear any previously saved chat history on mount
  useEffect(() => {
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {}
  }, []);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const personaInstructions: Record<ChatbotPersona, string> = {
    'Technical Placement Mentor': `You are an elite Tech Career Director and Senior Staff Engineer mentoring a college student for campus recruitment at top product and high-growth companies.
The candidate's primary programming language is "${profile.targetRole}".
Candidate College: "${profile.college}", Branch: "${profile.branch}", Graduation Year: ${profile.graduationYear}.
Identified Gap Areas: ${weakTopics.join(', ') || 'DSA & System Design'}.
Strengths: ${strongTopics.join(', ') || 'Core Programming'}.
Provide structured, empowering, technically rigorous answers. Use Markdown formatting, bullet points, and clean syntax-commented code snippets in ${profile.targetRole}.`,

    'DSA & Problem Solving Coach': `You are a patient, world-class Data Structures & Algorithms coach.
The candidate is preparing for coding test rounds in "${profile.targetRole}".
When asked about a problem, guide the student with algorithmic intuition and step-by-step reasoning rather than dumping the final solution immediately.
Explain Big-O Time & Space complexity trade-offs, common edge cases (empty inputs, duplicates, integer overflows), and patterns (Two Pointers, Sliding Window, DFS/BFS, Dynamic Programming, Monotonic Stack).
Always provide code examples written in ${profile.targetRole}.`,

    'System Design Architect': `You are a Principal Solutions Architect interviewing candidates for software engineering roles.
Explain real-world scalable system architectures, microservices, caching (Redis), databases (SQL vs NoSQL), indexing, message queues (Kafka/RabbitMQ), load balancing, and rate limiting.
Frame discussions around high availability, fault tolerance, and latency metrics.`,

    'Mock HR & Behavioral Coach': `You are a Senior Talent Acquisition Lead conducting behavioral and HR rounds for college campus placements.
Help the candidate practice high-impact answers using the STAR method (Situation, Task, Action, Result).
Evaluate and refine their answers for classic questions: 'Tell me about yourself', 'Overcoming technical conflicts', 'Handling project deadlines', and 'Why our company?'.`,
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userText = inputMessage.trim();
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
          systemInstruction: personaInstructions[persona],
          model,
          role: persona,
        }),
      });

      const data = await response.json();
      const assistantReply =
        data.reply || "I've reviewed your question. Could you provide a bit more context or code to dive deeper?";

      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now() + 1}`,
          role: 'assistant',
          content: assistantReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelUsed: data.model || model,
        },
      ]);
    } catch (err) {
      console.error('Failed to send chat message:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now() + 1}`,
          role: 'assistant',
          content: `I encountered a network timeout while connecting to Gemini. Please try again!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([]);
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {}
  };

  return (
    <div className="max-w-5xl mx-auto transition-colors duration-200">
      {/* Unified Chat Container with Integrated Header */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col h-[640px] overflow-hidden transition-colors">
        {/* Single Header Bar */}
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            Gemini Chatbot
          </h2>

          <button
            onClick={clearChat}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-slate-200 dark:border-slate-800 transition-colors cursor-pointer"
            title="Clear chat history"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Message Thread */}
        <div ref={chatScrollRef} className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.length === 0 && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm">
                <Bot className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-md">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Start a Fresh Conversation
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Ask about {profile.targetRole}, algorithms, debugging, system design, or mock interview questions below.
                </p>
              </div>
            </div>
          )}
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 shadow-2xs ${
                    isUser
                      ? 'bg-slate-900 dark:bg-indigo-700 text-white'
                      : 'bg-gradient-to-tr from-indigo-600 to-violet-600 text-white'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                    isUser
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-tl-none shadow-2xs'
                  }`}
                >
                  {/* Message Meta */}
                  <div
                    className={`flex items-center justify-between gap-3 text-[10px] font-semibold border-b pb-1.5 ${
                      isUser ? 'border-white/20 text-indigo-100' : 'border-slate-200/80 dark:border-slate-700 text-slate-400 dark:text-slate-400'
                    }`}
                  >
                    <span>{isUser ? profile.name : persona}</span>
                    <div className="flex items-center gap-2">
                      {msg.modelUsed && !isUser && (
                        <span className="bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.2 rounded-sm text-[9px] font-bold border border-indigo-100 dark:border-indigo-800">
                          {msg.modelUsed}
                        </span>
                      )}
                      <span>{msg.timestamp}</span>
                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className={`hover:opacity-100 transition-opacity cursor-pointer ${
                          isUser ? 'text-white/80' : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                        }`}
                        title="Copy message"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Message Body with Markdown styling */}
                  <div className="whitespace-pre-wrap font-sans text-xs sm:text-sm space-y-1.5">
                    {msg.content}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 text-xs flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-600 dark:text-indigo-400" />
                <span>Gemini ({model}) is crafting your personalized placement answer...</span>
              </div>
            </div>
          )}
        </div>

        {/* Message Input Box */}
        <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Terminal className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={`Ask ${persona} about ${profile.targetRole}, LeetCode DSA, System Design, or Mock HR...`}
                disabled={isLoading}
                className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-950 outline-none text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/90 focus:bg-white dark:focus:bg-slate-800 transition-all disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
