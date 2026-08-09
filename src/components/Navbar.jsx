"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Collection", href: "#collection" },
  { name: "Why Us", href: "#why-choose-us" },
  { name: "Process", href: "#process" },
  { name: "Videos", href: "#walkthrough-videos" },
  { name: "Wertmobel AI", href: "#chat", isChatTrigger: true },
  { name: "Location", href: "#location" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-luxury ${
          isScrolled
            ? "py-4 bg-white/80 backdrop-blur-md border-b border-black/5 shadow-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3.5 group">
            <img
              src="/logo.jpg"
              alt="WertMöbel Logo"
              className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <img
              src="/logo2.png"
              alt="WM Modulars Logo"
              className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  if (link.isChatTrigger) {
                    e.preventDefault();
                    if (window.toggleWertBot) {
                      window.toggleWertBot(true);
                    }
                  }
                }}
                className="text-sm font-medium tracking-wide text-zinc-700 hover:text-gold-600 transition-colors duration-300 relative py-2"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full border border-gold-500/30 bg-gold-500/5 hover:bg-gold-500/15 text-gold-300 hover:text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 group"
            >
              Consultation
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-900 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gold-500" />
            ) : (
              <Menu className="w-6 h-6 hover:text-gold-500 transition-colors" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-45 bg-white pt-24 px-8 flex flex-col justify-between pb-12 lg:hidden"
          >
            {/* Animated background lines */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

            <div className="flex flex-col gap-6 relative z-10">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    if (link.isChatTrigger) {
                      e.preventDefault();
                      if (window.toggleWertBot) {
                        window.toggleWertBot(true);
                      }
                    }
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-2xl font-semibold tracking-widest text-zinc-800 hover:text-gold-600 transition-colors duration-300 border-b border-black/5 pb-2"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <div className="flex flex-col gap-4 relative z-10">
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-4 text-center rounded-full bg-gradient-to-r from-gold-600 to-gold-400 text-black font-bold tracking-widest uppercase hover:brightness-110 transition-all duration-300"
              >
                Get Free Consultation
              </a>
              <div className="flex justify-center gap-6 text-sm text-zinc-500">
                <a href="tel:+919441054880" className="hover:text-gold-600">+91 94410 54880</a>
                <span>•</span>
                <a href="mailto:wertmobel@gmail.com" className="hover:text-gold-600">wertmobel@gmail.com</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
