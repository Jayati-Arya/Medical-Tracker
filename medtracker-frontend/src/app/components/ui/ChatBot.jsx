"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Loader2, Sparkles, ChevronDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { sendChatMessage } from "@/lib/utils";

const NOISE_RE = /^(\[:|LPL[-\s].*LAB|DMC\s*-\s*\d+|IMPORTANT INSTRUCTIONS|CGHS|Test conducted|Page\s*\d+)/i;

function filteredSources(sources) {
  const seen = new Set();
  const out = [];
  for (const s of sources || []) {
    const sec = (s.section || "").trim();
    const txt = (s.sourceFilename || "").trim();
    if (sec && NOISE_RE.test(sec)) continue;
    if (!txt && !sec) continue;
    if (txt && NOISE_RE.test(txt)) continue;
    const key = s.documentId;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(s);
  }
  return out;
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Welcome to MedTracker AI \uD83D\uDC4B\n\nI can help you manage your health information.\n\nYou can ask me to:\n\n1. Schedule an appointment\n2. Track medications\n3. View medical reports\n4. Ask about values or trends in your reports\n\nWhat would you like to do today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sources, setSources] = useState([]);
  const [evidenceScore, setEvidenceScore] = useState(0);
  const [grounded, setGrounded] = useState(false);
  const [showSources, setShowSources] = useState(false);

  const bottomRef = useRef(null);
  const popupTimerRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showPopup) {
      popupTimerRef.current = setTimeout(() => setShowPopup(false), 5000);
    }
    return () => clearTimeout(popupTimerRef.current);
  }, [showPopup]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const openChat = () => {
    setShowPopup(false);
    clearTimeout(popupTimerRef.current);
    setOpen(true);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setShowSources(false);
    try {
      const data = await sendChatMessage(newMessages);
      const rawSources = Array.isArray(data.sources) ? data.sources : [];
      const clean = filteredSources(rawSources);
      const hasSources = clean.length > 0;
      setSources(clean);
      setEvidenceScore(typeof data.evidenceScore === "number" ? data.evidenceScore : 0);
      const isGrounded = hasSources && data.grounded === true;
      setGrounded(isGrounded);
      if (!isGrounded) setSources([]);
      setMessages([...newMessages, { role: "assistant", content: data.response || data.reply || "..." }]);
      if (data.action === "refresh_appointments") window.dispatchEvent(new Event("refreshAppointments"));
      if (data.action === "refresh_medications") window.dispatchEvent(new Event("refreshMedications"));
    } catch {
      setMessages([...newMessages, { role: "assistant", content: "AI service unavailable. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <>
      {showPopup && !open && (
        <div className="fixed bottom-24 right-4 md:right-6 z-[200] animate-in slide-in-from-bottom-4 fade-in duration-300">
          <div className="relative bg-slate-900 text-white rounded-2xl rounded-br-sm px-3 md:px-4 py-2.5 md:py-3 shadow-2xl max-w-[180px] md:max-w-[220px]">
            <button onClick={() => setShowPopup(false)} className="absolute -top-2 -right-2 w-5 h-5 bg-slate-600 hover:bg-slate-500 rounded-full flex items-center justify-center transition-colors">
              <X size={10} />
            </button>
            <div className="flex items-start gap-2">
              <Sparkles size={14} className="text-teal-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold leading-tight">MedTracker AI</p>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">Ask me to schedule, track meds, or view your reports!</p>
              </div>
            </div>
            <div className="absolute bottom-[-6px] right-4 w-3 h-3 bg-slate-900 rotate-45" />
          </div>
        </div>
      )}

      <button onClick={() => (open ? setOpen(false) : openChat())} className="fixed bottom-6 right-6 z-[200] w-14 h-14 bg-teal-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 hover:bg-teal-600 transition-all duration-200">
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>

      {open && (
        <div className="fixed bottom-20 md:bottom-24 right-4 md:right-6 w-[calc(100vw-2rem)] md:w-[360px] h-[70vh] md:h-[480px] max-h-[600px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden z-[200]">
          <div className="p-4 bg-slate-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center">
                <Sparkles size={14} className="text-teal-400" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">MedTracker AI</p>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest">Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="p-1.5 text-slate-400 hover:text-white transition-colors">
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`p-3 rounded-2xl text-sm max-w-[82%] leading-relaxed ${m.role === "user" ? "bg-teal-500 text-white ml-auto rounded-br-sm whitespace-pre-wrap" : "bg-white text-slate-900 shadow-sm border border-slate-100 rounded-bl-sm"}`}>
                {m.role === "user" ? (
                  m.content
                ) : (
                  <div className="prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0 prose-strong:text-slate-900 prose-headings:mt-2 prose-headings:mb-1">
                    <ReactMarkdown>{m.content}</ReactMarkdown>
                  </div>
                )}
                {m.role === "assistant" && grounded && sources.length > 0 && i === messages.length - 1 && (
                  <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-500">
                    <span>Grounded \u2713 \u00B7 {sources.length} sources \u00B7 {Math.round(evidenceScore * 100)}%</span>
                    <button onClick={() => setShowSources((v) => !v)} className="inline-flex items-center gap-0.5 text-teal-600 hover:text-teal-700 font-medium">
                      {showSources ? "Hide" : "Sources"} <ChevronDown size={12} className={`transition-transform ${showSources ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                )}
                {m.role === "assistant" && grounded && sources.length > 0 && showSources && i === messages.length - 1 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {sources.map((s, idx) => {
                      const label = s.sourceFilename || s.section || s.documentId?.slice(0, 8) || "doc";
                      const page = s.page ? ` p${s.page}` : "";
                      return (
                        <span key={idx} className="bg-teal-50 text-teal-700 border border-teal-100 text-[11px] px-2 py-0.5 rounded-full truncate max-w-[140px]" title={s.documentId}>
                          {label}{page}
                        </span>
                      );
                    })}
                  </div>
                )}
                {m.role === "assistant" && !grounded && i === messages.length - 1 && evidenceScore > 0 && evidenceScore < 0.15 && (
                  <div className="mt-2 text-xs text-amber-600">Low evidence ({Math.round(evidenceScore * 100)}%) \u2014 answer may be incomplete.</div>
                )}
              </div>
            ))}
            {loading && (
              <div className="bg-white text-slate-400 p-3 rounded-2xl rounded-bl-sm text-sm shadow-sm border border-slate-100 max-w-[82%] flex items-center gap-2">
                <Loader2 size={14} className="animate-spin" />
                <span className="text-xs">Thinking...</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="p-3 border-t border-slate-100 flex gap-2 bg-white">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) sendMessage(); }} placeholder="Ask about appointments, medications, reports, or your health data..." className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-500 transition-colors" />
            <button onClick={sendMessage} disabled={loading || !input.trim()} className="p-2 bg-teal-500 text-white rounded-xl disabled:opacity-40 hover:bg-teal-600 transition-colors">
              {loading ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
