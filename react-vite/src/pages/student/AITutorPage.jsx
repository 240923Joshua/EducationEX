import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, Plus, BookOpen, Brain, Calendar, HelpCircle } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import { chat } from '../../services/aiService';
import { useAuth } from '../../context/AuthContext';

const SUGGESTED_PROMPTS = [
  { label:'Explain Binary Search', icon:'🔍', prompt:'Explain binary search algorithm with examples and code.' },
  { label:'Generate DBMS MCQs',    icon:'📝', prompt:'Generate 5 MCQ questions on Database Management Systems.' },
  { label:'Study Plan for Exams',  icon:'📅', prompt:'Create a 7-day study plan for my upcoming semester exams in Data Structures, Algorithms, OS, and DBMS.' },
  { label:'Sorting Algorithms',    icon:'🔢', prompt:'Explain all major sorting algorithms with time complexities.' },
  { label:'Dynamic Programming',   icon:'🧩', prompt:'Explain dynamic programming with examples and when to use it.' },
  { label:'Interview Prep Tips',   icon:'💼', prompt:'Give me top 10 tips for technical interview preparation.' },
];

const CONVERSATIONS = [
  { id:'c1', title:'Data Structures Help',  date:'Today' },
  { id:'c2', title:'DBMS Concepts',         date:'Yesterday' },
  { id:'c3', title:'OS Study Plan',         date:'Jul 30' },
];

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shrink-0">
        <Bot size={16} className="text-white" />
      </div>
      <div className="flex items-center gap-1 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl rounded-bl-sm">
        {[0,1,2].map(i=>(
          <motion.div key={i} className="w-2 h-2 bg-white/50 rounded-full"
            animate={{ y:[0,-6,0] }} transition={{ duration:0.8, repeat:Infinity, delay:i*0.2 }} />
        ))}
      </div>
    </div>
  );
}

function MessageBubble({ msg }) {
  const isUser = msg.role === 'user';
  const lines = msg.content.split('\n');

  const renderContent = (text) => {
    const parts = text.split(/(`{3}[\s\S]*?`{3}|`[^`]+`|\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```')) {
        const code = part.replace(/^```[\w]*\n?/, '').replace(/```$/, '');
        return <pre key={i} className="bg-black/40 border border-white/10 rounded-xl p-3 text-xs text-emerald-300 font-mono overflow-x-auto mt-2">{code}</pre>;
      }
      if (part.startsWith('`') && part.endsWith('`')) return <code key={i} className="bg-white/10 px-1.5 py-0.5 rounded text-primary-300 text-xs font-mono">{part.slice(1,-1)}</code>;
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="text-white font-semibold">{part.slice(2,-2)}</strong>;
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
      className={`flex items-end gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0
        ${isUser ? 'bg-primary-600' : 'bg-gradient-to-br from-primary-500 to-accent-500'}`}>
        {isUser ? <User size={16} className="text-white"/> : <Bot size={16} className="text-white"/>}
      </div>
      <div className={`max-w-xl px-4 py-3 text-sm leading-relaxed
        ${isUser
          ? 'bg-primary-600/30 border border-primary-500/30 text-white rounded-2xl rounded-br-sm'
          : 'bg-white/5 border border-white/10 text-white/90 rounded-2xl rounded-bl-sm'}`}>
        <div className="space-y-1">
          {lines.map((line, i) => (
            <p key={i}>{renderContent(line)}</p>
          ))}
        </div>
        <p className="text-xs text-white/30 mt-2">{msg.time}</p>
      </div>
    </motion.div>
  );
}

export default function AITutorPage() {
  const { user } = useAuth();
  const [activeConv, setActiveConv] = useState('c1');
  const [messages, setMessages] = useState([
    { role:'assistant', content:`Hello ${user?.name?.split(' ')[0] || 'there'}! 👋 I'm your AI Study Tutor. Ask me anything — concepts, practice questions, study plans, or exam tips. I'm here to help you ace your studies! 🎓`, time:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }
  ]);
  const [input, setInput]     = useState('');
  const [isTyping, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [messages, isTyping]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    const userMsg = { role:'user', content:msg, time:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) };
    setMessages(m => [...m, userMsg]);
    setTyping(true);
    const history = [...messages, userMsg].map(m => ({ role:m.role, content:m.content }));
    const response = await chat(history);
    setTyping(false);
    setMessages(m => [...m, { role:'assistant', content:response, time:new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }]);
  };

  return (
    <MainLayout>
      <div className="h-[calc(100vh-9rem)] flex gap-4 max-w-screen-xl">
        {/* Sidebar */}
        <div className="w-56 shrink-0 flex flex-col gap-3 hidden lg:flex">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold transition-colors">
            <Plus size={16}/> New Chat
          </button>
          <div className="flex-1 space-y-1">
            <p className="text-xs text-white/40 px-2 mb-2 font-semibold uppercase tracking-wider">Recent Chats</p>
            {CONVERSATIONS.map(c=>(
              <button key={c.id} onClick={()=>setActiveConv(c.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors ${c.id===activeConv?'bg-white/10 text-white':'text-white/50 hover:text-white hover:bg-white/5'}`}>
                <p className="font-medium truncate">{c.title}</p>
                <p className="text-xs text-white/30 mt-0.5">{c.date}</p>
              </button>
            ))}
          </div>
          <div className="space-y-1">
            <p className="text-xs text-white/40 px-2 mb-2 font-semibold uppercase tracking-wider">Suggested</p>
            {SUGGESTED_PROMPTS.slice(0,4).map(p=>(
              <button key={p.label} onClick={()=>sendMessage(p.prompt)}
                className="w-full text-left px-3 py-2 rounded-xl text-xs text-white/50 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-2">
                <span>{p.icon}</span> {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col glass-card overflow-hidden">
          {/* Chat header */}
          <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Bot size={18} className="text-white"/>
            </div>
            <div>
              <p className="font-semibold text-white text-sm">EduSphere AI Tutor</p>
              <p className="text-xs text-emerald-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full inline-block"/> Online · Ready to help</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg, i) => <MessageBubble key={i} msg={msg} />)}
            {isTyping && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>

          {/* Suggested prompts chips */}
          <div className="px-5 py-2 flex gap-2 overflow-x-auto scrollbar-hide border-t border-white/5">
            {SUGGESTED_PROMPTS.map(p => (
              <button key={p.label} onClick={()=>sendMessage(p.prompt)}
                className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all">
                <span>{p.icon}</span> {p.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="px-4 pb-4 pt-2 shrink-0">
            <div className="flex gap-3 items-end bg-white/5 border border-white/10 rounded-2xl p-3 focus-within:border-primary-500/50 transition-colors">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key==='Enter'&&!e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder="Ask me anything... (Enter to send, Shift+Enter for new line)"
                rows={1}
                className="flex-1 bg-transparent text-sm text-white placeholder-white/30 resize-none outline-none max-h-24"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 bg-primary-600 hover:bg-primary-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors shrink-0"
              >
                <Send size={16}/>
              </button>
            </div>
            <p className="text-xs text-white/20 text-center mt-2">AI responses are for educational guidance. Always verify with your course materials.</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
