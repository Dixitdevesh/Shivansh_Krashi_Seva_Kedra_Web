import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMicrophone, HiOutlinePaperAirplane, HiOutlineSparkles } from 'react-icons/hi';

const SYSTEM_PROMPT = `You are "Krashi AI" — the AI farming advisor for Shivansh Krashi Seva Kendra.`;

const quickPrompts = [
  { label: '🌾 Wheat fertilizer', text: 'Best fertilizer for wheat crop' },
  { label: '🐛 Pest solution', text: 'How to control pests in crops' },
  { label: '🌱 Growth tips', text: 'Tips to improve crop growth and yield' },
  { label: '🌻 Mustard guide', text: 'Complete guide for mustard farming' },
  { label: '🧪 Soil health', text: 'How to improve soil fertility' },
  { label: '💧 Irrigation', text: 'Best irrigation practices for Rabi season' },
];

// Offline smart responses (fallback when both backend & Gemini fail)
const smartResponses = {
  wheat: `🌾 **Wheat Farming Guide**\n\n**Seeds:** Pioneer P3502 Hybrid — high yield, drought-resistant\n\n**Fertilizer Schedule:**\n• At sowing → Crystal DAP (50 kg/acre)\n• After 21 days → Urea (25 kg/acre)\n• After 45 days → Crystal NPK 19:19:19\n\n**Pest Control:**\n• Aphids → Bayer Confidor (0.5 ml/liter)\n• Leaf blight → Bayer Nativo\n\n📞 9927584247`,
  pest: `🛡️ **Pest Control Guide**\n\n**Sucking Pests:** Bayer Confidor — 0.5-1 ml/liter\n**Stem Borer:** Bayer Solomon — 2 ml/liter\n**Fungal Diseases:** Bayer Nativo — 0.5 gm/liter\n\n📞 9927584247`,
  fertilizer: `🧪 **Fertilizer Guide**\n\n**At Sowing:** Crystal DAP — 50 kg/acre\n**After 25 Days:** Crystal NPK 19:19:19\n**After 50 Days:** Urea top dressing\n\n📞 9927584247`,
  default: `🙏 I can help with:\n\n🌾 Crop guides • 🧪 Fertilizers • 🛡️ Pest Control • 🌱 Seeds\n\nTry: "Best fertilizer for wheat" or "How to control aphids"\n\n📞 9927584247`,
};

