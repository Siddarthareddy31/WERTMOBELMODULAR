"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, Check, ArrowRight, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const QUICK_OPTIONS = [
  { label: "Factory location?", value: "factory_location" },
  { label: "Book appointment", value: "book_appointment" },
  { label: "Material comparison", value: "material_comparison" },
  { label: "Warranty details", value: "warranty_details" },
];

const BOT_RESPONSES = {
  factory_location: "Our state-of-the-art manufacturing unit is located at **Plot No- L21, IALA LED Park, Shivanagar, Jinnaram Mandal, Sangareddy District, Patancheru, Telangana - 502319**. We use computerized CNC machines imported from Germany to achieve sub-millimeter precision. You are welcome to book a factory tour to see our craftsmanship firsthand!",
  book_appointment: "Wonderful choice! Let's get your premium space designed. You can click the **Get Free Consultation** button on our page, text our design consultants directly on [WhatsApp (Click Here)](https://wa.me/919441054880?text=Hi%20WertMobel,%20I'd%20like%20to%20book%20a%20design%20consultation.), or call [+91 94410 54880](tel:+919441054880). Alternatively, leave your phone number here and we'll call you back!",
  material_comparison: "We offer three tier finishes:\n\n1. **Elite**: High-gloss German Acrylic & Anti-fingerprint Matte Laminates on 18mm Boiling Water Resistant (BWR) plywood.\n2. **Luxury**: PU Lacquer, Brushed Metal finishes, and tinted Ceramic Glass doors.\n3. **Signature**: Natural wood veneers and custom leather-lined drawer units. All hardware is backed by lifetime warranty from Blum/Hettich.",
  warranty_details: "Every WertMöbel modular space comes with an industry-leading **10-Year Comprehensive Warranty** on cabinets and a **Lifetime Warranty** on drawer runners, hinges, and lift-up systems from Blum & Hettich. We also offer 3 free service visits in the first 2 years.",
  kitchen_info: "We customize modular kitchens in all layouts (Straight, L-shaped, U-shaped, and Island). To inspect catalog designs, discuss finishes, or get custom measurements, please text us on [WhatsApp (Click Here)](https://wa.me/919441054880) or call us at [+91 94410 54880](tel:+919441054880)!",
  wardrobe_info: "We design and build customized swing and sliding wardrobes with customizable configurations. To see sample setups, get organizational recommendations, or start designing, please text us on [WhatsApp (Click Here)](https://wa.me/919441054880) or call us at [+91 94410 54880](tel:+919441054880)!",
  quote_info: "For layout estimates and customization details, please share your requirements with our design team directly on [WhatsApp: +91 94410 54880](https://wa.me/919441054880), call [+91 94410 54880](tel:+919441054880), or email [wertmobel@gmail.com](mailto:wertmobel@gmail.com).",
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I am **WertBot** 🤖, your modular spaces consultant. How can I help you shape your dream interior today?",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.toggleWertBot = (state) => {
        setIsOpen(state !== undefined ? state : (prev) => !prev);
      };
    }
    return () => {
      if (typeof window !== "undefined") {
        delete window.toggleWertBot;
      }
    };
  }, []);

  const handleSendMessage = (text, customValue = null) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: `msg-${Date.now()}-user`,
      sender: "user",
      text: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      let botReply = "Thank you for reaching out! Our team has been notified. You can also call us directly at [+91 94410 54880](tel:+919441054880) or text us on [WhatsApp (Click Here)](https://wa.me/919441054880) for instant assistance.";

      if (customValue && BOT_RESPONSES[customValue]) {
        botReply = BOT_RESPONSES[customValue];
      } else {
        // Simple search keyword matching
        const lowercaseText = text.toLowerCase();
        if (lowercaseText.includes("kitchen") || lowercaseText.includes("cook")) {
          botReply = BOT_RESPONSES.kitchen_info;
        } else if (lowercaseText.includes("wardrobe") || lowercaseText.includes("cupboard") || lowercaseText.includes("closet")) {
          botReply = BOT_RESPONSES.wardrobe_info;
        } else if (lowercaseText.includes("location") || lowercaseText.includes("where") || lowercaseText.includes("factory")) {
          botReply = BOT_RESPONSES.factory_location;
        } else if (lowercaseText.includes("book") || lowercaseText.includes("appointment") || lowercaseText.includes("visit")) {
          botReply = BOT_RESPONSES.book_appointment;
        } else if (lowercaseText.includes("material") || lowercaseText.includes("plywood") || lowercaseText.includes("acrylic")) {
          botReply = BOT_RESPONSES.material_comparison;
        } else if (lowercaseText.includes("warranty") || lowercaseText.includes("guarantee")) {
          botReply = BOT_RESPONSES.warranty_details;
        } else if (lowercaseText.includes("quote") || lowercaseText.includes("price") || lowercaseText.includes("cost") || lowercaseText.includes("estimation") || lowercaseText.includes("charge")) {
          botReply = BOT_RESPONSES.quote_info;
        }
      }

      const botMsg = {
        id: `msg-${Date.now()}-bot`,
        sender: "bot",
        text: botReply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const renderMessageText = (text) => {
    // Basic markdown formatter for bold and links
    const parts = text.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index} className="text-gold-300 font-semibold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("[") && part.includes("](")) {
        const linkText = part.slice(1, part.indexOf("]"));
        const linkUrl = part.slice(part.indexOf("](") + 2, -1);
        const isExternal = !linkUrl.startsWith("tel:") && !linkUrl.startsWith("mailto:");
        return (
          <a
            key={index}
            href={linkUrl}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="text-gold hover:underline font-medium inline-flex items-center gap-1"
          >
            {linkText} {isExternal && <ArrowRight className="w-3 h-3 inline" />}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-gold-600 to-gold-400 text-black flex items-center justify-center shadow-lg shadow-gold-500/20 cursor-pointer relative group"
        aria-label="Toggle chatbot"
      >
        <div className="absolute inset-0 rounded-full bg-gold-400 opacity-20 animate-ping group-hover:animate-none" />
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </motion.button>

      {/* Chat Drawer Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute bottom-18 right-0 w-[360px] sm:w-[400px] h-[550px] rounded-2xl glass-dark shadow-2xl flex flex-col overflow-hidden border border-black/5"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-gold-50 to-gold-100/30 border-b border-black/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gold-500/10 flex items-center justify-center border border-gold-500/30">
                  <Bot className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-zinc-800 tracking-wide">WertBot</h3>
                  <span className="text-[10px] text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Online Consultant
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-black/5 rounded-lg text-zinc-500 hover:text-zinc-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mt-1 flex-shrink-0">
                      <Bot className="w-3 h-3 text-gold-400" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                      msg.sender === "user"
                        ? "bg-gold-500 text-black rounded-tr-none font-medium"
                        : "bg-black/5 text-zinc-800 border border-black/5 rounded-tl-none"
                    }`}
                  >
                    {renderMessageText(msg.text)}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-2 justify-start">
                  <div className="w-6 h-6 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mt-1 flex-shrink-0">
                    <Bot className="w-3 h-3 text-gold-400" />
                  </div>
                  <div className="bg-black/5 text-zinc-800 border border-black/5 px-4 py-2.5 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-4 py-2 border-t border-black/5 bg-zinc-50 overflow-x-auto flex gap-2 no-scrollbar">
              {QUICK_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSendMessage(opt.label, opt.value)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full border border-black/5 hover:border-gold-500 bg-white hover:bg-gold-500/5 text-[11px] text-zinc-700 hover:text-gold-700 transition-all font-medium whitespace-nowrap cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-4 border-t border-black/5 bg-white flex gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about price, finishes, warranty..."
                className="flex-1 px-4 py-2.5 rounded-full bg-black/5 border border-black/10 text-zinc-900 placeholder-zinc-400 text-sm focus:outline-none focus:border-gold-500/50 transition-colors"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-full bg-gold-500 hover:bg-gold-600 text-black flex items-center justify-center transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
