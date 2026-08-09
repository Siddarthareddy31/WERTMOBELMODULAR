"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  Cpu,
  Layers,
  Award,
  ShieldCheck,
  Play,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  Compass,
  Check,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  FileText,
  Star,
  Bot,
  X
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";

// Categories for build sections
const BUILD_CATEGORIES = [
  {
    icon: "🏠",
    title: "Modular Kitchens",
    desc: "Ergonomic, water-resistant, German-engineered layouts with acrylic finishes and smart drawer systems.",
    image: "/kitchen-real.jpg",
    tags: ["L-Shape", "U-Shape", "Island Kitchen", "Parallel"]
  },
  {
    icon: "🚪",
    title: "Custom Wardrobes",
    desc: "Walk-in wardrobes, sliding and swing systems with custom organization, integrated LED lighting, and glass doors.",
    image: "/wardrobe-old-stock.jpg",
    tags: ["Walk-in", "Sliding", "Sensor Lights", "Glass Shutters"]
  },
  {
    icon: "🛋",
    title: "Living Room",
    desc: "Luxury entertainment units, console tables, paneling systems, and bespoke shelving crafted to complement your theme.",
    image: "/cabinetry-old-stock.jpg",
    tags: ["TV Units", "Wall Panels", "Consoles", "Shelving"]
  },
  {
    icon: "💼",
    title: "Office Furniture",
    desc: "Collaborative desks, ergonomic workstations, storage units, and conference tables matching corporate brand aesthetics.",
    image: "/whatsapp-real-pic.jpg",
    tags: ["Executive Desks", "Cabins", "Boardrooms", "Storages"]
  },
  {
    icon: "🏫",
    title: "Educational Institutions",
    desc: "Safe, durable, modular desks, library racks, laboratory cabinets, and institutional seating solutions.",
    image: "/about-us-stock-1.jpg",
    tags: ["Smart Classrooms", "Labs", "Libraries", "Desks"]
  },
  {
    icon: "🏢",
    title: "Commercial Interiors",
    desc: "Sleek retail display systems, reception counters, lobby panelling, and premium hospitality furniture.",
    image: "/about-us-stock-2.jpg",
    tags: ["Receptions", "Retails", "Lobbies", "Cafe Booths"]
  }
];

// Featured Projects with Before/After and multi-image galleries
const FEATURED_PROJECTS = [
  {
    id: 1,
    category: "Kitchens",
    title: "Gilded Obsidian Island Kitchen",
    location: "Emerald Hills Estates, Sec-45",
    area: "340 sq.ft.",
    materials: "Acrylic Shutters, BWR Marine Plywood, Gold-anodized Profile Handles, Blum Servo-Drive drawer system",
    beforeImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80", // Empty tiled kitchen
    afterImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80", // Luxury modern kitchen
    gallery: [
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 2,
    category: "Wardrobes",
    title: "Luxurious Glass Walk-In Wardrobe",
    location: "Viceroy Heights, Penthouse B",
    area: "210 sq.ft.",
    materials: "Smoked glass doors, Aluminum profile structures, Velvet-lined jewelry trays, Hafele sensor Wardrobe lifts",
    beforeImage: "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=800&q=80", // Plain empty bedroom corner
    afterImage: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80", // Walk-in wardrobe
    gallery: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 3,
    category: "Offices",
    title: "Minimalist Workspace Suite",
    location: "Alpha-Centauri Tech Park",
    area: "1,200 sq.ft.",
    materials: "Acoustic panels, European Oak desk surfaces, Cable management ducts, powder-coated steel modular frames",
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80", // Empty room brick walls
    afterImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", // Modern office workspace
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 4,
    category: "Schools",
    title: "Modular Academic Library",
    location: "St. Xavier International Campus",
    area: "2,400 sq.ft.",
    materials: "Scratch-resistant HPL sheet library units, Ergonomic circular bench dividers, Steel book stacks",
    beforeImage: "https://images.unsplash.com/photo-1548625361-155de0cbb558?auto=format&fit=crop&w=800&q=80", // Construction zone
    afterImage: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80", // Beautiful school classroom/library
    gallery: [
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 5,
    category: "Commercial",
    title: "Prestige Lounge Lobby Bar",
    location: "Aura Boutique Hotel, Lobby",
    area: "850 sq.ft.",
    materials: "Golden metal slats, Backlit Onyx stone veneer, Custom-curved modular counter, Brass fittings",
    beforeImage: "https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?auto=format&fit=crop&w=800&q=80", // Bare concrete wall
    afterImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80", // Modern luxury hotel interior lobby
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80"
    ]
  }
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: <Cpu className="w-8 h-8 text-gold-700" />,
    title: "German Technology",
    desc: "All pieces are cut, edge-banded, and pre-drilled using fully automated, German-imported Homag CNC machinery."
  },
  {
    icon: <Layers className="w-8 h-8 text-gold-700" />,
    title: "Premium Materials",
    desc: "Made strictly with ISO-certified BWR plywood, high-gloss acrylic, PU lacquers, and lifetime-warrantied Blum systems."
  },
  {
    icon: <Award className="w-8 h-8 text-gold-700" />,
    title: "Factory Direct Pricing",
    desc: "No middlemen or dealer markup. We manufacture directly at our advanced industrial facility and pass the savings on."
  },
  {
    icon: <Sparkles className="w-8 h-8 text-gold-700" />,
    title: "100% Custom Designs",
    desc: "Every module is engineered and adjusted precisely to fit your wall dimensions, avoiding any awkward filler panels."
  },
  {
    icon: <Clock className="w-8 h-8 text-gold-700" />,
    title: "On-Time Delivery",
    desc: "Guaranteed 45-day handover process. If we miss the deadline, we pay a penalty fee per day until installation."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-gold-700" />,
    title: "Professional Team",
    desc: "Design consultants, factory engineers, and installation technicians are corporate-trained, ensuring seamless execution."
  }
];