const getOfflineResponse = (msg) => {
  const m = msg.toLowerCase();
  if (/wheat|गेहूं|gehu/i.test(m)) return smartResponses.wheat;
  if (/pest|insect|कीट|bug|spray|control|bayer/i.test(m)) return smartResponses.pest;
  if (/fertiliz|खाद|urea|dap|npk|crystal/i.test(m)) return smartResponses.fertilizer;
  return smartResponses.default;
};

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      content: '🙏 Namaste! I\'m **Krashi AI** — your smart farming advisor.\n\nAsk me anything about crops, fertilizers, pest control, or seeds. I\'m powered by Google Gemini and ready to help! 🌾'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice not supported. Try Chrome browser.');
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setInput(text);
      setTimeout(() => sendMessage(text), 300);
    };
    rec.onerror = () => setIsListening(false);
    rec.start();
  };

  const sendMessage = async (text) => {
    const userMessage = text || input;
    if (!userMessage.trim() || isLoading) return;

    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      // Call secure Python backend proxy
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: messages.slice(-8),
        }),
      });

      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();
      
      if (data.response) {
        setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
      } else {
        throw new Error('Empty response');
      }
    } catch (err) {
      console.log('Backend proxy unavailable:', err.message);
      
      // Local dev fallback using direct API call if key exists
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (apiKey) {
        try {
          const contents = messages.slice(-8).map(m => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
          }));
          contents.push({ role: 'user', parts: [{ text: userMessage }] });

          const fallbackRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
              contents,
              generationConfig: { temperature: 0.7, topP: 0.9, maxOutputTokens: 800 }
            })
          });

          if (!fallbackRes.ok) throw new Error('Direct API failed');
          const fallbackData = await fallbackRes.json();
          const text = fallbackData.candidates?.[0]?.content?.parts?.[0]?.text;
          
          if (text) {
            setMessages(prev => [...prev, { role: 'ai', content: text }]);
            setIsLoading(false);
            return;
          }
        } catch (fallbackErr) {
          console.log('Direct fallback failed:', fallbackErr.message);
        }
      }

      console.log('Using offline smart responses.');
      const response = getOfflineResponse(userMessage);
      setMessages(prev => [...prev, { role: 'ai', content: response }]);
    } finally {
      setIsLoading(false);
    }
  };

  const renderText = (text) => {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <span key={i}>
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="text-white/90 font-semibold">{part.slice(2, -2)}</strong>;
            }
            return <span key={j}>{part}</span>;
          })}
          {i < text.split('\n').length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <section id="ai-assistant" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="section-tag mx-auto w-fit">
            <HiOutlineSparkles className="text-[#00FF9C]" size={12} />
            Powered by Gemini
          </div>
          <h2 className="section-title">Ask Your Farming Question</h2>
          <p className="text-white/30 text-sm mt-1.5 max-w-md mx-auto">Get instant AI-powered advice on crops, fertilizers, pest control & more</p>
        </motion.div>

        {/* Suggestion Chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-5 overflow-x-auto pb-2 scroll-container"
        >
          {quickPrompts.map((p, i) => (
            <button key={i} onClick={() => sendMessage(p.text)}
              className="scroll-item px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-white/35 text-[11px] font-semibold hover:text-[#00FF9C] hover:border-[rgba(0,255,156,0.2)] hover:bg-white/[0.05] transition-all duration-300"
            >
              {p.label}
            </button>
          ))}
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="glass-card-static overflow-hidden"
        >
          {/* Chat Header */}
          <div className="flex items-center gap-3 px-5 py-3.5 border-b border-white/[0.04] bg-white/[0.01]">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00FF9C] to-[#0B3D2E] flex items-center justify-center shadow-[0_0_16px_rgba(0,255,156,0.1)]">
              <HiOutlineSparkles className="text-[#050505]" size={16} />
            </div>
            <div className="flex-1">
              <p className="text-white font-bold text-sm tracking-tight">Krashi AI</p>
              <p className="text-white/20 text-[10px] font-medium">✨ Gemini-Powered</p>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00FF9C]/[0.06] border border-[#00FF9C]/10">
              <div className="w-1.5 h-1.5 rounded-full bg-[#00FF9C] animate-pulse" />
              <span className="text-[#00FF9C]/60 text-[9px] font-bold uppercase tracking-wider">Live</span>
            </div>
          </div>

          {/* Messages */}
          <div className="h-[380px] overflow-y-auto p-5 space-y-4 scrollbar-thin">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-2.5`}
                >
                  {msg.role === 'ai' && (
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00FF9C]/15 to-[#0B3D2E]/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <HiOutlineSparkles className="text-[#00FF9C]/50" size={12} />
                    </div>
                  )}
                  <div className={`max-w-[80%] ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
                    <div className="text-[13px] text-white/70 whitespace-pre-wrap leading-[1.7]">
                      {renderText(msg.content)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00FF9C]/15 to-[#0B3D2E]/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <HiOutlineSparkles className="text-[#00FF9C]/50 animate-spin" size={12} />
                </div>
                <div className="chat-bubble-ai flex items-center gap-2 px-5 py-3">
                  <div className="loading-dot w-1.5 h-1.5 rounded-full bg-[#00FF9C]/50" />
                  <div className="loading-dot w-1.5 h-1.5 rounded-full bg-[#00FF9C]/50" />
                  <div className="loading-dot w-1.5 h-1.5 rounded-full bg-[#00FF9C]/50" />
                  <span className="text-white/15 text-[10px] ml-2">Thinking...</span>
                </div>
              </motion.div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="flex items-center gap-2.5 p-4 border-t border-white/[0.04] bg-white/[0.01]">
            <button onClick={startListening}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                isListening
                  ? 'bg-red-500/15 border border-red-500/30 text-red-400 animate-pulse shadow-[0_0_16px_rgba(239,68,68,0.15)]'
                  : 'bg-white/[0.03] border border-white/[0.05] text-white/25 hover:text-[#00FF9C] hover:border-[rgba(0,255,156,0.15)] hover:bg-white/[0.05]'
              }`}>
              <HiOutlineMicrophone size={18} />
            </button>

            <div className="flex-1 relative">
              <input type="text" value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
                placeholder={isListening ? '🎤 Listening...' : 'Ask about crops, fertilizers, pests...'}
                className="glass-input py-3 text-sm pr-3"
                disabled={isListening || isLoading}
              />
            </div>

            <button onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
              className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00FF9C] to-[#00cc7d] flex items-center justify-center text-[#050505] transition-all duration-300 hover:shadow-[0_0_24px_rgba(0,255,156,0.25)] hover:scale-105 active:scale-95 disabled:opacity-15 disabled:cursor-not-allowed disabled:hover:scale-100 flex-shrink-0">
              <HiOutlinePaperAirplane size={16} className="rotate-90" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIAssistant;
