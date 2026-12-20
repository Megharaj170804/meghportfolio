import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BatteryCharging,
  Bot,
  Check,
  Copy,
  Github,
  Grid2x2,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  PhoneCall,
  PhoneOff,
  Send,
  Signal,
  Sparkles,
  Target,
  Terminal,
  Trophy,
  UserRound,
  Wifi,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ACHIEVEMENTS, PROFILE, PROJECTS } from '@/data/portfolioData';
import { playGtaSound } from '@/lib/gtaSound';
import { getLocalPortfolioReply } from '@/lib/portfolioChat';

type PhoneApp = 'contacts' | 'missions' | 'messages' | 'apps';

interface ChatMessage {
  id: number;
  sender: 'megh' | 'user';
  text: string;
}

interface InteractivePhoneProps {
  onCopyValue: (field: 'email' | 'phone', value: string, label: string) => void;
  copiedField: 'email' | 'phone' | null;
}

const CALL_TIMER_INTERVAL_MS = 1000;
const CLOCK_REFRESH_INTERVAL_MS = 30000;
const MAX_CHAT_LENGTH = 400;

const QUICK_PROMPTS = [
  'His experience?',
  'All projects?',
  'Core stack?',
  'DevPilot?',
  'ThreadAI?',
  'Open to work?',
  'Best contact?',
] as const;

function getIstClock(): string {
  try {
    return new Date().toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  } catch {
    return '5G';
  }
}

