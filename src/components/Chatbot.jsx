"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, Check, ArrowRight, User, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FLOW_STEPS = {
  1: {
    question: "Hello! I am **WertBot** 🤖, your modular spaces consultant. Let's design your dream space!\n\n**What are you looking for?**",
    choices: [
      { label: "🍳 Modular Kitchen", value: "kitchen" },
      { label: "🚪 Wardrobe", value: "wardrobe" },
      { label: "🪑 Office Furniture", value: "office" },
      { label: "🏫 Institutional / Bulk Order", value: "bulk" },
      { label: "Something else", value: "other" }
    ]
  },
  2: {
    question: "**Is this for a new home or renovation?**",
    choices: [
      { label: "New home / flat", value: "new_home" },
      { label: "Renovation of existing space", value: "renovation" }
    ]
  },
  3: {
    question: "**When are you looking to get started?**",
    choices: [
      { label: "Within 1 month", value: "1_month" },
      { label: "1–3 months", value: "1_3_months" },
      { label: "Just exploring for now", value: "exploring" }
    ]
  }
};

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
  const [flowStep, setFlowStep] = useState(1);
  const [answers, setAnswers] = useState({
    lookingFor: "",
    projectType: "",
    timeline: "",
    name: "",
    phone: ""
  });
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I am **WertBot** 🤖, your modular spaces consultant. Let's design your dream space!\n\n**What are you looking for?**",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const [currentLeadId, setCurrentLeadId] = useState(null);

  const syncLeadToBackend = async (updatedAnswers, tempId = null) => {
    const activeId = tempId || currentLeadId;
    if (!activeId) return;

    const leadData = {
      id: activeId,
      name: updatedAnswers.name || updatedAnswers.phone || "Anonymous Lead",
      lookingFor: updatedAnswers.lookingFor || "Not Specified",
      projectType: updatedAnswers.projectType || "Not Specified",
      timeline: updatedAnswers.timeline || "Not Specified",
      timestamp: new Date().toISOString(),
      status: "New"
    };

    try {
      await fetch("http://127.0.0.1:8000/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadData)
      });
    } catch (e) {
      console.warn("Backend API not reachable.", e);
    }
  };

  const syncMessageToBackend = async (activeId, sender, text) => {
    if (!activeId) return;
    try {
      await fetch(`http://127.0.0.1:8000/api/leads/${activeId}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lead_id: activeId, sender, text })
      });
    } catch (e) {
      console.warn("Failed to sync message to backend", e);
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.toggleWertBot = (state) => {
        setIsOpen((prev) => {
          const next = state !== undefined ? state : !prev;
          if (next) {
            try {
              const stored = localStorage.getItem("wertmobel_analytics");
              let analytics = stored ? JSON.parse(stored) : { whatsapp_clicks: 0, call_clicks: 0, consultation_clicks: 0, chatbot_opens: 0, sessions: 0 };
              analytics.chatbot_opens = (analytics.chatbot_opens || 0) + 1;
              localStorage.setItem("wertmobel_analytics", JSON.stringify(analytics));
            } catch (e) {}
          }
          return next;
        });
      };
    }
    return () => {
      if (typeof window !== "undefined") {
        delete window.toggleWertBot;
      }
    };
  }, []);

  const handleStartOver = () => {
    setFlowStep(1);
    setCurrentLeadId(null);
    setAnswers({
      lookingFor: "",
      projectType: "",
      timeline: "",
      name: "",
      phone: ""
    });
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "bot",
        text: "Hello! I am **WertBot** 🤖, your modular spaces consultant. Let's design your dream space!\n\n**What are you looking for?**",
        timestamp: new Date(),
      },
    ]);
  };

  const handleSelectChoice = (label, value) => {
    // Add user message showing selection
    const userMsg = {
      id: `msg-${Date.now()}-user`,
      sender: "user",
      text: label,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Save choice based on current step
    let updatedAnswers = { ...answers };
    let nextStep = flowStep + 1;

    let tempId = currentLeadId;
    if (!tempId) {
      tempId = `lead_${Date.now()}`;
      setCurrentLeadId(tempId);
    }

    if (flowStep === 1) {
      updatedAnswers.lookingFor = label;
    } else if (flowStep === 2) {
      updatedAnswers.projectType = label;
    } else if (flowStep === 3) {
      updatedAnswers.timeline = label;
    }

    setAnswers(updatedAnswers);

    // Sync state to backend
    syncLeadToBackend(updatedAnswers, tempId);
    syncMessageToBackend(tempId, "User", label);

    // Reply with next step
    setTimeout(() => {
      setFlowStep(nextStep);
      let botReply = "";

      if (nextStep === 2) {
        botReply = "**Is this for a new home or renovation?**";
      } else if (nextStep === 3) {
        botReply = "**When are you looking to get started?**";
      } else if (nextStep === 4) {
        botReply = `Perfect! Here is a summary of your dream space details:\n\n📋 **Requirement:** ${updatedAnswers.lookingFor}\n🏡 **Type:** ${updatedAnswers.projectType}\n📅 **Timeline:** ${updatedAnswers.timeline}\n\nOur design consultant would love to share catalog designs and a free estimation. Please click below to connect on WhatsApp or leave your contact details here!`;
      }

      const botMsg = {
        id: `msg-${Date.now()}-bot`,
        sender: "bot",
        text: botReply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);

      syncMessageToBackend(tempId, "Bot", botReply);
    }, 1000);
  };

  const handleSendMessage = (text) => {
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

    let tempId = currentLeadId;
    if (!tempId) {
      tempId = `lead_${Date.now()}`;
      setCurrentLeadId(tempId);
    }

    syncMessageToBackend(tempId, "User", text);

    setTimeout(() => {
      // Check for generic query
      const lowercaseText = text.toLowerCase();
      let isGenericQuery = false;
      let botReply = "";

      if (lowercaseText.includes("location") || lowercaseText.includes("where") || lowercaseText.includes("factory")) {
        botReply = BOT_RESPONSES.factory_location;
        isGenericQuery = true;
      } else if (lowercaseText.includes("warranty") || lowercaseText.includes("guarantee")) {
        botReply = BOT_RESPONSES.warranty_details;
        isGenericQuery = true;
      } else if (lowercaseText.includes("material") || lowercaseText.includes("plywood") || lowercaseText.includes("acrylic")) {
        botReply = BOT_RESPONSES.material_comparison;
        isGenericQuery = true;
      }

      if (isGenericQuery) {
        let flowReminder = "";
        if (flowStep === 1) {
          flowReminder = "**What are you looking for?**";
        } else if (flowStep === 2) {
          flowReminder = "**Is this for a new home or renovation?**";
        } else if (flowStep === 3) {
          flowReminder = "**When are you looking to get started?**";
        } else if (flowStep === 4) {
          flowReminder = "Please click below to connect on WhatsApp or leave your contact details here.";
        }
        botReply = `${botReply}\n\n---\n*Continuing our space planner:*\n${flowReminder}`;
      } else {
        // Process text input as step answer
        let updatedAnswers = { ...answers };
        let nextStep = flowStep;

        if (flowStep === 1) {
          updatedAnswers.lookingFor = text;
          nextStep = 2;
          botReply = "**Is this for a new home or renovation?**";
          syncLeadToBackend(updatedAnswers, tempId);
        } else if (flowStep === 2) {
          updatedAnswers.projectType = text;
          nextStep = 3;
          botReply = "**When are you looking to get started?**";
          syncLeadToBackend(updatedAnswers, tempId);
        } else if (flowStep === 3) {
          updatedAnswers.timeline = text;
          nextStep = 4;
          botReply = `Perfect! Here is a summary of your dream space details:\n\n📋 **Requirement:** ${updatedAnswers.lookingFor}\n🏡 **Type:** ${updatedAnswers.projectType}\n📅 **Timeline:** ${updatedAnswers.timeline}\n\nOur design consultant would love to share catalog designs and a free estimation. Please click below to connect on WhatsApp or leave your contact details here!`;
          syncLeadToBackend(updatedAnswers, tempId);
        } else if (flowStep === 4) {
          botReply = "Thank you! We've received your details. Our design consultant will reach out to you shortly.";
          nextStep = 5;
          updatedAnswers.name = text;

          // Save lead to local storage
          const newLead = {
            id: tempId,
            name: text,
            lookingFor: answers.lookingFor || "Not Specified",
            projectType: answers.projectType || "Not Specified",
            timeline: answers.timeline || "Not Specified",
            timestamp: new Date().toISOString(),
            status: "New"
          };
          if (typeof window !== "undefined") {
            try {
              const existingLeads = localStorage.getItem("wertmobel_leads");
              const leads = existingLeads ? JSON.parse(existingLeads) : [];
              leads.unshift(newLead);
              localStorage.setItem("wertmobel_leads", JSON.stringify(leads));
            } catch (e) {
              console.error("Failed to save lead:", e);
            }
          }

          syncLeadToBackend(updatedAnswers, tempId);
        } else {
          botReply = "Thank you for reaching out! Our team has been notified. You can also call us directly at [+91 94410 54880](tel:+919441054880) or text us on [WhatsApp (Click Here)](https://wa.me/919441054880) for instant assistance.";
        }

        setAnswers(updatedAnswers);
        setFlowStep(nextStep);
      }

      const botMsg = {
        id: `msg-${Date.now()}-bot`,
        sender: "bot",
        text: botReply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);

      syncMessageToBackend(tempId, "Bot", botReply);
    }, 1000);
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
        onClick={() => {
          const next = !isOpen;
          setIsOpen(next);
          if (next) {
            try {
              const stored = localStorage.getItem("wertmobel_analytics");
              let analytics = stored ? JSON.parse(stored) : { whatsapp_clicks: 0, call_clicks: 0, consultation_clicks: 0, chatbot_opens: 0, sessions: 0 };
              analytics.chatbot_opens = (analytics.chatbot_opens || 0) + 1;
              localStorage.setItem("wertmobel_analytics", JSON.stringify(analytics));
            } catch (e) {}
          }
        }}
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

            {/* Quick Contact Bar */}
            <div className="px-4 py-2.5 bg-zinc-50/80 border-b border-black/5 flex items-center justify-between text-[11px] text-zinc-600">
              <a
                href="https://wa.me/919441054880?text=Hi%20WertMobel,%20I'd%20like%20to%20book%20a%20design%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-green-600 transition-colors font-medium cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 text-green-500 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.488 2.01 14.037.993 11.52.993c-5.44 0-9.866 4.372-9.87 9.802 0 1.93.507 3.807 1.468 5.46L2.147 22l5.824-1.504c-1.61.947-1.61.947-1.324.658z"/>
                  <path d="M16.924 13.917c-.29-.145-1.713-.846-1.978-.942-.265-.096-.458-.145-.65.145-.193.29-.747.942-.916 1.135-.169.193-.338.217-.627.072-2.825-1.413-4.664-3.143-5.462-4.502-.21-.362-.022-.558.158-.737.162-.162.361-.422.542-.633.18-.21.24-.35.361-.58.12-.23.06-.433-.03-.626-.09-.193-.65-1.571-.89-2.152-.233-.562-.489-.485-.67-.494-.173-.008-.37-.01-.568-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.713-.7 1.955-1.377.243-.676.243-1.255.169-1.377-.074-.122-.265-.193-.555-.338z"/>
                </svg>
                <span>+91 94410 54880</span>
              </a>
              <div className="w-px h-3.5 bg-black/10" />
              <a
                href="mailto:wertmobel@gmail.com"
                className="flex items-center gap-1 hover:text-gold-600 transition-colors font-medium cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-gold-500" />
                <span>wertmobel@gmail.com</span>
              </a>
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
            {flowStep >= 1 && flowStep <= 3 && (
              <div className="px-4 py-2 border-t border-black/5 bg-zinc-50 overflow-x-auto flex gap-2 no-scrollbar">
                {FLOW_STEPS[flowStep]?.choices.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelectChoice(opt.label, opt.value)}
                    className="flex-shrink-0 px-3 py-1.5 rounded-full border border-black/5 hover:border-gold-500 bg-white hover:bg-gold-500/5 text-[11px] text-zinc-700 hover:text-gold-700 transition-all font-medium whitespace-nowrap cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form / Contact Form Actions */}
            {flowStep === 4 ? (
              <div className="p-4 border-t border-black/5 bg-white flex flex-col gap-2">
                <a
                  href={`https://wa.me/919441054880?text=Hi%20WertM%C3%B6bel!%20I%20just%20filled%20out%20the%20space%20planner%20on%20your%20website.%20Here%20are%20my%20details:%0A%0A%F0%9F%94%8D%20*Looking%20For:*%20${encodeURIComponent(answers.lookingFor)}%0A%F0%9F%8F%A1%20*Project%20Type:*%20${encodeURIComponent(answers.projectType)}%0A%F0%9F%93%85%20*Timeline:*%20${encodeURIComponent(answers.timeline)}%0A%0AI'd%20love%20to%20get%20a%20free%20design%20consultation.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    const tempId = currentLeadId || `lead_${Date.now()}`;
                    const newLead = {
                      id: tempId,
                      name: "WhatsApp Inquiry",
                      lookingFor: answers.lookingFor || "Not Specified",
                      projectType: answers.projectType || "Not Specified",
                      timeline: answers.timeline || "Not Specified",
                      timestamp: new Date().toISOString(),
                      status: "New"
                    };
                    if (typeof window !== "undefined") {
                      try {
                        const existingLeads = localStorage.getItem("wertmobel_leads");
                        const leads = existingLeads ? JSON.parse(existingLeads) : [];
                        leads.unshift(newLead);
                        localStorage.setItem("wertmobel_leads", JSON.stringify(leads));
                      } catch (e) {}
                    }
                    // Sync to backend
                    fetch("http://127.0.0.1:8000/api/leads", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(newLead)
                    }).catch(e => console.warn("Failed to sync WhatsApp lead:", e));
                  }}
                  className="w-full py-2.5 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md shadow-green-500/25 transition-all cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.488 2.01 14.037.993 11.52.993c-5.44 0-9.866 4.372-9.87 9.802 0 1.93.507 3.807 1.468 5.46L2.147 22l5.824-1.504c-1.61.947-1.61.947-1.324.658z"/>
                    <path d="M16.924 13.917c-.29-.145-1.713-.846-1.978-.942-.265-.096-.458-.145-.65.145-.193.29-.747.942-.916 1.135-.169.193-.338.217-.627.072-2.825-1.413-4.664-3.143-5.462-4.502-.21-.362-.022-.558.158-.737.162-.162.361-.422.542-.633.18-.21.24-.35.361-.58.12-.23.06-.433-.03-.626-.09-.193-.65-1.571-.89-2.152-.233-.562-.489-.485-.67-.494-.173-.008-.37-.01-.568-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.713-.7 1.955-1.377.243-.676.243-1.255.169-1.377-.074-.122-.265-.193-.555-.338z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Or type Name & Phone/Email..."
                    className="flex-1 px-4 py-2 rounded-full bg-black/5 border border-black/10 text-zinc-900 placeholder-zinc-400 text-xs focus:outline-none focus:border-gold-500/50 transition-colors"
                  />
                  <button
                    onClick={() => handleSendMessage(inputText)}
                    className="px-4 py-2 rounded-full bg-gold-500 hover:bg-gold-600 text-black text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Submit
                  </button>
                </div>
                <button
                  onClick={handleStartOver}
                  className="w-full text-center text-[10px] text-zinc-400 hover:text-zinc-600 hover:underline cursor-pointer pt-1"
                >
                  Start Over / Reset Planner
                </button>
              </div>
            ) : flowStep === 5 ? (
              <div className="p-4 border-t border-black/5 bg-white flex flex-col gap-2">
                <p className="text-[11px] text-green-600 text-center font-medium">Thank you! Details submitted successfully.</p>
                <button
                  onClick={handleStartOver}
                  className="w-full py-2 rounded-full bg-gold-500 hover:bg-gold-600 text-black font-semibold text-xs transition-colors cursor-pointer"
                >
                  Start New Planner
                </button>
              </div>
            ) : (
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
                  placeholder="Ask a question or type details..."
                  className="flex-1 px-4 py-2.5 rounded-full bg-black/5 border border-black/10 text-zinc-900 placeholder-zinc-400 text-sm focus:outline-none focus:border-gold-500/50 transition-colors"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-full bg-gold-500 hover:bg-gold-600 text-black flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