const TIMELINE_STEPS = [
  {
    title: "Consultation",
    subtitle: "Step 01",
    desc: "We discuss your layout preferences, design inspiration, appliance lists, and budget blueprint either at home or in our studio."
  },
  {
    title: "Design",
    subtitle: "Step 02",
    desc: "Our interior architects map exact measurements and design layouts, selecting matching finishes, profiles, and drawer mechanisms."
  },
  {
    title: "3D Rendering",
    subtitle: "Step 03",
    desc: "Walk through high-fidelity photo-realistic 3D representations of your space, adjusting colors and materials in real-time."
  },
  {
    title: "Manufacturing",
    subtitle: "Step 04",
    desc: "Precision milling, panel edge-banding, and custom routing using computerized CNC machinery at our plant."
  },
  {
    title: "Installation",
    subtitle: "Step 05",
    desc: "Cabinets are flat-packed, securely transported, and professionally assembled by our dedicated technicians in just 5-7 days."
  },
  {
    title: "Quality Check",
    subtitle: "Step 06",
    desc: "A final 54-point engineering assessment checks door alignments, soft-close operations, load capacities, and water sealing."
  }
];

const TESTIMONIALS = [
  {
    name: "Aishwarya Sen",
    role: "Homeowner",
    stars: 5,
    text: "WertMöbel completely transformed our kitchen. The German Blum drawer runners feel like butter, and the acrylic finish is incredibly easy to clean. Highly recommend their professional consultation!",
    location: "DLF Phase 5",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Vikram Malhotra",
    role: "Architect, ArchStudio",
    stars: 5,
    text: "As an architect, I am very picky about millmeter tolerances and panel edge banding. WertMöbel's factory CNC systems produce flawless pieces. Direct direct factory pricing is a massive bonus.",
    location: "Vasant Kunj",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Sarah Fernandes",
    role: "Head of Operations, NexaCorp",
    stars: 5,
    text: "We ordered 80 modular workstations and board conference tables. Delivered exactly on day 40. Quality is robust, and the wire management is clean. Incredible corporate interiors.",
    location: "Cyber City",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
  }
];

