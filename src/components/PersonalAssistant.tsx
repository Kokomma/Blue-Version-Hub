/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { useAppState } from "../context/StateContext";
import { ChatMessage } from "../types";
import { 
  Send, 
  Bot, 
  HelpCircle, 
  Sparkles, 
  UserSquare2, 
  CheckCircle,
  FileSpreadsheet,
  Terminal,
  RefreshCw,
  Clock
} from "lucide-react";

export const PersonalAssistant: React.FC = () => {
  const { currentUser } = useAppState();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested prompts based on the logged-in user's role and department
  const getRoleTriggers = () => {
    switch (currentUser?.role) {
      case "Leadership/Executive":
        return [
          "Outline policy brief on Niger State Power Sector Law 2024 licensing compliance.",
          "Prepare brief on state funding opportunities for rural hydro mini-grids.",
          "Draft strategic summary on unbundling grid distribution in Minna."
        ];
      case "HR/Admin":
        return [
          "Draft a personnel memo reminding staff of the leave hand-over compliance policy.",
          "Suggest NAPTIN training courses suitable for our grid engineering unit.",
          "Outline administrative checklist for conducting regulatory writing masterclass."
        ];
      case "Comms admin":
        return [
          "Draft a social media public notice warning DisCos against estimated billing capping infractions.",
          "Write press release template announcing agreement for the 50MW Minna Solar Farm.",
          "Suggest consumer dispute escalation flyers design concepts."
        ];
      default: // Staff / general
        return [
          "Suggest a checklist for logging embedded licensing applications in the registry.",
          "Help me draft a technical inspection memo for the Shirley mini-grid installation.",
          "Explain the consumer 3-step escalation pathway under the 2025 consumer regulations."
        ];
    }
  };

  useEffect(() => {
    // Load welcoming prompt
    const initialText = `Hello, ${currentUser?.name || "Officer"}. I am your role-aware NSERC Regulatory Copilot.
    
As a **${currentUser?.role || "Staff member"}** in the **${currentUser?.department || "General"}** department, I am pre-configured to assist you with targeted statutory frameworks, regulatory templates, and registry workflows.

How can I support your regulatory duties today?`;

    setMessages([
      {
        id: "init-1",
        sender: "assistant",
        text: initialText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [currentUser]);

  // Scroll to bottom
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
      const response = await fetch("/api/gemini/staff-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          staffMember: currentUser
        })
      });

      if (!response.ok) {
        throw new Error("Failed to get AI response");
      }

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "assistant",
        text: data.text || "I was unable to formulate a response. Please check API parameters.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e) {
      console.error(e);
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: "assistant",
        text: `⚠️ **AI Integration Offline:** Could not establish connection to the Gemini API server. Please verify your \`GEMINI_API_KEY\` secret configuration in the AI Studio Secrets panel.\n\n*Offline Fallback Note: You are registered as **${currentUser?.role}**. Try configuring your secrets to activate full regulatory reasoning.*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-140px)] animate-fade-in" id="personal-assistant-module">
      
      {/* Title */}
      <div className="shrink-0">
        <h2 className="text-xl font-serif text-brand-blue font-bold tracking-tight">
          Personal AI Regulatory Assistant
        </h2>
        <p className="text-xs text-brand-muted mt-1">
          Internal administrative copilot context-optimized for your NSERC deployment and civil duties.
        </p>
      </div>

      {/* Main chat window and controls split */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Chat log box */}
        <div className="lg:col-span-3 bg-white rounded-[4px] border border-brand-border flex flex-col h-full overflow-hidden shadow-2xs">
          
          {/* Active Mode header */}
          <div className="bg-[#F7F6F2] border-b border-brand-border px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse"></span>
              <span className="text-xs font-bold font-mono text-brand-ink uppercase">
                Active System Instruction: {currentUser?.role} Co-pilot Mode
              </span>
            </div>
            <div className="text-[10px] font-mono text-brand-muted uppercase tracking-widest flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5" />
              Gemini-3.5-Flash
            </div>
          </div>

          {/* Message scroll container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.sender !== "user" && (
                  <div className="w-8 h-8 rounded-[4px] bg-brand-blue text-white flex items-center justify-center font-bold text-xs border border-brand-blue-dark shrink-0">
                    <Bot className="w-4 h-4 text-brand-gold" />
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

                {m.sender === "user" && (
                  <div className="w-8 h-8 rounded-[4px] bg-brand-gold text-white flex items-center justify-center font-bold text-xs border border-brand-gold shrink-0">
                    <UserSquare2 className="w-4 h-4 text-brand-ink" />
                  </div>
                )}
              </div>
            ))}
            
            {loading && (
              <div className="flex gap-3.5 items-center">
                <div className="w-8 h-8 rounded-[4px] bg-brand-blue text-white flex items-center justify-center border shrink-0 animate-spin">
                  <RefreshCw className="w-4 h-4 text-brand-gold" />
                </div>
                <div className="bg-[#F7F6F2]/30 text-xs text-brand-muted italic py-2 px-4 rounded border border-dashed border-brand-border">
                  NSERC AI Ingest node formulating regulatory response...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Form input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-4 border-t border-brand-border bg-[#F7F6F2]/30 flex gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about NSERC rules, templates, or ${currentUser?.department.split(" ")[0]} assignments...`}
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

        {/* Right column: Preloaded suggested regulatory directives */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-5 rounded-[4px] border border-brand-border space-y-4">
            <h3 className="text-xs font-bold text-brand-ink uppercase font-mono tracking-wider border-b border-brand-border pb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              Role Quick Directives
            </h3>
            <p className="text-[11px] text-brand-muted leading-relaxed">
              Based on your security role as a <strong>{currentUser?.role}</strong>, here are recommended prompt directives:
            </p>
            <div className="space-y-2">
              {getRoleTriggers().map((t, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(t)}
                  className="w-full text-left p-3 bg-[#F7F6F2] hover:bg-blue-50 border border-brand-border hover:border-brand-blue rounded-[4px] text-[11px] text-brand-ink leading-normal transition-all"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 rounded-[4px] border border-brand-border space-y-3">
            <h4 className="text-[10px] font-bold text-brand-muted uppercase font-mono">Commission Guidelines</h4>
            <div className="space-y-2 text-[11px] text-brand-muted">
              <div className="flex gap-1.5 items-start">
                <CheckCircle className="w-3.5 h-3.5 text-brand-success shrink-0 mt-0.5" />
                <span>Conversations are private to your secure session.</span>
              </div>
              <div className="flex gap-1.5 items-start">
                <CheckCircle className="w-3.5 h-3.5 text-brand-success shrink-0 mt-0.5" />
                <span>Tuned directly to current Niger State legal codes.</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