function formatCallDuration(seconds: number): string {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

const InteractivePhone: React.FC<InteractivePhoneProps> = ({
  onCopyValue,
  copiedField,
}) => {
  const [activeApp, setActiveApp] = useState<PhoneApp>('contacts');
  const [istTime, setIstTime] = useState<string>(getIstClock);
  const [callingLabel, setCallingLabel] = useState<string | null>(null);
  const [callSeconds, setCallSeconds] = useState<number>(0);
  const [chatInput, setChatInput] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [aiMode, setAiMode] = useState<'unknown' | 'gemini' | 'local'>('unknown');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'megh',
      text: `Hey! I’m ${PROFILE.shortName}’s portfolio assistant. Ask me anything about his projects, skills, experience, or how to reach him!`,
    },
  ]);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const clockId = window.setInterval(() => {
      setIstTime(getIstClock());
    }, CLOCK_REFRESH_INTERVAL_MS);
    return () => window.clearInterval(clockId);
  }, []);

  useEffect(() => {
    if (!callingLabel) {
      return;
    }
    setCallSeconds(0);
    const timerId = window.setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, CALL_TIMER_INTERVAL_MS);
    return () => window.clearInterval(timerId);
  }, [callingLabel]);

  useEffect(() => {
    if (activeApp === 'messages' && chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, activeApp]);

  const switchApp = (app: PhoneApp) => {
    playGtaSound('click');
    setCallingLabel(null);
    setActiveApp(app);
  };

  const handlePlaceCall = (label: string) => {
    playGtaSound('send');
    setCallingLabel(label);
  };

  const sendChatMessage = async (rawText: string) => {
    const text = rawText.trim().slice(0, MAX_CHAT_LENGTH);
    if (!text || isTyping) {
      return;
    }

    playGtaSound('send');
    const userMsg: ChatMessage = { id: Date.now(), sender: 'user', text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setChatInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: nextHistory.slice(-6).map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = (await response.json()) as {
        configured?: boolean;
        reply?: string | null;
      };

      if (data.configured && data.reply) {
        setAiMode('gemini');
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, sender: 'megh', text: data.reply as string },
        ]);
      } else {
        setAiMode('local');
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, sender: 'megh', text: getLocalPortfolioReply(text) },
        ]);
      }
    } catch {
      setAiMode('local');
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'megh', text: getLocalPortfolioReply(text) },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="w-full max-w-[330px] rounded-[2rem] bg-black p-2.5 border-[3px] border-white/25 shadow-[0_0_0_2px_#ff2e93,0_24px_60px_rgba(0,0,0,0.75)]">
      <div className="rounded-[1.6rem] overflow-hidden bg-gradient-to-b from-[#1f1630] via-[#13101e] to-[#0b0a0f] border border-white/15 flex flex-col">
        {/* Top Speaker Pill & Live Status Bar */}
        <div className="bg-black/80 px-5 pt-2 pb-2 flex flex-col gap-1.5">
          <div className="flex justify-center">
            <span className="h-1 w-14 rounded-full bg-white/20" aria-hidden="true" />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-white/85">
            <span className="text-vice-gold font-bold">vOS · {istTime}</span>
            <div className="flex items-center gap-1.5">
              <Signal className="h-3 w-3 text-vice-green" />
              <Wifi className="h-3 w-3 text-vice-cyan" />
              <BatteryCharging className="h-3.5 w-3.5 text-vice-green" />
            </div>
          </div>
        </div>

        {/* Dynamic App Header */}
        <div className="px-4 py-3 border-b border-white/10 bg-gradient-to-r from-vice-pink/30 to-vice-orange/20 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[9.5px] font-mono uppercase tracking-widest text-vice-gold truncate flex items-center gap-1.5">
              {callingLabel ? (
                'Active Call · Encrypted'
              ) : activeApp === 'contacts' ? (
                'Contacts · Quick Dial'
              ) : activeApp === 'missions' ? (
                'Mission Log · Live Tracker'
              ) : activeApp === 'messages' ? (
                <>
                  <Sparkles className="h-2.5 w-2.5 text-vice-cyan" />
                  <span>{aiMode === 'gemini' ? 'Gemini AI · Profile Bot' : 'Portfolio AI Chat'}</span>
                </>
              ) : (
                'Apps · Quick Shortcuts'
              )}
            </p>
            <h3 className="font-display text-xl uppercase tracking-wider text-white gta-text-outline-sm leading-tight mt-0.5">
              {activeApp === 'messages' ? `${PROFILE.shortName} AI Bot` : `${PROFILE.shortName}’s Phone`}
            </h3>
          </div>
          {activeApp !== 'contacts' && !callingLabel && (
            <button
              type="button"
              onClick={() => switchApp('contacts')}
              className="px-2 py-1 bg-black/65 border border-white/20 text-[9.5px] font-mono uppercase text-white/80 hover:text-vice-gold hover:border-vice-gold shrink-0"
            >
              Back
            </button>
          )}
        </div>

        {/* Rectangular Smartphone Screen Body */}
        <div className="p-3.5 h-[430px] flex flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            {callingLabel ? (
              <motion.div
                key="calling"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center gap-5 text-center"
              >
                <div className="relative">
                  <span className="animate-ping absolute inset-0 rounded-full bg-vice-green/35" />
                  <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-vice-green/20 border-2 border-vice-green text-vice-green">
                    <PhoneCall className="h-8 w-8" />
                  </span>
                </div>
                <div>
                  <p className="font-display text-3xl uppercase text-white tracking-wider">
                    {callingLabel}
                  </p>
                  <p className="font-mono text-xs text-vice-gold mt-1">
                    {formatCallDuration(callSeconds)} · Connecting...
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-vice-green text-black border border-black text-xs font-mono font-bold uppercase hover:opacity-90"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call Real #
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      playGtaSound('click');
                      setCallingLabel(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-vice-red text-white border border-black text-xs font-mono font-bold uppercase hover:opacity-90"
                  >
                    <PhoneOff className="h-3.5 w-3.5" />
                    End
                  </button>
                </div>
              </motion.div>
            ) : activeApp === 'contacts' ? (
              /* DEFAULT VIEW: matches original Contacts layout on 1st visit */
              <motion.div
                key="contacts"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="flex-1 flex flex-col justify-between gap-2.5 overflow-y-auto gta-scroll pr-0.5"
              >
                <div className="space-y-2.5">
                  {/* Email */}
                  <div className="bg-black/65 border border-white/15 p-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-2 bg-vice-pink/20 border border-vice-pink/40 text-vice-pink shrink-0">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase text-white/60">Email</div>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="text-xs font-semibold text-white hover:text-vice-gold truncate block"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => onCopyValue('email', PROFILE.email, 'Email')}
                      aria-label="Copy email address"
                      className="shrink-0 h-8 w-8 text-white hover:text-vice-gold"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-vice-green" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {/* Phone */}
                  <div className="bg-black/65 border border-white/15 p-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <button
                        type="button"
                        onClick={() => handlePlaceCall(PROFILE.shortName)}
                        title="Simulate quick call"
                        aria-label="Simulate calling Megharaj"
                        className="p-2 bg-vice-cyan/20 border border-vice-cyan/40 text-vice-cyan hover:bg-vice-cyan hover:text-black transition-colors shrink-0"
                      >
                        <Phone className="h-4 w-4" />
                      </button>
                      <div className="min-w-0">
                        <div className="text-[10px] font-mono uppercase text-white/60">Phone</div>
                        <a
                          href={`tel:${PROFILE.phone}`}
                          className="text-xs font-semibold text-white hover:text-vice-gold block"
                        >
                          {PROFILE.phone}
                        </a>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => onCopyValue('phone', PROFILE.phone, 'Phone number')}
                      aria-label="Copy phone number"
                      className="shrink-0 h-8 w-8 text-white hover:text-vice-gold"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-vice-green" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  {/* Location */}
                  <div className="bg-black/65 border border-white/15 p-3 flex items-center gap-2.5">
                    <div className="p-2 bg-vice-orange/20 border border-vice-orange/40 text-vice-orange shrink-0">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase text-white/60">Location</div>
                      <div className="text-xs font-semibold text-white">{PROFILE.location}</div>
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="bg-vice-green/10 border border-vice-green/35 p-3 space-y-1">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-vice-green uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-vice-green" />
                      <span>Replies within 24 hours</span>
                    </div>
                    <p className="text-[11px] text-white/75 leading-relaxed">
                      Based in Pune, Maharashtra (IST · UTC+5:30). Available for technical discussions, product builds, and engineering opportunities.
                    </p>
                  </div>
                </div>

                {/* Social Apps */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => playGtaSound('hover')}
                    className="flex items-center justify-center gap-1.5 py-2.5 bg-white/10 border border-white/20 text-[11px] font-mono uppercase text-white hover:bg-vice-cyan hover:text-black transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => playGtaSound('hover')}
                    className="flex items-center justify-center gap-1.5 py-2.5 bg-white/10 border border-white/20 text-[11px] font-mono uppercase text-white hover:bg-vice-pink hover:text-white transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </motion.div>
            ) : activeApp === 'missions' ? (
              <motion.div
                key="missions"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="flex-1 flex flex-col gap-2.5 min-h-0"
              >
                {/* Live Progress Summary */}
                <div className="grid grid-cols-3 gap-1.5 text-center shrink-0">
                  <div className="bg-black/75 border border-white/15 py-2">
                    <div className="font-display text-lg text-vice-green leading-none">
                      {PROJECTS.filter((p) => p.status !== 'in-progress').length}
                    </div>
                    <div className="text-[9px] font-mono uppercase text-white/60 mt-0.5">Passed</div>
                  </div>
                  <div className="bg-black/75 border border-white/15 py-2">
                    <div className="font-display text-lg text-vice-cyan leading-none">
                      {PROJECTS.filter((p) => p.status === 'in-progress').length}
                    </div>
                    <div className="text-[9px] font-mono uppercase text-white/60 mt-0.5">Active</div>
                  </div>
                  <div className="bg-black/75 border border-white/15 py-2">
                    <div className="font-display text-lg text-vice-gold leading-none">
                      {ACHIEVEMENTS.length}
                    </div>
                    <div className="text-[9px] font-mono uppercase text-white/60 mt-0.5">Trophies</div>
                  </div>
                </div>

                {/* Scrollable Mission List */}
                <div className="flex-1 min-h-0 overflow-y-auto gta-scroll space-y-2 pr-1">
                  {PROJECTS.map((project) => {
                    const isStory = project.missionType === 'story';
                    const isActive = project.status === 'in-progress';
                    return (
                      <div
                        key={project.id}
                        className={`bg-black/70 border p-2.5 flex items-center justify-between gap-2 ${
                          isStory ? 'border-vice-gold/45' : 'border-white/15'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase ${
                                isStory
                                  ? 'bg-vice-gold text-black'
                                  : 'bg-white/15 text-vice-cyan'
                              }`}
                            >
                              {isStory ? 'Story' : 'Side'}
                            </span>
                            {isActive && (
                              <span className="text-[8px] font-mono uppercase text-vice-cyan font-bold">
                                In Progress
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-semibold text-white truncate mt-1">
                            {project.title}
                          </div>
                        </div>

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => playGtaSound('click')}
                            aria-label={`Open ${project.title}`}
                            className="p-1.5 bg-white/10 border border-white/20 text-vice-gold hover:bg-vice-gold hover:text-black transition-colors shrink-0"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    );
                  })}

                  {/* Featured Trophy mini card */}
                  {ACHIEVEMENTS[0] && (
                    <div className="bg-vice-gold/10 border border-vice-gold/50 p-2.5 flex items-center gap-2.5">
                      <Trophy className="h-4 w-4 text-vice-gold shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[9px] font-mono uppercase text-vice-gold font-bold">
                          Top Trophy · {ACHIEVEMENTS[0].outcome}
                        </div>
                        <div className="text-xs font-semibold text-white truncate">
                          {ACHIEVEMENTS[0].projectName ?? ACHIEVEMENTS[0].title}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : activeApp === 'messages' ? (
              /* UPGRADED AI PORTFOLIO CHATBOT */
              <motion.div
                key="messages"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="flex-1 flex flex-col gap-2.5 min-h-0"
              >
                {/* Messages Thread */}
                <div
                  ref={chatScrollRef}
                  className="flex-1 min-h-0 overflow-y-auto gta-scroll space-y-2.5 pr-1.5"
                >
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-1.5 ${
                        msg.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {msg.sender === 'megh' && (
                        <span className="h-5 w-5 rounded-full bg-vice-pink/25 border border-vice-pink/60 text-vice-gold flex items-center justify-center shrink-0 mb-0.5">
                          <Bot className="h-3 w-3" />
                        </span>
                      )}
                      <div
                        className={`max-w-[82%] px-3 py-2 text-xs leading-relaxed border ${
                          msg.sender === 'user'
                            ? 'bg-gradient-to-br from-vice-pink/40 to-vice-orange/30 border-vice-pink/60 text-white rounded-tl-xl rounded-tr-xl rounded-bl-xl'
                            : 'bg-black/80 border-white/15 text-white/92 rounded-tl-xl rounded-tr-xl rounded-br-xl'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex items-end gap-1.5 justify-start">
                      <span className="h-5 w-5 rounded-full bg-vice-pink/25 border border-vice-pink/60 text-vice-gold flex items-center justify-center shrink-0">
                        <Bot className="h-3 w-3" />
                      </span>
                      <div className="px-3 py-2.5 bg-black/80 border border-white/15 rounded-xl flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-vice-gold animate-bounce" />
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-vice-pink animate-bounce"
                          style={{ animationDelay: '120ms' }}
                        />
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-vice-cyan animate-bounce"
                          style={{ animationDelay: '240ms' }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Ask Chips */}
                <div className="flex gap-1.5 overflow-x-auto gta-scroll pb-1 shrink-0">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isTyping}
                      onClick={() => sendChatMessage(prompt)}
                      className="whitespace-nowrap px-2 py-1 bg-black/75 border border-white/20 text-[10px] font-mono text-white/85 hover:border-vice-gold hover:text-vice-gold transition-colors shrink-0 disabled:opacity-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {/* Free-text Input Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendChatMessage(chatInput);
                  }}
                  className="flex items-center gap-1.5 shrink-0 pt-1.5 border-t border-white/10"
                >
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    maxLength={MAX_CHAT_LENGTH}
                    placeholder="Ask about my portfolio..."
                    className="flex-1 min-w-0 h-9 px-2.5 bg-black/80 border border-white/25 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-vice-pink"
                  />
                  <button
                    type="submit"
                    disabled={isTyping || !chatInput.trim()}
                    aria-label="Send chat message"
                    className="h-9 w-9 bg-vice-gold text-black border border-black flex items-center justify-center hover:bg-vice-orange transition-colors disabled:opacity-45 shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="apps"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="flex-1 grid grid-cols-2 gap-2.5 content-start"
              >
                <button
                  type="button"
                  onClick={() => onCopyValue('email', PROFILE.email, 'Email')}
                  className="bg-black/65 border border-white/15 p-4 flex flex-col items-center gap-2 text-center hover:border-vice-pink transition-colors"
                >
                  <Mail className="h-6 w-6 text-vice-pink" />
                  <span className="text-[11px] font-mono uppercase text-white">Copy Email</span>
                </button>
                <button
                  type="button"
                  onClick={() => onCopyValue('phone', PROFILE.phone, 'Phone number')}
                  className="bg-black/65 border border-white/15 p-4 flex flex-col items-center gap-2 text-center hover:border-vice-cyan transition-colors"
                >
                  <Phone className="h-6 w-6 text-vice-cyan" />
                  <span className="text-[11px] font-mono uppercase text-white">Copy Phone</span>
                </button>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black/65 border border-white/15 p-4 flex flex-col items-center gap-2 text-center hover:border-vice-cyan transition-colors"
                >
                  <Linkedin className="h-6 w-6 text-vice-cyan" />
                  <span className="text-[11px] font-mono uppercase text-white">LinkedIn</span>
                </a>
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black/65 border border-white/15 p-4 flex flex-col items-center gap-2 text-center hover:border-vice-pink transition-colors"
                >
                  <Github className="h-6 w-6 text-white" />
                  <span className="text-[11px] font-mono uppercase text-white">GitHub</span>
                </a>
                <a
                  href={PROFILE.socials.hackerrank}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black/65 border border-white/15 p-4 flex flex-col items-center gap-2 text-center hover:border-vice-green transition-colors"
                >
                  <Terminal className="h-6 w-6 text-vice-green" />
                  <span className="text-[11px] font-mono uppercase text-white">HackerRank</span>
                </a>
                <button
                  type="button"
                  onClick={() => handlePlaceCall(PROFILE.shortName)}
                  className="bg-black/65 border border-white/15 p-4 flex flex-col items-center gap-2 text-center hover:border-vice-gold transition-colors"
                >
                  <PhoneCall className="h-6 w-6 text-vice-gold" />
                  <span className="text-[11px] font-mono uppercase text-white">Speed Dial</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom App Dock */}
        <div className="grid grid-cols-4 border-t border-white/15 bg-black/85">
          {[
            { id: 'contacts', label: 'Contacts', icon: UserRound },
            { id: 'missions', label: 'Missions', icon: Target },
            { id: 'messages', label: 'AI Chat', icon: MessageSquare },
            { id: 'apps', label: 'Apps', icon: Grid2x2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeApp === tab.id && !callingLabel;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchApp(tab.id as PhoneApp)}
                className={`py-2.5 flex flex-col items-center gap-0.5 text-[9px] font-mono uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-vice-gold bg-white/10'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Home indicator bar */}
        <button
          type="button"
          onClick={() => switchApp('contacts')}
          aria-label="Return to phone home"
          className="flex justify-center py-2 bg-black/95 hover:bg-black"
        >
          <span className="h-1 w-24 rounded-full bg-white/30" />
        </button>
      </div>
    </div>
  );
};

export default InteractivePhone;
