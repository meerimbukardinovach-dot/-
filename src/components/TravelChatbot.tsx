import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { ContactSettings, Language } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

interface TravelChatbotProps {
  lang: Language;
  contact: ContactSettings;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (subPath: string) => void;
}

export function TravelChatbot({
  lang,
  contact,
  isOpen,
  onClose,
  onNavigate,
}: TravelChatbotProps) {
  const t = TRANSLATIONS[lang];
  const whatsappHref = buildWhatsappUrl(contact.whatsappLink, t.whatsapp.prefilledMessage);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => !m.isError)
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          lang,
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'model',
            text: data.error || 'Unable to respond right now. Please message us on WhatsApp.',
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply!,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'model',
          text: 'Network error. Please try again or contact the guide on WhatsApp.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  if (!isOpen) return null;

  return (
    <section
      role="dialog"
      aria-label={t.chatbot.title}
      className="fixed bottom-20 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[74vh] bg-white border border-[#0F2942]/15 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="bg-[#0F2942] text-white px-4 py-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#67E8F9] shrink-0" />
            <h2 className="text-sm font-semibold text-white truncate">{t.chatbot.title}</h2>
          </div>
          <p className="text-[11px] text-white/70 mt-0.5 truncate">{t.chatbot.subtitle}</p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => setMessages([])}
              aria-label={t.chatbot.clearLabel}
              title={t.chatbot.clearLabel}
              className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.chatbot.closeLabel}
            className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF9F6]">
        <div className="bg-white border border-[#0F2942]/10 rounded-xl p-3.5 text-xs sm:text-sm text-[#0F2942]/85 leading-relaxed">
          {t.chatbot.welcomeMessage}
        </div>

        {messages.length === 0 && (
          <div className="space-y-1.5 pt-1">
            {t.chatbot.quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendMessage(q)}
                className="w-full text-left px-3 py-2 rounded-lg bg-white hover:bg-[#EDE8DD]/70 border border-[#0F2942]/10 text-xs font-medium text-[#0F2942] transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-[#0D7377] text-white'
                  : msg.isError
                    ? 'bg-red-50 border border-red-200 text-red-900'
                    : 'bg-white border border-[#0F2942]/10 text-[#0F2942]'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="rounded-xl px-3.5 py-2 bg-white border border-[#0F2942]/10 text-xs text-[#0F2942]/65">
              {t.chatbot.thinkingLabel}
            </div>
          </div>
        )}
        <div ref={scrollEndRef} />
      </div>

      {/* Quick Action Bar */}
      <div className="px-3 py-2 bg-[#F4F1EA] border-t border-[#0F2942]/10 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            onClose();
            onNavigate('/book');
          }}
          className="px-3 py-1.5 rounded-md bg-white border border-[#0F2942]/15 hover:border-[#0D7377] text-[11px] font-semibold text-[#0F2942] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {t.chatbot.planTripCta}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-md bg-[#1F6E43] hover:bg-[#185735] text-white text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          {t.chatbot.whatsappCta}
        </a>
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleFormSubmit}
        className="p-3 bg-white border-t border-[#0F2942]/10 flex items-center gap-2"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chatbot.inputPlaceholder}
          disabled={loading}
          className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-xs sm:text-sm focus:outline-none focus:border-[#0D7377]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label={t.chatbot.sendLabel}
          className="w-9 h-9 rounded-lg bg-[#0F2942] hover:bg-[#193B5E] disabled:opacity-45 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </section>
  );
}
