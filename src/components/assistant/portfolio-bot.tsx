"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Bot, Send, X } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";

type ChatMessage = {
  id: number;
  role: "bot" | "visitor";
  text: string;
  action?: { label: string; href: string };
};

function getReply(query: string): Omit<ChatMessage, "id" | "role"> {
  const text = query.toLowerCase();
  if (/\b(hi|hello|hey|salam|assalam|aoa)\b/.test(text)) {
    return { text: "Wa alaikum assalam! I'm Moki, Owais's portfolio assistant. Ask me about his work, skills, projects, or how to get in touch." };
  }
  if (/\b(contact|email|phone|call|reach|whatsapp)\b/.test(text)) {
    return { text: "You can email Owais at mowaiskhan139@gmail.com or call +92 311 0345430.", action: { label: "Write an email", href: "mailto:mowaiskhan139@gmail.com" } };
  }
  if (/\b(cv|resume|résumé|download)\b/.test(text)) {
    return { text: "Here's Owais's CV.", action: { label: "Download CV", href: "/cv/muhammad-owais-khan-cv.pdf" } };
  }
  if (/\b(available|availability|hire|hiring|job|remote|onsite|on-site|work together|freelance)\b/.test(text)) {
    return { text: "Owais is seeking full stack developer opportunities and is open to remote and on-site work. Send him a note to discuss a project or role.", action: { label: "Contact Owais", href: "mailto:mowaiskhan139@gmail.com?subject=Portfolio%20inquiry" } };
  }
  if (/\b(projects?|crm|erp|school|delivery|automation|bots?|built)\b/.test(text)) {
    return { text: "Selected work includes a Business CRM with sales dashboards, a School ERP with fee and attendance workflows, a Flutter food delivery app, and Python bots that automate sales, stock, and order updates.", action: { label: "See the projects", href: "#projects" } };
  }
  if (/\b(?:skills?|stack|technologies?|languages?|frameworks?|flutter|react|python|mern|php|mongodb)\b/.test(text)) {
    return { text: "His CV lists Flutter and Dart, React and JavaScript, Node.js and Express, MongoDB, Python, PHP, HTML, CSS, and C/C++. It also highlights REST API integration, authentication, and responsive UI work." };
  }
  if (/\b(experience|company|companies|tech sol|codewave|arbisoft|job history)\b/.test(text)) {
    return { text: "Owais has worked as a full stack developer with Tech Sol, Codewave Technologies, and Arbisoft, as well as on freelance and project-based work. The CV does not list employment dates." };
  }
  if (/\b(education|degree|university|certificates?|certifications?|aws|ibm)\b/.test(text)) {
    return { text: "Owais completed a Bachelor of Computer Science at the University of Karachi (UBIT) in 2026. The CV also lists IBM Flutter Development and AWS Certified Developer — Associate certifications." };
  }
  if (/\b(data|analytics|power bi|dashboard|sql)\b/.test(text)) {
    return { text: "The portfolio includes a data analytics section. Its gallery is clearly marked as project ideas, so it doesn't present those concepts as completed client work." };
  }
  if (/\b(about|who|owais|name|location|karachi)\b/.test(text)) {
    return { text: "Muhammad Owais Khan is a full stack developer based in Karachi, Pakistan. He builds web and mobile applications across frontend, backend, APIs, and databases." };
  }
  return { text: "I can answer questions about Owais's background, skills, projects, experience, education, availability, or contact details. What would you like to know?" };
}

const quickQuestions = ["About Owais", "Skills", "Projects", "Contact"];

