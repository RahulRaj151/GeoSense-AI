import React, { useState, useRef, useEffect } from 'react';
import { useSimulation } from '../context/SimulationContext';
import { 
  Bot, 
  Send, 
  Trash2, 
  Printer, 
  MessageSquare, 
  ChevronRight, 
  Cpu, 
  FileText 
} from 'lucide-react';

export const AICopilot: React.FC = () => {
  const { chatMessages, sendCopilotMessage, clearChat } = useSimulation();
  const [inputText, setInputText] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendCopilotMessage(inputText);
    setInputText('');
  };

  const handlePrintReport = () => {
    // Standard web print triggers PDF generator
    window.print();
  };

  const promptShortcuts = [
    'Why is AQI increasing?',
    'Suggest interventions.',
    'What happens if trucks are banned?',
    'Generate daily briefing.'
  ];

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-tr from-brand-blue to-brand-violet flex items-center justify-center shadow-glow-blue cursor-pointer z-50 text-white transition-all hover:scale-105"
      >
        <MessageSquare className="h-6 w-6" />
      </button>

      {/* Copilot Drawer Sheet */}
      <div 
        className={`fixed top-0 right-0 w-96 h-screen border-l border-cyber-border bg-cyber-bg z-40 shadow-glass-md flex flex-col justify-between transition-transform duration-300 transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-cyber-border bg-slate-900/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-brand-blue animate-pulse" />
            <div>
              <h3 className="font-semibold text-sm text-slate-100">GeoSense AI Copilot</h3>
              <p className="text-[9px] text-brand-cyan tracking-wider font-mono font-bold">Smart City Liaison Agent</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintReport}
              title="Generate PDF Briefing"
              className="p-1.5 rounded hover:bg-slate-800 text-cyber-textMuted hover:text-slate-200 transition-colors"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              onClick={clearChat}
              title="Clear Chat Logs"
              className="p-1.5 rounded hover:bg-slate-800 text-cyber-textMuted hover:text-slate-200 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-cyber-textMuted hover:text-slate-200 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Messages Body */}
        <div ref={scrollRef} className="flex-1 p-4 space-y-4 overflow-y-auto bg-slate-950/20 scrollbar-thin">
          {chatMessages.map((msg) => {
            const isBot = msg.sender === 'assistant';
            return (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${
                  isBot ? 'self-start' : 'self-end flex-row-reverse ml-auto'
                }`}
              >
                {/* Bot Profile Badge */}
                {isBot && (
                  <div className="h-7 w-7 rounded bg-brand-blue/10 flex items-center justify-center shrink-0 border border-brand-blue/20">
                    <Cpu className="h-4 w-4 text-brand-blue" />
                  </div>
                )}
                
                {/* Message bubble */}
                <div className={`p-3 rounded-lg text-xs leading-relaxed ${
                  isBot 
                    ? 'bg-slate-900/60 border border-cyber-border text-slate-200 font-mono' 
                    : 'bg-brand-blue text-white rounded-br-none'
                }`}>
                  {/* Handle pre-formatted text elements */}
                  <div className="whitespace-pre-line">
                    {msg.text}
                  </div>
                  
                  {/* Render simulated timestamp */}
                  <span className="text-[8px] text-cyber-textMuted block text-right mt-1.5 font-mono">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick actions panel */}
        <div className="p-3 border-t border-cyber-border bg-slate-900/20 space-y-2">
          <span className="text-[9px] uppercase font-mono font-bold text-cyber-textMuted tracking-wider block">
            Command Shortcuts
          </span>
          <div className="flex flex-wrap gap-1.5">
            {promptShortcuts.map((shortcut) => (
              <button
                key={shortcut}
                onClick={() => {
                  sendCopilotMessage(shortcut);
                }}
                className="text-[9px] font-mono px-2 py-1 rounded bg-slate-900 border border-cyber-border hover:border-cyber-borderHover text-cyber-textMuted hover:text-slate-200 transition-all"
              >
                {shortcut}
              </button>
            ))}
          </div>
        </div>

        {/* User Input Drawer Footer */}
        <form onSubmit={handleSend} className="p-4 border-t border-cyber-border flex items-center gap-2 bg-slate-900/40">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-cyber-bg border border-cyber-border text-slate-200 py-2 px-3 rounded-md focus:outline-none focus:border-brand-blue text-xs font-mono"
            placeholder="Query telemetry, simulate bans, ask 'Why'..."
          />
          <button
            type="submit"
            className="h-8 w-8 rounded bg-brand-blue flex items-center justify-center text-white shrink-0 hover:bg-blue-600 transition-colors cursor-pointer"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>
      </div>
    </>
  );
};
export default AICopilot;