const VIDEO_TESTIMONIALS = [
  {
    id: 1,
    title: "Walkthrough of Gilded Obsidian Kitchen",
    client: "Rajesh & Priya Nair",
    duration: "2:45 min",
    thumbnail: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80",
    embedCode: "mixkit-kitchen"
  },
  {
    id: 2,
    title: "Luxury Wardrobe Custom Installation Tour",
    client: "Deepika Mehta",
    duration: "1:30 min",
    thumbnail: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80",
    embedCode: "mixkit-wardrobe"
  }
];

const trackCTAClick = (ctaType) => {
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("wertmobel_analytics");
      let analytics = stored ? JSON.parse(stored) : { whatsapp_clicks: 0, call_clicks: 0, consultation_clicks: 0, chatbot_opens: 0, sessions: 0 };
      analytics[ctaType] = (analytics[ctaType] || 0) + 1;
      localStorage.setItem("wertmobel_analytics", JSON.stringify(analytics));
    } catch (e) {
      console.error("Failed to track click:", e);
    }
  }
};

export default function Home() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [sliderPositions, setSliderPositions] = useState({});
  const [projectGalleryIndices, setProjectGalleryIndices] = useState({});
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);

  // Statistics counters
  const [stats, setStats] = useState({ projects: 0, employees: 0, years: 0, custom: 0 });

  useEffect(() => {
    // Increment site sessions on mount
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("wertmobel_analytics");
        let analytics = stored ? JSON.parse(stored) : { whatsapp_clicks: 0, call_clicks: 0, consultation_clicks: 0, chatbot_opens: 0, sessions: 0 };
        analytics.sessions = (analytics.sessions || 0) + 1;
        localStorage.setItem("wertmobel_analytics", JSON.stringify(analytics));
      } catch (e) {
        console.error("Failed to track session:", e);
      }
    }

    // Simple counter tick simulation
    const interval = setInterval(() => {
      setStats((prev) => {
        const next = { ...prev };
        if (next.projects < 500) next.projects += 25;
        if (next.employees < 50) next.employees += 3;
        if (next.years < 7) next.years += 1;
        if (next.custom < 100) next.custom += 5;
        return next;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleSliderChange = (projectId, val) => {
    setSliderPositions((prev) => ({
      ...prev,
      [projectId]: val
    }));
  };

  const handleGalleryStep = (projectId, totalImages, direction) => {
    const currentIndex = projectGalleryIndices[projectId] || 0;
    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = totalImages - 1;
    if (nextIndex >= totalImages) nextIndex = 0;
    setProjectGalleryIndices((prev) => ({
      ...prev,
      [projectId]: nextIndex
    }));
  };

  const filteredProjects = selectedFilter === "All"
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter((p) => p.category === selectedFilter);

  const filters = ["All", "Kitchens", "Wardrobes", "Offices", "Schools", "Commercial"];

  return (
    <div className="relative min-h-screen bg-white">
      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative min-h-screen lg:h-screen w-full flex items-center justify-center overflow-hidden bg-white py-20 lg:py-0">
        {/* Full-screen Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-35 filter brightness-95 scale-105"
            src="https://assets.mixkit.co/videos/preview/mixkit-kitchen-interior-with-a-marble-table-and-black-40742-large.mp4"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          {/* Light Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-white/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-transparent to-white/70" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            src="/logo.jpg"
            alt="WertMöbel Logo"
            className="h-36 w-auto object-contain mb-6"
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 mb-8"
          >
            <Sparkles className="w-4 h-4 text-gold-700" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-700">Modular Luxury Interiors</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-zinc-900 mb-6 uppercase"
          >
            Crafting Premium <br />
            <span className="text-gold-gradient font-light">Modular Spaces</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-sm sm:text-base md:text-lg tracking-widest text-zinc-700 max-w-3xl mb-12 uppercase flex flex-wrap justify-center gap-x-4 gap-y-2 font-medium"
          >
            <span>Kitchens</span>
            <span className="text-gold-500">•</span>
            <span>Wardrobes</span>
            <span className="text-gold-500">•</span>
            <span>Office Furniture</span>
            <span className="text-gold-500">•</span>
            <span>Complete Interior Solutions</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 hover:brightness-110 text-black font-bold tracking-widest text-xs uppercase shadow-lg shadow-gold-500/20 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              onClick={() => trackCTAClick("consultation_clicks")}
              className="px-8 py-4 rounded-full border border-zinc-300 hover:border-gold-500/50 bg-white/20 hover:bg-gold-500/5 text-zinc-800 hover:text-gold-700 font-bold tracking-widest text-xs uppercase transition-all duration-300 flex items-center justify-center gap-2"
            >
              Get Free Consultation
            </a>
          </motion.div>
        </div>

        {/* Bottom Floating Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400">
          <span className="text-[10px] tracking-[0.25em] uppercase font-semibold">Scroll Down</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold-500/80 to-transparent animate-bounce" />
        </div>
      </section>

      {/* 2. About WertMobel */}
      <section id="about" className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-gold-500/5 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Block */}
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-3 block">Est. 2019</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 uppercase mb-8 leading-tight">
              Premium Modular Furniture <br />
              <span className="text-gold-gradient">for Modern Living</span>
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-600" />
                  Our History
                </h3>
                <p className="text-zinc-600 text-xs leading-relaxed font-light">
                  At <strong className="font-extrabold text-zinc-900">WertMöbel</strong>, we've been producing high-quality furniture for over <strong className="font-extrabold text-zinc-900">07 years</strong>. We started out as a small family business and have since grown into one of the most respected furniture manufacturers in the industry. Our focus has always been on providing our customers with the best possible products and services.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-600" />
                  Quality Materials
                </h3>
                <p className="text-zinc-600 text-xs leading-relaxed font-light">
                  We only use the finest materials in the production of our furniture. From solid wood to premium fabrics, we ensure that every piece we create is made to last. Our quality control team inspects every item before it leaves our factory to ensure that it meets our high standards.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold text-zinc-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-600" />
                  Customizable Designs
                </h3>
                <p className="text-zinc-600 text-xs leading-relaxed font-light">
                  At <strong className="font-extrabold text-zinc-900">WertMöbel</strong>, we understand that every home is unique. That's why we offer a range of customizable design options to suit your needs. Whether you're looking for a particular color or fabric, we can work with you to create the perfect piece of furniture.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-gold-500/10 flex items-center justify-center border border-gold-500/30">
                  <Check className="w-3 h-3 text-gold-600" />
                </div>
                <span className="text-xs text-zinc-800 uppercase tracking-widest font-semibold">10-Year Cabinet Warranty</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-gold-500/10 flex items-center justify-center border border-gold-500/30">
                  <Check className="w-3 h-3 text-gold-600" />
                </div>
                <span className="text-xs text-zinc-800 uppercase tracking-widest font-semibold">No Middlemen markup</span>
              </div>
            </div>
          </div>

          {/* Right Block */}
          <div className="relative">
            {/* Video Label */}
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold-600 font-bold mb-3 block">Assembly Line Tour</span>

            {/* Background gold glow card */}
            <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-gold-500/20 to-zinc-200/50 blur-lg opacity-40 pointer-events-none" />

            {/* Factory visual content - Vimeo Embed */}
            <div className="relative glass rounded-2xl overflow-hidden aspect-video shadow-2xl border border-black/5 bg-zinc-950">
              <iframe
                src="https://player.vimeo.com/video/644235907?byline=0&portrait=0"
                className="absolute inset-0 w-full h-full border-0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="WertMöbel Assembly Line Tour"
              />
            </div>

            {/* Statistics Counters Grid */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="glass p-5 rounded-xl border border-black/5 flex flex-col justify-center">
                <span className="text-3xl font-extrabold text-gold-600 tracking-wide">
                  {stats.projects}+
                </span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1 font-semibold">
                  Modular Projects
                </span>
              </div>
              <div className="glass p-5 rounded-xl border border-black/5 flex flex-col justify-center">
                <span className="text-3xl font-extrabold text-zinc-800 tracking-wide">
                  {stats.employees}+
                </span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1 font-semibold">
                  Factory Craftsmen
                </span>
              </div>
              <div className="glass p-5 rounded-xl border border-black/5 flex flex-col justify-center">
                <span className="text-3xl font-extrabold text-zinc-800 tracking-wide">
                  {stats.years}+
                </span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1 font-semibold">
                  Years of Experience
                </span>
              </div>
              <div className="glass p-5 rounded-xl border border-black/5 flex flex-col justify-center">
                <span className="text-3xl font-extrabold text-gold-600 tracking-wide">
                  {stats.custom}%
                </span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1 font-semibold">
                  Custom Engineering
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What We Build */}
      <section id="collection" className="py-24 bg-gradient-to-b from-white to-zinc-50 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-3 block">Product Lines</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 uppercase">
              Designed <span className="text-gold-gradient font-light">for Every Space</span>
            </h2>
            <p className="text-zinc-600 text-sm mt-3 font-light">
              Explore our core segments built strictly to customize layouts and elevate interior aesthetics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUILD_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group glass rounded-2xl overflow-hidden border border-black/5 hover:border-gold-500/30 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gold-500/5 transition-all duration-500 flex flex-col bg-white"
              >
                {/* Image Block */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 to-transparent opacity-30" />
                  <span className="absolute top-4 left-4 text-xl w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-md group-hover:bg-gold-600 group-hover:scale-110 transition-all duration-500">
                    {cat.icon}
                  </span>
                </div>

                {/* Content Block */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900 uppercase group-hover:text-gold-700 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-zinc-600 text-xs mt-3 leading-relaxed font-light font-medium">
                      {cat.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {cat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full bg-zinc-50 border border-black/5 text-zinc-600 group-hover:border-gold-500/20 group-hover:bg-gold-500/5 group-hover:text-gold-700 transition-all duration-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Projects */}
      <section id="projects" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-3 block">Portfolio Showcase</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 uppercase">
                Featured <span className="text-gold-gradient font-light">Work & Projects</span>
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 overflow-x-auto pb-2 no-scrollbar">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border cursor-pointer ${
                    selectedFilter === filter
                      ? "bg-gold-500 text-black border-gold-500 shadow-md shadow-gold-500/10"
                      : "bg-black/5 border-black/5 text-zinc-600 hover:text-zinc-900 hover:border-black/10"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const currentPos = sliderPositions[project.id] ?? 50;
                const activeGalleryIndex = projectGalleryIndices[project.id] ?? 0;

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    key={project.id}
                    className="glass rounded-2xl overflow-hidden border border-black/5 flex flex-col justify-between bg-white"
                  >
                    {/* Before / After Slider Box */}
                    <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 select-none">
                      {/* After Image (Base) */}
                      <img
                        src={project.afterImage}
                        alt="After Interior Finished"
                        className="absolute inset-0 w-full h-full object-cover"
                      />

                      {/* Before Image (Overlay with Clip Path) */}
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ clipPath: `polygon(0 0, ${currentPos}% 0, ${currentPos}% 100%, 0 100%)` }}
                      >
                        <img
                          src={project.beforeImage}
                          alt="Before Construction Stage"
                          className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125"
                        />
                      </div>

                      {/* Split Divider Handle */}
                      <div
                        className="absolute top-0 bottom-0 w-[2px] bg-gold-400 cursor-ew-resize pointer-events-none"
                        style={{ left: `${currentPos}%` }}
                      >
                        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gold border-2 border-black flex items-center justify-center text-[10px] font-bold text-black shadow-lg shadow-black/50">
                          ↔
                        </div>
                      </div>

                      {/* Invisible Mouse Slider Control Input */}
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={currentPos}
                        onChange={(e) => handleSliderChange(project.id, Number(e.target.value))}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                      />

                      {/* Before & After Badges */}
                      <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded bg-black/60 text-[9px] font-bold uppercase tracking-wider text-gray-300 border border-white/10 z-10">
                        Before
                      </span>
                      <span className="absolute bottom-4 right-4 px-2.5 py-1 rounded bg-gold/90 text-[9px] font-bold uppercase tracking-wider text-black z-10">
                        After
                      </span>
                    </div>

                    {/* Project Specifications Block */}
                    <div className="p-6">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <span className="text-[10px] font-bold text-gold-600 uppercase tracking-widest">
                            {project.category}
                          </span>
                          <h3 className="text-xl font-bold text-zinc-900 uppercase mt-1">
                            {project.title}
                          </h3>
                        </div>
                        <span className="text-[10px] font-bold text-zinc-700 bg-black/5 border border-black/5 px-2.5 py-1 rounded">
                          {project.area}
                        </span>
                      </div>

                      {/* Specifications Details List */}
                      <div className="mt-6 space-y-2 border-t border-black/5 pt-4 text-xs font-light">
                        <div className="flex gap-4">
                          <span className="text-zinc-400 uppercase font-bold tracking-wider w-24 flex-shrink-0">Location:</span>
                          <span className="text-zinc-700 font-medium">{project.location}</span>
                        </div>
                        <div className="flex gap-4">
                          <span className="text-zinc-400 uppercase font-bold tracking-wider w-24 flex-shrink-0">Materials:</span>
                          <span className="text-zinc-700 leading-relaxed font-medium">{project.materials}</span>
                        </div>
                      </div>

                      {/* Optional Multi-Angle Image Gallery Slider */}
                      {project.gallery && project.gallery.length > 1 && (
                        <div className="mt-6 border-t border-black/5 pt-4">
                          <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-500 block mb-3">
                            View Angle: {activeGalleryIndex + 1} of {project.gallery.length}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="w-16 h-10 rounded overflow-hidden border border-black/10 flex-shrink-0 bg-zinc-100">
                              <img
                                src={project.gallery[activeGalleryIndex]}
                                className="w-full h-full object-cover"
                                alt="Gallery angle"
                              />
                            </div>
                            <div className="flex gap-1.5 ml-auto">
                              <button
                                onClick={() => handleGalleryStep(project.id, project.gallery.length, -1)}
                                className="p-1.5 rounded bg-black/5 border border-black/5 hover:border-gold-500/30 text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleGalleryStep(project.id, project.gallery.length, 1)}
                                className="p-1.5 rounded bg-black/5 border border-black/5 hover:border-gold-500/30 text-zinc-500 hover:text-zinc-800 transition-colors cursor-pointer"
                              >
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Why Choose WertMobel */}
      <section id="why-choose-us" className="py-24 bg-gradient-to-b from-white to-zinc-50 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-3 block">Quality Assurance</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 uppercase">
              Why Choose <span className="text-gold-gradient font-light">WertMöbel</span>
            </h2>
            <p className="text-zinc-600 text-sm mt-3 font-light">
              Premium raw materials and automation ensure durability that outlasts conventional construction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-8 rounded-2xl glass border border-black/5 hover:border-gold-500/30 transition-all duration-300 bg-white"
              >
                <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20 mb-6">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-zinc-900 uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="text-zinc-600 text-xs mt-3 leading-relaxed font-light font-medium">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Manufacturing Process Timeline */}
      <section id="process" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-3 block">Working Standards</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 uppercase">
              The Production <span className="text-gold-gradient font-light">Timeline</span>
            </h2>
            <p className="text-zinc-600 text-sm mt-3 font-light">
              From layout consultation to structural delivery, here is our linear execution path.
            </p>
          </div>

          <div className="relative">
            {/* Timeline center bar connector */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-[1px] bg-black/10 lg:-translate-x-1/2" />

            <div className="space-y-12">
              {TIMELINE_STEPS.map((step, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={step.title}
                    className={`flex flex-col lg:flex-row relative items-start ${
                      isEven ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Circle Node Indicator */}
                    <div className="absolute left-4 lg:left-1/2 w-8 h-8 rounded-full bg-white border-2 border-gold-500 -translate-x-1/2 z-10 flex items-center justify-center text-[10px] font-bold text-gold-700 shadow-md shadow-gold-500/10">
                      {idx + 1}
                    </div>

                    {/* Blank spacer column on desktop */}
                    <div className="hidden lg:block w-1/2 px-12" />

                    {/* Content Column */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                      className="w-full lg:w-1/2 pl-12 lg:pl-0 lg:px-12 pt-1 lg:pt-0"
                    >
                      <div className="glass p-6 rounded-2xl border border-black/5 hover:border-gold-500/20 transition-all duration-300 bg-white">
                        <span className="text-[10px] font-extrabold text-gold-600 tracking-widest">
                          {step.subtitle}
                        </span>
                        <h3 className="text-xl font-bold text-zinc-900 uppercase mt-1">
                          {step.title}
                        </h3>
                        <p className="text-zinc-600 text-xs mt-3 leading-relaxed font-light font-medium">
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Factory Videos Showcase */}
      <section id="walkthrough-videos" className="py-24 bg-zinc-50 relative border-t border-black/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-3 block">Inside the Facility</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 uppercase">
              Walkthrough <span className="text-gold-gradient font-light">of Videos</span>
            </h2>
            <p className="text-zinc-600 text-sm mt-3 font-light">
              See our high-precision German CNC machinery and clean assembly lines in action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative glass rounded-2xl overflow-hidden aspect-video border border-black/5 bg-black shadow-lg">
              <iframe
                src="https://player.vimeo.com/video/702734194?h=cb37ca19f5&title=0&byline=0&portrait=0"
                className="absolute inset-0 w-full h-full border-0"
                allow="autoplay; fullscreen"
                allowFullScreen
                title="Homag CNC Machine Demo"
              />
            </div>

            <div className="relative glass rounded-2xl overflow-hidden aspect-video border border-black/5 bg-black shadow-lg">
              <iframe
                src="https://player.vimeo.com/video/644235907?title=0&byline=0&portrait=0"
                className="absolute inset-0 w-full h-full border-0"
                allow="autoplay; fullscreen"
                allowFullScreen
                title="Modular Kitchen Manufacturing Tour"
              />
            </div>

            <div className="relative glass rounded-2xl overflow-hidden aspect-video border border-black/5 bg-black shadow-lg">
              <iframe
                src="https://player.vimeo.com/video/675319290?h=073a019b29&title=0&byline=0&portrait=0"
                className="absolute inset-0 w-full h-full border-0"
                allow="autoplay; fullscreen"
                allowFullScreen
                title="Completed Site Walkthrough"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Floating AI Chatbot is integrated globally at page end */}
      <Chatbot />

      {/* 9. Contact CTA Banner */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative rounded-3xl glass-gold border border-gold-500/20 p-8 md:p-16 text-center overflow-hidden bg-gradient-to-br from-gold-50/50 to-white">
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/5 via-transparent to-zinc-100 pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.25em] text-gold-700 font-bold mb-3 block">
                Let's Partner Up
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 uppercase mb-4 leading-tight">
                Ready to Build Your <br />
                <span className="text-gold-gradient">Dream Interior?</span>
              </h2>
              <p className="text-zinc-700 text-sm mb-12 font-medium leading-relaxed">
                Connect with our design engineers today. Receive a free layout catalog, detailed space sizing guide, and a zero-obligation 3D rendering calculation.
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4">
                <a
                  href="https://wa.me/919441054880?text=Hi%20WertMobel,%20I'd%20like%20to%20get%20a%20free%20design%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCTAClick("whatsapp_clicks")}
                  className="px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-black font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2.5 transition-colors"
                >
                  WhatsApp Us
                </a>
                <a
                  href="tel:+919441054880"
                  onClick={() => trackCTAClick("call_clicks")}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 hover:brightness-110 text-black font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2.5 transition-all"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Location Section */}
      <section id="location" className="py-24 bg-gradient-to-b from-white to-zinc-50 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          {/* Map & Visuals */}
          <div className="flex flex-col justify-between gap-6">
            <div className="rounded-2xl overflow-hidden glass border border-black/5 flex-1 relative min-h-[300px] lg:min-h-0 bg-zinc-100 shadow-sm">
              <iframe
                title="WertMobel Factory Location Map"
                src="https://maps.google.com/maps?q=17.6087879,78.2820488&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 filter grayscale opacity-90"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Factory Image */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl overflow-hidden aspect-video border border-black/5 bg-white">
                <img
                  src="/factory-exterior.png"
                  alt="Factory Building Exterior"
                  className="w-full h-full object-cover filter brightness-95 contrast-110"
                />
              </div>
              <div className="glass rounded-xl overflow-hidden aspect-video border border-black/5 bg-white">
                <img
                  src="/factory-machine.png"
                  alt="Factory CNC Machinery"
                  className="w-full h-full object-cover filter brightness-95 contrast-110"
                />
              </div>
            </div>
          </div>

          {/* Details & timings */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-3 block">
                Factory & Studio
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 uppercase mb-8">
                Visit Our <span className="text-gold-gradient font-light">Manufacturing Unit</span>
              </h2>

              <div className="space-y-8">
                {/* Timing */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mt-1 flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold-700" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900 uppercase tracking-wider">Office Timings</h4>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed font-medium">
                      Monday – Saturday: 09:30 AM – 05:30 PM <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mt-1 flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold-700" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900 uppercase tracking-wider">Headquarters & Plant</h4>
                    <p className="text-xs text-zinc-600 mt-1 leading-relaxed font-medium">
                      Plot No- L21, IALA LED Park, Shivanagar, <br />
                      Jinnaram Mandal, Sangareddy Dist, Telangana - 502319
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-black/5 flex flex-col sm:flex-row gap-4">
              <a
                href="https://maps.app.goo.gl/DKjQymLEynfuTvNd8"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full border border-gold-500/20 hover:border-gold-500/40 bg-gold-500/5 hover:bg-gold-500/15 text-gold-700 hover:text-black text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="bg-zinc-50 border-t border-black/5 py-16 text-zinc-500 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Branding */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <img
                src="/logo.jpg"
                alt="WertMöbel Logo"
                className="h-16 w-auto object-contain"
              />
              <img
                src="/logo2.png"
                alt="WM Modulars Logo"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-zinc-600 max-w-sm leading-relaxed font-medium">
              WertMöbel is a pioneering brand in modular spaces. We integrate German CNC cutting technology with certified raw materials to fabricate state-of-the-art modular kitchens, luxury wardrobes, and commercial systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3 text-xs">
              <li>
                <a href="#about" className="hover:text-gold-700 transition-colors font-semibold">About Us</a>
              </li>
              <li>
                <a href="#collection" className="hover:text-gold-700 transition-colors font-semibold">What We Build</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-gold-700 transition-colors font-semibold">Featured Projects</a>
              </li>
              <li>
                <a href="#process" className="hover:text-gold-700 transition-colors font-semibold">Our Process</a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-6">Contact Us</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold-700" />
                <a href="mailto:wertmobel@gmail.com" className="hover:text-gold-700 transition-colors font-semibold">wertmobel@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold-700" />
                <a href="tel:+919441054880" onClick={() => trackCTAClick("call_clicks")} className="hover:text-gold-700 transition-colors font-semibold">+91 94410 54880</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold-700 mt-0.5 flex-shrink-0" />
                <span className="font-semibold text-zinc-600">Plot No- L21, IALA LED Park, Shivanagar, Jinnaram Mandal, Sangareddy District, Telangana - 502319</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copy */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-black/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>© {new Date().getFullYear()} WertMöbel modular spaces. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/admin" className="hover:text-gold-700 font-semibold transition-colors">Admin Panel</a>
            <span>•</span>
            <a href="#" className="hover:text-zinc-800 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-zinc-800 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Video Modal (Simulated player for review catalog) */}
      <AnimatePresence>
        {isVideoModalOpen && activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/90 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl glass rounded-2xl overflow-hidden border border-white/10"
            >
              {/* Header */}
              <div className="p-4 bg-black/40 border-b border-white/5 flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-bold text-gold uppercase tracking-wider">
                    Video Review • {activeVideo.client}
                  </span>
                  <h4 className="text-xs font-bold text-white uppercase truncate mt-0.5">
                    {activeVideo.title}
                  </h4>
                </div>
                <button
                  onClick={() => {
                    setIsVideoModalOpen(false);
                    setActiveVideo(null);
                  }}
                  className="p-1 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Player Body */}
              <div className="aspect-video relative bg-zinc-950 flex items-center justify-center">
                <video
                  autoPlay
                  loop
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                  src="https://assets.mixkit.co/videos/preview/mixkit-kitchen-interior-with-a-marble-table-and-black-40742-large.mp4"
                />
              </div>

              <div className="p-4 bg-[#0a0a0a]/80 text-[10px] text-gray-400 font-light flex justify-between">
                <span>Duration: {activeVideo.duration}</span>
                <span>German CNC Finish Spotlight Tour</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