export function PortfolioBot() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: "bot", text: "Hey, I'm Moki. Ask me about Owais's work, skills, or projects." },
  ]);
  const nextId = useRef(1);
  const messagesRef = useRef<HTMLDivElement>(null);
  const gazeX = useMotionValue(0);
  const gazeY = useMotionValue(0);
  const pupilX = useSpring(gazeX, { stiffness: 190, damping: 18, mass: 0.42 });
  const pupilY = useSpring(gazeY, { stiffness: 190, damping: 18, mass: 0.42 });

  useEffect(() => {
    const trackPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const botX = window.innerWidth - 62;
      const botY = window.innerHeight - 64;
      gazeX.set(Math.max(-3, Math.min(3, (event.clientX - botX) / 18)));
      gazeY.set(Math.max(-2.5, Math.min(2.5, (event.clientY - botY) / 18)));
    };
    window.addEventListener("pointermove", trackPointer, { passive: true });
    return () => window.removeEventListener("pointermove", trackPointer);
  }, [gazeX, gazeY]);

  useEffect(() => {
    if (!open || !messagesRef.current) return;
    messagesRef.current.scrollTo({ top: messagesRef.current.scrollHeight, behavior: reduced ? "instant" : "smooth" });
  }, [messages, open, reduced]);

  function ask(question: string) {
    const cleaned = question.trim();
    if (!cleaned) return;
    const reply = getReply(cleaned);
    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "visitor", text: cleaned },
      { id: nextId.current++, role: "bot", ...reply },
    ]);
    setDraft("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
  }

  return (
    <div className="moki-widget">
      <AnimatePresence>
        {open && (
          <motion.section
            id="moki-chat-panel"
            className="moki-chat-panel"
            role="dialog"
            aria-label="Chat with Moki, the portfolio assistant"
            initial={reduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: reduced ? 0 : 0.22 }}
          >
            <header className="moki-chat-header">
              <span className="moki-header-icon"><Bot size={18} /></span>
              <span className="moki-header-title"><strong>Moki</strong><small><i /> Owais&apos;s portfolio assistant</small></span>
              <button type="button" className="moki-close" aria-label="Close chat" onClick={() => setOpen(false)}><X size={17} /></button>
            </header>
            <div className="moki-chat-messages" ref={messagesRef} aria-live="polite">
              <p className="moki-day-stamp">QUICK INTRO</p>
              {messages.map((message) => (
                <div className={`moki-message moki-message-${message.role}`} key={message.id}>
                  {message.role === "bot" && <span className="moki-message-mark"><Bot size={13} /></span>}
                  <div className="moki-message-bubble">
                    <p>{message.text}</p>
                    {message.action && <a href={message.action.href} target={message.action.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{message.action.label}<ArrowUpRight size={12} /></a>}
                  </div>
                </div>
              ))}
            </div>
            <div className="moki-quick-questions" aria-label="Suggested questions">
              {quickQuestions.map((question) => <button type="button" key={question} onClick={() => ask(question)}>{question}</button>)}
            </div>
            <form className="moki-chat-form" onSubmit={submit}>
              <label className="sr-only" htmlFor="moki-question">Ask Moki a question</label>
              <input id="moki-question" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about Owais…" maxLength={300} />
              <button type="submit" aria-label="Send question" disabled={!draft.trim()}><Send size={15} /></button>
            </form>
            <p className="moki-disclaimer">Instant portfolio answers · no messages are stored</p>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className={`moki-launcher${open ? " moki-launcher-open" : ""}`}
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close Moki chat" : "Chat with Moki, Owais's portfolio assistant"}
        aria-expanded={open}
        aria-controls="moki-chat-panel"
        animate={reduced ? { y: 0 } : { y: [0, -5, 0], rotate: [0, 1.5, 0] }}
        transition={reduced ? { duration: 0 } : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={reduced ? undefined : { scale: 1.07 }}
        whileTap={reduced ? undefined : { scale: 0.95 }}
      >
        <span className="moki-tooltip">{open ? "Close assistant" : "Ask Moki"}<ArrowDownRight size={12} /></span>
        <span className="moki-antenna"><i /></span>
        <span className="moki-ear moki-ear-left" />
        <span className="moki-ear moki-ear-right" />
        <span className="moki-head">
          <span className="moki-face">
            <span className="moki-eye"><motion.i style={{ x: pupilX, y: pupilY }} /></span>
            <span className="moki-eye"><motion.i style={{ x: pupilX, y: pupilY }} /></span>
            <span className="moki-mouth" />
          </span>
        </span>
        <span className="moki-launcher-glow" />
        <span className="sr-only">{open ? "Hide assistant chat" : "Open assistant chat"}</span>
      </motion.button>
    </div>
  );
}
