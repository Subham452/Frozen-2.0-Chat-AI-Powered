

import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, User, Mic, Languages, Sparkles, 
  History, Menu, StopCircle, Globe, X 
} from 'lucide-react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useTranslation } from 'react-i18next';
import MarkDown from 'react-markdown';
import { askToAi } from '../api/aiServer';

const ChatApp = () => {
  // ================= STATE & LOGIC =================
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am your AI assistant Created by team TechGeeks. How can I help you today?", sender: "system", time: "10:00 AM" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);
  
  const { i18n } = useTranslation();
  const [languageCode, setLanguageCode] = useState('en-US');
  const [systemLang, setSystemLang] = useState("English");
  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false); // Mobile sidebar toggle

  // --- Speech Recognition ---
  const {
    transcript,
    listening,
    resetTranscript,
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  // --- Auto Scroll ---
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // --- Handlers ---
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input;
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // 1. Add User Message
    setMessages(prev => [...prev, { id: Date.now(), text: userText, sender: "me", time: timeNow }]);
    setInput("");
    resetTranscript();
    setIsLoading(true);

    // 2. Add "Thinking" Placeholder
    const aiTempId = Date.now() + 1;
    setMessages(prev => [...prev, { id: aiTempId, text: "Thinking...", sender: "system", time: timeNow, isTyping: true }]);

    try {
      const currentLang = systemLang ? languageCode : i18n.language;
      const aiResponse = await askToAi(userText, currentLang);

      // 3. Update with Real Response
      setMessages(prev => prev.map(msg =>
        msg.id === aiTempId ? { ...msg, text: aiResponse, isTyping: false } : msg
      ));
    } catch (err) {
      setMessages(prev => prev.map(msg =>
        msg.id === aiTempId ? { ...msg, text: "Error: Could not reach AI.", isTyping: false } : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleListing = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true });
    }
  };

  const languages = [
    { lCode: 'en', lang: "English" }, { lCode: 'hi', lang: "Hindi" },
    { lCode: 'es', lang: "Spanish" }, { lCode: 'fr', lang: "French" },
    { lCode: 'ar', lang: "Arabic" }, { lCode: 'bn', lang: "Bengali" },
    { lCode: 'ja', lang: "Japanese" }, { lCode: 'or', lang: "Odia" },
    { lCode: 'de', lang: "German" }, { lCode: 'zh', lang: "Chinese" },
    { lCode: 'ru', lang: "Russian" }, { lCode: 'ko', lang: "Korean" }
  ];

  // ================= UI RENDER =================
  return (
    <div className="flex h-screen overflow-hidden font-sans text-gray-100 bg-zinc-950 selection:bg-indigo-500/30">
      
      {/* --- SIDEBAR (Desktop & Mobile) --- */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-zinc-900/90 backdrop-blur-xl border-r border-zinc-800 transition-transform duration-300 md:relative md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-5 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/20">
                <Sparkles size={18} className="text-white" />
              </div>
              <h1 className="text-xl font-bold text-transparent bg-gradient-to-r from-white to-gray-400 bg-clip-text">
                Somali AI
              </h1>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="md:hidden text-zinc-400"><X size={20}/></button>
          </div>
          
          {/* History List */}
          <div className="flex-1 p-3 overflow-y-auto">
            <p className="px-3 mt-2 mb-2 text-xs font-semibold tracking-wider uppercase text-zinc-500">Recent Chats</p>
            {[1, 2, 3].map((i) => (
              <button key={i} className="flex items-center w-full gap-3 px-3 py-3 text-sm transition-all rounded-lg text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100 group">
                <History size={16} className="text-zinc-600 group-hover:text-indigo-400" />
                <span className="truncate">Project Discussion {i}</span>
              </button>
            ))}
          </div>

          {/* User Profile Footer */}
          <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center gap-3 p-2 transition-colors rounded-lg cursor-pointer hover:bg-zinc-800">
               <div className="flex items-center justify-center w-8 h-8 text-xs font-bold text-white rounded-full shadow-lg bg-gradient-to-tr from-emerald-500 to-teal-500">CS</div>
               <div className="flex-1 min-w-0">
                 <p className="text-sm font-medium truncate text-zinc-200">CodeStrom</p>
                 <p className="text-xs text-zinc-500">Pro Plan</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="relative flex flex-col flex-1 min-w-0">
        
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-4 border-b bg-zinc-950/80 backdrop-blur-md border-zinc-800/50">
          <div className="flex items-center gap-2 md:hidden">
            <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-zinc-400 hover:text-white"><Menu size={20} /></button>
            <span className="text-lg font-semibold">Somali AI</span>
          </div>
          <div className="hidden md:block"></div> {/* Spacer */}

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
              <Globe size={12} className={systemLang !== "English" ? "text-indigo-400" : ""} />
              <span className="hidden sm:inline">Language:</span>
              <span className="text-zinc-200">{systemLang}</span>
            </div>
            <button 
              onClick={() => setOpen(true)}
              className="p-2 transition-colors rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-white"
              title="Change Language"
            >
              <Languages size={20} />
            </button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 pt-20 pb-32 overflow-y-auto scroll-smooth">
          <div className="flex flex-col max-w-3xl gap-6 px-4 mx-auto sm:px-6">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 ${msg.sender === 'me' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Avatar */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 
                  ${msg.sender === 'me' 
                    ? 'bg-zinc-800' 
                    : 'bg-indigo-600 shadow-lg shadow-indigo-500/20'}`}>
                  {msg.sender === 'me' ? <User size={16} className="text-zinc-400" /> : <Sparkles size={16} className="text-white" />}
                </div>

                {/* Message Bubble */}
                <div className={`flex flex-col max-w-[85%] ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                  <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm
                    ${msg.sender === 'me' 
                      ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-tr-sm' 
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-200 rounded-tl-sm'
                    }`}>
                    
                    {msg.text === "Thinking..." ? (
                      <div className="flex gap-1.5 items-center h-5 px-1">
                        <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                        <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce"></div>
                      </div>
                    ) : (
                      // Using 'prose' for nice markdown rendering
                      <div className="prose-sm prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-zinc-950 prose-pre:border prose-pre:border-zinc-800">
                        <MarkDown>{msg.text}</MarkDown>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-zinc-500 mt-1 px-1">{msg.time}</span>
                </div>
              </div>
            ))}
            <div ref={scrollRef} />
          </div>
        </div>

        {/* Input Area (Floating) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-zinc-950 via-zinc-950/95 to-transparent">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSend} className="relative flex items-center gap-2 p-2 transition-all border shadow-2xl bg-zinc-900/90 backdrop-blur-xl border-zinc-800 rounded-2xl shadow-black/50 focus-within:ring-1 focus-within:ring-indigo-500/50">
              
              <button 
                type="button"
                onClick={handleToggleListing} 
                className={`p-3 rounded-xl transition-all ${listening 
                  ? 'bg-red-500/10 text-red-500 animate-pulse' 
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}
                title="Voice Input"
              >
                {listening ? <StopCircle size={22} /> : <Mic size={22} />}
              </button>

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={listening ? "Listening..." : "Message Somali AI..."}
                className="flex-1 py-2 text-sm bg-transparent border-none text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-0"
              />

              <button 
                type="submit" 
                disabled={isLoading || !input.trim()} 
                className={`p-3 rounded-xl transition-all duration-200 flex items-center justify-center
                  ${input.trim() && !isLoading
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 hover:scale-105' 
                    : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}`}
              >
                <Send size={20} />
              </button>
            </form>
            <p className="text-center text-[10px] text-zinc-600 mt-3 font-medium">
              AI can make mistakes. Please review responses.
            </p>
          </div>
        </div>
      </div>

      {/* --- LANGUAGE MODAL --- */}
      <Dialog open={open} onClose={() => setOpen(false)} className="relative z-50">
        <div className="fixed inset-0 transition-opacity bg-black/80 backdrop-blur-sm" aria-hidden="true" />
        
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex items-center justify-center min-h-full p-4">
            <DialogPanel className="relative w-full max-w-lg overflow-hidden text-left transition-all transform border shadow-2xl rounded-2xl bg-zinc-900 border-zinc-800">
              
              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                   <div className="p-3 text-indigo-400 rounded-full bg-indigo-500/10">
                     <Globe size={24} />
                   </div>
                   <div>
                     <DialogTitle as="h3" className="text-lg font-bold text-white">Select Language</DialogTitle>
                     <p className="text-sm text-zinc-400">Choose the language for AI responses.</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pr-2 overflow-y-auto sm:grid-cols-3 max-h-60 custom-scrollbar">
                  {languages.map((i, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => { setSystemLang(i.lang); setLanguageCode(i.lCode); }} 
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all border
                        ${systemLang === i.lang 
                          ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-900/20" 
                          : "bg-zinc-800/50 border-zinc-700/50 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-600 hover:text-white"
                        }`}
                    >
                      {i.lang}
                      {systemLang === i.lang && <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-row-reverse gap-3 px-6 py-4 border-t bg-zinc-950 border-zinc-800">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-5 py-2 text-sm font-medium text-white transition-colors bg-indigo-600 rounded-lg shadow-lg hover:bg-indigo-500 shadow-indigo-900/20"
                >
                  Confirm Selection
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-5 py-2 text-sm font-medium transition-colors text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>

            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default ChatApp;





