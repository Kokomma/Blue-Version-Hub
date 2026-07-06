/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { ChatMessage } from "../types";
import { 
  Send, 
  HelpCircle, 
  Sparkles, 
  Scale, 
  BookOpen, 
  ChevronRight,
  ShieldAlert,
  Bot,
  RefreshCw,
  Clock
} from "lucide-react";

export const PublicAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Official Regulatory Citation Cards
  const CITATIONS = [
    {
      id: "cite-1",
      title: "Niger State Power Law 2024 (Sect. 4)",
      scope: "State Mini-Grids",
      text: "Grants NSERC exclusive jurisdiction to license and regulate statewide mini-grid generation, distribution, and independent networks under 1MW."
    },
    {
      id: "cite-2",
      title: "Electricity Act 2023 (Sect. 63)",
      scope: "National Unbundling",
      text: "Allows state-level regulatory commissions to unbundle and manage state electricity markets concurrently with national agencies."
    },
    {
      id: "cite-3",
      title: "NSERC Capped Billing Code (Sect. 8)",
      scope: "Estimated Bills",
      text: "Mandates strict monthly price ceilings for unmetered customers based on historical substation performance to curb arbitrary billing."
    },
    {
      id: "cite-4",
      title: "Consumer Redress Regulations (Sect. 15)",
      scope: "Dispute Resolution",
      text: "Establishes a 3-step consumer escalation pathway (DisCo first, NSERC CDRP second, arbitration third) for rapid dispute mediation."
    }
  ];

  const suggestedQuestions = [
    "What are my rights as an unmetered consumer under the 2025 Capped Billing Code?",
    "How can I apply for a mini-grid license under the Niger State Power Law 2024?",
    "How does the federal Electricity Act 2023 empower Niger State?"
  ];

  useEffect(() => {
    setMessages([
      {
        id: "public-init",
        sender: "assistant",
        text: `Welcome to the Niger State Electricity Regulatory Commission (NSERC) Public Assistance portal.

I am our public regulatory chatbot, preloaded with state power laws and consumer codes to answer questions about:
⚡ **Consumer Rights & Estimated Billing Caps**
⚡ **Independent Mini-grid Licensing Processes**
⚡ **Mediation pathways for utility disputes**

You do not need an official login session to use this portal. Feel free to ask a question below or click any of the official legislative citations on the right to learn more!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/public-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg]
        })
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "assistant",
        text: data.text || "Unable to formulate response. Connection error.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e) {
      console.error(e);
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: "assistant",
        text: `⚠️ **Public AI Node Offline:** Could not route public request through our server proxy. To resolve this:
        
1. Make sure the \`GEMINI_API_KEY\` environment secret is set in your AI Studio Secrets Panel.
2. The server-side Gemini endpoint will process questions automatically with citations.

*Offline Information: You can consult the official legislative citations in the side panel for instant references.*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-140px)] animate-fade-in" id="public-assistant-panel">
      
      {/* Title */}
      <div className="shrink-0">
        <h2 className="text-xl font-serif text-brand-blue font-bold tracking-tight">
          Public Regulatory & Consumer Assistant
        </h2>
        <p className="text-xs text-brand-muted mt-1">
          Open-access informational copilot for citizens, investors, and operators in the Niger State electricity market.
        </p>
      </div>

      {/* Main split */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Chat window */}
        <div className="lg:col-span-3 bg-white rounded-[4px] border border-brand-border flex flex-col h-full overflow-hidden shadow-2xs">
          
          <div className="bg-[#F7F6F2] border-b border-brand-border px-4 py-3 flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-brand-ink uppercase flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-brand-blue" />
              Open Regulatory Information Node
            </span>
            <span className="text-[10px] font-mono text-[#2F6F5E] bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded uppercase font-bold">
              ✓ Citizen Safe Access
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender !== "user" && (
                  <div className="w-8 h-8 rounded-[4px] bg-brand-surface border border-brand-border flex items-center justify-center shrink-0">
                    <Scale className="w-4 h-4 text-brand-blue" />
                  </div>
                )}
                
                <div className="flex flex-col max-w-[80%]">
                  <div
                    className={`p-4 rounded-[4px] text-xs leading-relaxed whitespace-pre-wrap ${
                      m.sender === "user"
                        ? "bg-brand-blue text-white border border-brand-blue-dark"
                        : "bg-[#F7F6F2]/60 text-brand-ink border border-brand-border"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] font-mono text-brand-muted mt-1 self-start flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {m.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3.5 items-center">
                <div className="w-8 h-8 rounded-[4px] bg-brand-surface border border-brand-border flex items-center justify-center shrink-0 animate-spin">
                  <RefreshCw className="w-4 h-4 text-brand-blue" />
                </div>
                <div className="bg-[#F7F6F2]/30 text-xs text-brand-muted italic py-2 px-4 rounded border border-dashed border-brand-border">
                  Accessing NSERC statutory knowledge bases...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Question inputs */}
          <div className="p-4 bg-[#F7F6F2]/30 border-t border-brand-border space-y-3">
            
            {/* Clickable suggested questions */}
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="bg-white border border-brand-border hover:border-brand-blue text-brand-ink hover:bg-blue-50/20 px-2.5 py-1.5 rounded text-[11px] font-medium transition-all text-left max-w-full truncate"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Typing Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="flex gap-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about tariffs, unmetered caps, solar licensing, or dispute escalations..."
                className="flex-1 bg-white border border-brand-border rounded-[4px] px-3.5 py-2.5 text-xs text-brand-ink outline-none focus:border-brand-blue"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-4 py-2.5 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-[4px] flex items-center justify-center transition-all disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Right side: Citations and Reference Cards */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto max-h-full">
          <div className="bg-white p-5 rounded-[4px] border border-brand-border space-y-3">
            <h3 className="text-xs font-bold text-brand-ink uppercase font-mono tracking-wider border-b border-brand-border pb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-brand-gold" />
              Legislative Citations
            </h3>
            <p className="text-[11px] text-brand-muted leading-relaxed">
              These verified codes are indexed within our regulatory database. Click any citation card to automatically query details.
            </p>
            <div className="space-y-3">
              {CITATIONS.map((cite) => (
                <button
                  key={cite.id}
                  onClick={() => handleSend(`Can you elaborate on ${cite.title} regarding ${cite.scope}?`)}
                  className="w-full text-left p-3.5 bg-[#F7F6F2] hover:bg-blue-50/40 border border-brand-border hover:border-brand-blue rounded-[4px] space-y-1 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono font-bold uppercase text-[#2F6F5E]">
                      {cite.scope}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-brand-muted group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <h4 className="text-xs font-bold text-brand-ink font-serif leading-tight">
                    {cite.title}
                  </h4>
                  <p className="text-[11px] text-brand-muted leading-relaxed">
                    {cite.text}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
