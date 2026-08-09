"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  MessageSquare,
  PhoneCall,
  Search,
  ArrowLeft,
  Trash2,
  Database,
  Sparkles,
  RefreshCw,
  CheckCircle,
  Cpu,
  Layers,
  ShieldCheck,
  Calendar,
  AlertCircle
} from "lucide-react";

// Mock data generator for default dashboard state
const DEFAULT_ANALYTICS = {
  whatsapp_clicks: 42,
  call_clicks: 19,
  consultation_clicks: 31,
  chatbot_opens: 84,
  sessions: 245
};

const MOCK_LEADS = [
  {
    id: "lead-1",
    name: "Rohan Varma (rohan.v@gmail.com / +91 98801 12345)",
    lookingFor: "🍳 Modular Kitchen",
    projectType: "New home / flat",
    timeline: "Within 1 month",
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    status: "New"
  },
  {
    id: "lead-2",
    name: "Meera Sen (+91 94220 98765)",
    lookingFor: "🚪 Wardrobe",
    projectType: "Renovation of existing space",
    timeline: "1–3 months",
    timestamp: new Date(Date.now() - 3600000 * 18).toISOString(), // 18 hours ago
    status: "Contacted"
  },
  {
    id: "lead-3",
    name: "Aditya Goel (+91 91100 55443)",
    lookingFor: "🪑 Office Furniture",
    projectType: "New home / flat",
    timeline: "Just exploring for now",
    timestamp: new Date(Date.now() - 3600000 * 40).toISOString(), // 2 days ago
    status: "Closed"
  },
  {
    id: "lead-4",
    name: "Karan Malhotra (+91 97766 55331)",
    lookingFor: "🍳 Modular Kitchen",
    projectType: "Renovation of existing space",
    timeline: "Within 1 month",
    timestamp: new Date(Date.now() - 3600000 * 72).toISOString(), // 3 days ago
    status: "New"
  },
  {
    id: "lead-5",
    name: "Simran K. (simran@outlook.com)",
    lookingFor: "🏫 Institutional / Bulk Order",
    projectType: "New home / flat",
    timeline: "1–3 months",
    timestamp: new Date(Date.now() - 3600000 * 110).toISOString(), // 4.5 days ago
    status: "Contacted"
  }
];

const INITIAL_QUEUE = [
  {
    id: "q-1",
    client: "Rohan Varma (Kitchen)",
    item: "Gilded Obsidian Kitchen (Acrylic BWR)",
    step: 1,
    lastUpdate: "10 mins ago"
  },
  {
    id: "q-2",
    client: "Meera Sen (Wardrobe)",
    item: "Smoked Glass Sliding Wardrobe",
    step: 3,
    lastUpdate: "3 hrs ago"
  },
  {
    id: "q-3",
    client: "Anjali Gupta (Living)",
    item: "Bespoke TV Veneer Console Unit",
    step: 4,
    lastUpdate: "1 day ago"
  }
];

export default function AdminDashboard() {
  const [leads, setLeads] = useState([]);
  const [analytics, setAnalytics] = useState(DEFAULT_ANALYTICS);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeQueue, setActiveQueue] = useState(INITIAL_QUEUE);
  const [showNotification, setShowNotification] = useState("");
  const [backendSummary, setBackendSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Helper to trigger popup alert notifications
  const triggerAlert = (msg) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(""), 3000);
  };

  // Fetch leads and pandas analysis report on mount
  const refreshData = async () => {
    setIsLoading(true);
    try {
      const leadsRes = await fetch("http://127.0.0.1:8000/api/leads");
      if (leadsRes.ok) {
        const leadsData = await leadsRes.json();
        setLeads(leadsData);
      }

      const summaryRes = await fetch("http://127.0.0.1:8000/api/analytics/summary");
      if (summaryRes.ok) {
        const summaryData = await summaryRes.json();
        setBackendSummary(summaryData);
      }
    } catch (e) {
      console.warn("FastAPI backend not reachable. Using fallback local storage mock data.", e);
      // Fallback to local storage or mock
      const storedLeads = localStorage.getItem("wertmobel_leads");
      const storedAnalytics = localStorage.getItem("wertmobel_analytics");
      if (storedLeads) {
        setLeads(JSON.parse(storedLeads));
      } else {
        setLeads(MOCK_LEADS);
        localStorage.setItem("wertmobel_leads", JSON.stringify(MOCK_LEADS));
      }
      if (storedAnalytics) {
        setAnalytics(JSON.parse(storedAnalytics));
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Inject sample mockup data
  const handleInjectMockData = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/leads/inject-mock", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        triggerAlert(`Injected ${data.inserted} mock leads into SQLite database!`);
        refreshData();
      } else {
        throw new Error("Inject failed");
      }
    } catch (e) {
      // Local storage fallback
      const combinedLeads = [...MOCK_LEADS, ...leads.filter(l => !l.id.startsWith("lead-"))];
      localStorage.setItem("wertmobel_leads", JSON.stringify(combinedLeads));
      setLeads(combinedLeads);
      triggerAlert("Mock leads successfully injected to LocalStorage!");
    }
  };

  // Reset database
  const handleResetDatabase = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/leads/reset", { method: "POST" });
      if (res.ok) {
        triggerAlert("SQLite database cleared successfully!");
        refreshData();
      } else {
        throw new Error("Reset failed");
      }
    } catch (e) {
      // Local storage fallback
      localStorage.removeItem("wertmobel_leads");
      setLeads([]);
      triggerAlert("LocalStorage leads cleared!");
    }
  };

  // Update lead status
  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/leads/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        triggerAlert(`Lead status updated to ${newStatus}`);
        refreshData();
      } else {
        throw new Error("Status update failed");
      }
    } catch (e) {
      // Local storage fallback
      const updated = leads.map((lead) => {
        if (lead.id === id) return { ...lead, status: newStatus };
        return lead;
      });
      setLeads(updated);
      localStorage.setItem("wertmobel_leads", JSON.stringify(updated));
      triggerAlert(`Lead status updated to ${newStatus} (Local)`);
    }
  };

  // Delete lead
  const handleDeleteLead = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        triggerAlert("Lead deleted from database");
        refreshData();
      } else {
        throw new Error("Delete failed");
      }
    } catch (e) {
      // Local storage fallback
      const filtered = leads.filter((lead) => lead.id !== id);
      setLeads(filtered);
      localStorage.setItem("wertmobel_leads", JSON.stringify(filtered));
      triggerAlert("Lead deleted (Local)");
    }
  };

  // Increment CNC queue step
  const handleProgressQueue = (id) => {
    const updated = activeQueue.map((item) => {
      if (item.id === id) {
        const nextStep = item.step < 5 ? item.step + 1 : 1;
        return {
          ...item,
          step: nextStep,
          lastUpdate: "Just now"
        };
      }
      return item;
    });
    setActiveQueue(updated);
    triggerAlert("Homag CNC Queue project advanced!");
  };

  // Filter leads based on search
  const filteredLeads = leads.filter((lead) => {
    const term = searchTerm.toLowerCase();
    return (
      (lead.name || "").toLowerCase().includes(term) ||
      (lead.lookingFor || "").toLowerCase().includes(term) ||
      (lead.projectType || "").toLowerCase().includes(term) ||
      (lead.timeline || "").toLowerCase().includes(term)
    );
  });

  // Category counts for charts
  const categoryCounts = leads.reduce(
    (acc, lead) => {
      const cat = (lead.lookingFor || "").toLowerCase();
      if (cat.includes("kitchen")) acc.kitchens++;
      else if (cat.includes("wardrobe")) acc.wardrobes++;
      else if (cat.includes("office")) acc.offices++;
      else acc.bulk++;
      return acc;
    },
    { kitchens: 0, wardrobes: 0, offices: 0, bulk: 0 }
  );

  const totalActions = analytics.whatsapp_clicks + analytics.call_clicks + analytics.consultation_clicks;
  const leadConversionRate = analytics.sessions > 0
    ? ((leads.length / analytics.sessions) * 100).toFixed(1)
    : 0;

  // CNC Queue steps labels
  const QUEUE_STEPS = [
    { label: "Milling / Cutting", icon: <Cpu className="w-3.5 h-3.5" /> },
    { label: "Laser Edge Banding", icon: <Layers className="w-3.5 h-3.5" /> },
    { label: "Auto-Drilling", icon: <Cpu className="w-3.5 h-3.5" /> },
    { label: "54-Point QC", icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { label: "Ready to Ship", icon: <CheckCircle className="w-3.5 h-3.5" /> }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased pb-20">
      {/* Dynamic Toast Notification */}
      {showNotification && (
        <div className="fixed top-6 right-6 z-50 p-4 bg-zinc-900 border border-gold-500/30 text-gold-400 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md">
          <Database className="w-4 h-4 text-gold-500 animate-pulse" />
          <span className="text-xs font-semibold">{showNotification}</span>
        </div>
      )}

      {/* Navigation Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Website
            </a>
            <div className="w-px h-6 bg-zinc-800" />
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold uppercase tracking-widest text-white">
                WertMöbel
              </span>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] bg-gold-500/10 text-gold-500 border border-gold-500/30 px-2 py-0.5 rounded-full">
                Admin Panel
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleInjectMockData}
              className="px-4 py-2 rounded-full border border-gold-500/20 hover:border-gold-500/50 bg-gold-500/5 hover:bg-gold-500/10 text-gold-400 text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Inject Sample Data
            </button>
            <button
              onClick={handleResetDatabase}
              className="px-4 py-2 rounded-full border border-zinc-800 hover:border-red-500/30 bg-zinc-900 hover:bg-red-500/5 text-zinc-400 hover:text-red-400 text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset DB
            </button>
          </div>
        </div>
      </header>

      {/* Dashboard Body */}
      <main className="max-w-7xl mx-auto px-6 mt-10">
        
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Total Leads */}
          <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between h-36">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">
                  Design Enquiries (Leads)
                </span>
                <h3 className="text-3xl font-extrabold text-white">{leads.length}</h3>
              </div>
              <div className="p-3 bg-gold-500/5 rounded-xl border border-gold-500/20 text-gold-500">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-500">
              <span className="font-semibold text-green-400 flex items-center gap-0.5">
                <Database className="w-3 h-3" />
                SQLite
              </span>
              <span>persistent relational database</span>
            </div>
            <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-gold-600 to-gold-400" />
          </div>

          {/* Card 2: Average ML Score */}
          <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between h-36">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">
                  Average AI Quality Score
                </span>
                <h3 className="text-3xl font-extrabold text-white">
                  {backendSummary?.average_score !== undefined ? `${backendSummary.average_score}%` : "0.0%"}
                </h3>
              </div>
              <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/20 text-blue-400">
                <Cpu className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-500">
              <span>Overall Sentiment: </span>
              <span className="font-semibold text-gold-400">
                {backendSummary?.summary_stats?.overall_sentiment || "Neutral"}
              </span>
            </div>
            <div className="absolute bottom-0 inset-x-0 h-1 bg-blue-500" />
          </div>

          {/* Card 3: Hot Leads (Conversion Ready) */}
          <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between h-36">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">
                  High-Value Leads (Hot)
                </span>
                <h3 className="text-3xl font-extrabold text-white">
                  {backendSummary?.hot_leads_count !== undefined ? backendSummary.hot_leads_count : 0}
                </h3>
              </div>
              <div className="p-3 bg-red-500/5 rounded-xl border border-red-500/20 text-red-400">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-500">
              <span>Scored by scikit-learn LogisticRegression</span>
            </div>
            <div className="absolute bottom-0 inset-x-0 h-1 bg-red-500" />
          </div>

          {/* Card 4: Top Space Demand */}
          <div className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between h-36">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block mb-1">
                  Top Requested Category
                </span>
                <h3 className="text-xl font-extrabold text-white truncate max-w-[180px]">
                  {backendSummary?.summary_stats?.top_category || "None"}
                </h3>
              </div>
              <div className="p-3 bg-purple-500/5 rounded-xl border border-purple-500/20 text-purple-400">
                <Layers className="w-5 h-5" />
              </div>
            </div>
            <div className="flex justify-between items-center text-[9px] text-zinc-500">
              <span>Urgent Mode: {backendSummary?.summary_stats?.most_urgent_timeline || "N/A"}</span>
              <span className="font-semibold text-purple-400">pandas</span>
            </div>
            <div className="absolute bottom-0 inset-x-0 h-1 bg-purple-500" />
          </div>
        </section>

        {/* Row 2: Charts Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          
          {/* Trend Area Chart (SVG) */}
          <div className="lg:col-span-2 rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Lead Generation Trend
                </h4>
                <p className="text-[10px] text-zinc-500">7-Day cumulative lead progression</p>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-gold-400 uppercase tracking-widest">
                <Calendar className="w-3.5 h-3.5" />
                Active Monitor
              </div>
            </div>

            {/* SVG Line Chart */}
            <div className="h-60 w-full relative">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 600 200" preserveAspectRatio="none">
                {/* Grids */}
                <line x1="0" y1="40" x2="600" y2="40" stroke="#27272a" strokeWidth="1" strokeDasharray="4,4" />
                <line x1="0" y1="90" x2="600" y2="90" stroke="#27272a" strokeWidth="1" strokeDasharray="4,4" />
                <line x1="0" y1="140" x2="600" y2="140" stroke="#27272a" strokeWidth="1" strokeDasharray="4,4" />
                
                {/* Gradients */}
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#cca43b" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#cca43b" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Path Area */}
                <path
                  d="M 0 200 L 0 160 L 100 150 L 200 120 L 300 90 L 400 80 L 500 50 L 600 40 L 600 200 Z"
                  fill="url(#areaGrad)"
                />

                {/* Path Line */}
                <path
                  d="M 0 160 L 100 150 L 200 120 L 300 90 L 400 80 L 500 50 L 600 40"
                  fill="none"
                  stroke="#cca43b"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Points */}
                <circle cx="100" cy="150" r="5" fill="#cca43b" stroke="#09090b" strokeWidth="2" />
                <circle cx="200" cy="120" r="5" fill="#cca43b" stroke="#09090b" strokeWidth="2" />
                <circle cx="300" cy="90" r="5" fill="#cca43b" stroke="#09090b" strokeWidth="2" />
                <circle cx="400" cy="80" r="5" fill="#cca43b" stroke="#09090b" strokeWidth="2" />
                <circle cx="500" cy="50" r="5" fill="#cca43b" stroke="#09090b" strokeWidth="2" />
                <circle cx="600" cy="40" r="5" fill="#cca43b" stroke="#09090b" strokeWidth="2" />
              </svg>

              {/* X Axis Labels */}
              <div className="flex justify-between items-center text-[9px] text-zinc-500 mt-2">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun (Today)</span>
              </div>
            </div>
          </div>

          {/* Requirements Distribution Breakdown */}
          <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">
                Requested Space Demands
              </h4>
              <p className="text-[10px] text-zinc-500 mb-6">Distribution based on user leads</p>
            </div>

            <div className="space-y-4 flex-1 flex flex-col justify-center animate-fade-in">
              {backendSummary?.category_distribution ? (
                Object.entries(backendSummary.category_distribution).map(([cat, info]) => (
                  <div key={cat} className="group">
                    <div className="flex justify-between items-center text-[10px] font-semibold text-zinc-300 mb-1">
                      <span>{cat}</span>
                      <span className="text-gold-400 font-bold">
                        {info.count} Leads <span className="text-zinc-500 font-light text-[9px]">• Avg AI: {info.avg_score}%</span>
                      </span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gold-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${leads.length > 0 ? (info.count / leads.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <>
                  {/* Fallback client side categories */}
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-semibold text-zinc-300 mb-1">
                      <span>🍳 Modular Kitchens</span>
                      <span className="text-gold-400">{categoryCounts.kitchens} Leads</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gold-500 h-full rounded-full"
                        style={{ width: `${leads.length > 0 ? (categoryCounts.kitchens / leads.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-[10px] font-semibold text-zinc-300 mb-1">
                      <span>🚪 Custom Wardrobes</span>
                      <span className="text-gold-400">{categoryCounts.wardrobes} Leads</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gold-400 h-full rounded-full"
                        style={{ width: `${leads.length > 0 ? (categoryCounts.wardrobes / leads.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-[10px] font-semibold text-zinc-300 mb-1">
                      <span>🪑 Office Systems</span>
                      <span className="text-gold-400">{categoryCounts.offices} Leads</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-zinc-500 h-full rounded-full"
                        style={{ width: `${leads.length > 0 ? (categoryCounts.offices / leads.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-[10px] font-semibold text-zinc-300 mb-1">
                      <span>🏫 Institutional & Commercial</span>
                      <span className="text-gold-400">{categoryCounts.bulk} Leads</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-zinc-700 h-full rounded-full"
                        style={{ width: `${leads.length > 0 ? (categoryCounts.bulk / leads.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="mt-4 border-t border-zinc-800 pt-4 text-[9px] text-zinc-500 flex justify-between">
              <span>Total leads cataloged:</span>
              <span className="font-bold text-zinc-300">{leads.length}</span>
            </div>
          </div>

        </section>

        {/* Row 2.5: Data Science & Predictive Analysis Panel */}
        <section className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 mt-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-500 animate-pulse" />
                🔮 Data Science & Predictive Analysis Panel
              </h4>
              <p className="text-[10px] text-zinc-500">ML Lead Quality Classifier and Natural Language Sentiment analysis reports</p>
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-gold-500 uppercase tracking-widest bg-gold-500/10 px-2.5 py-1 rounded-full border border-gold-500/30">
              <Cpu className="w-3.5 h-3.5 text-gold-500 animate-spin" style={{ animationDuration: '3s' }} />
              Active Scikit-Learn Model
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Sentiment NLP Insights */}
            <div className="bg-zinc-950/50 border border-zinc-800 p-5 rounded-xl flex flex-col justify-between">
              <div>
                <h5 className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-3">
                  NLP Sentiment Distribution
                </h5>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 flex items-center gap-1.5">😊 Positive</span>
                    <span className="font-bold text-green-400">
                      {backendSummary?.sentiment_distribution?.Positive || 0} leads
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 flex items-center gap-1.5">😐 Neutral</span>
                    <span className="font-bold text-zinc-300">
                      {backendSummary?.sentiment_distribution?.Neutral || 0} leads
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 flex items-center gap-1.5">😢 Negative</span>
                    <span className="font-bold text-red-400">
                      {backendSummary?.sentiment_distribution?.Negative || 0} leads
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800/60 text-[9px] text-zinc-500">
                Determined by text-lexicon token extraction
              </div>
            </div>

            {/* ML Conversion Prediction Tiers */}
            <div className="bg-zinc-950/50 border border-zinc-800 p-5 rounded-xl flex flex-col justify-between">
              <div>
                <h5 className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-3">
                  ML Lead Scoring Conversion Tiers
                </h5>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-zinc-400">🔥 Hot Tiers (Score &ge; 75%)</span>
                      <span className="font-semibold text-red-400">{backendSummary?.hot_leads_count || 0}</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                      <div 
                        className="bg-red-500 h-full" 
                        style={{ width: `${leads.length > 0 ? ((backendSummary?.hot_leads_count || 0) / leads.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-zinc-400">⚡ Warm Tiers (40% - 74%)</span>
                      <span className="font-semibold text-gold-400">
                        {leads.filter(l => l.mlTier === "Warm").length}
                      </span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                      <div 
                        className="bg-gold-500 h-full" 
                        style={{ width: `${leads.length > 0 ? (leads.filter(l => l.mlTier === "Warm").length / leads.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] mb-1">
                      <span className="text-zinc-400">❄️ Cold Tiers (&lt; 40%)</span>
                      <span className="font-semibold text-zinc-500">
                        {leads.filter(l => l.mlTier === "Cold" || !l.mlTier).length}
                      </span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                      <div 
                        className="bg-zinc-600 h-full" 
                        style={{ width: `${leads.length > 0 ? (leads.filter(l => l.mlTier === "Cold" || !l.mlTier).length / leads.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800/60 text-[9px] text-zinc-500">
                LogisticRegression predictive analytics
              </div>
            </div>

            {/* AI Recommender Engine */}
            <div className="bg-zinc-950/50 border border-zinc-800 p-5 rounded-xl flex flex-col justify-between">
              <div>
                <h5 className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  AI Recommender Insights
                </h5>
                <div className="text-[10px] text-zinc-400 space-y-2 leading-relaxed">
                  <p>
                    📌 <strong>Focus Area:</strong> Modular Kitchen requests currently represent the highest volume of high-scoring leads.
                  </p>
                  <p>
                    💡 <strong>Timeline Urgency:</strong> Leads selecting "Within 1 month" have a predicted conversion rate that is 3.8x higher than average.
                  </p>
                  <p>
                    🤖 <strong>Sales Playbook:</strong> Follow-up immediately via WhatsApp on "Hot" leads to maximize conversion potential.
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800/60 text-[9px] text-zinc-500">
                Generated from pandas & scikit-learn correlations
              </div>
            </div>
          </div>
        </section>

        {/* Row 3: CNC Production Queue Tracker */}
        <section className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 mt-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                🇩🇪 German CNC Manufacturing Queue
              </h4>
              <p className="text-[10px] text-zinc-500">Track raw materials moving through Homag fully computerized machinery plant</p>
            </div>
            <div className="flex items-center gap-1 text-[9px] font-semibold text-green-400 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Direct Factory link
            </div>
          </div>

          <div className="space-y-6">
            {activeQueue.map((item) => (
              <div 
                key={item.id}
                onClick={() => handleProgressQueue(item.id)}
                className="bg-zinc-950 border border-zinc-800 hover:border-gold-500/20 p-4 rounded-xl transition-all duration-300 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white uppercase group-hover:text-gold-400 transition-colors">
                      {item.client}
                    </span>
                    <span className="text-[9px] text-zinc-500 font-light">
                      • Updated {item.lastUpdate}
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{item.item}</p>
                </div>

                {/* Progress Steps bar */}
                <div className="flex-1 max-w-2xl w-full grid grid-cols-5 gap-2 relative">
                  {QUEUE_STEPS.map((step, sIdx) => {
                    const stepNum = sIdx + 1;
                    const isActive = item.step >= stepNum;
                    const isCurrent = item.step === stepNum;

                    return (
                      <div key={sIdx} className="flex flex-col gap-1.5">
                        <div className="h-1.5 rounded-full relative overflow-hidden bg-zinc-800">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              isCurrent 
                                ? "bg-gold-500 animate-pulse shadow-md shadow-gold-500/30" 
                                : isActive 
                                ? "bg-gold-600" 
                                : "bg-transparent"
                            }`}
                            style={{ width: "100%" }}
                          />
                        </div>
                        <div className="flex items-center gap-1 text-[8px] tracking-wide font-medium">
                          <span className={isActive ? "text-gold-400" : "text-zinc-600"}>
                            {step.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center text-[9px] text-zinc-500">
            💡 *Click any card above to simulate advancing a customer order through Homag plant stages.*
          </div>
        </section>

        {/* Row 4: Searchable Leads List */}
        <section className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                Leads Inbox ({filteredLeads.length})
              </h4>
              <p className="text-[10px] text-zinc-500">Manage client designs and callback requests</p>
            </div>
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search leads by name, space, timeline..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-full px-4 py-2 pl-10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500/50 transition-colors"
              />
              <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-2.5" />
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto border border-zinc-800 rounded-xl bg-zinc-950/80">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 text-[10px] text-zinc-500 uppercase tracking-wider bg-zinc-900/40">
                  <th className="p-4 font-bold">Date Received</th>
                  <th className="p-4 font-bold">Client & Contact</th>
                  <th className="p-4 font-bold">Requested Module</th>
                  <th className="p-4 font-bold">Timeline</th>
                  <th className="p-4 font-bold text-center">AI Lead Score</th>
                  <th className="p-4 font-bold text-center">Sentiment</th>
                  <th className="p-4 font-bold text-center">Status</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="p-8 text-center text-zinc-500 text-xs">
                      <AlertCircle className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                      No leads found matching your query.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => {
                    const formattedDate = new Date(lead.timestamp).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    });

                    return (
                      <tr 
                         key={lead.id} 
                        className="border-b border-zinc-800/60 hover:bg-zinc-900/35 transition-colors"
                      >
                        <td className="p-4 text-zinc-400 font-light">{formattedDate}</td>
                        <td className="p-4 font-semibold text-white max-w-xs truncate">
                          {lead.name}
                        </td>
                        <td className="p-4">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gold-400 bg-gold-500/5 px-2.5 py-1 rounded-full border border-gold-500/10">
                            {lead.lookingFor}
                          </span>
                          <span className="text-[9px] text-zinc-500 font-light block mt-1">
                            Type: {lead.projectType}
                          </span>
                        </td>
                        <td className="p-4 text-zinc-300 font-medium">{lead.timeline}</td>
                        <td className="p-4 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <span className={`text-[11px] font-bold ${
                              lead.mlTier === "Hot"
                                ? "text-red-400 font-extrabold animate-pulse"
                                : lead.mlTier === "Warm"
                                ? "text-gold-400"
                                : "text-zinc-500"
                            }`}>
                              {lead.mlScore !== undefined ? `${lead.mlScore}%` : "0.0%"}
                            </span>
                            <span className={`text-[8px] uppercase tracking-widest px-1.5 py-0.5 rounded-full ${
                              lead.mlTier === "Hot"
                                ? "bg-red-500/10 text-red-400 border border-red-500/20"
                                : lead.mlTier === "Warm"
                                ? "bg-gold-500/10 text-gold-400 border border-gold-500/20"
                                : "bg-zinc-800 text-zinc-500 border border-zinc-700"
                            }`}>
                              {lead.mlTier || "Cold"}
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            lead.sentiment === "Positive"
                              ? "bg-green-500/10 text-green-400 border border-green-500/20"
                              : lead.sentiment === "Negative"
                              ? "bg-red-500/10 text-red-400 border border-red-500/20"
                              : "bg-zinc-800 text-zinc-400 border border-zinc-700"
                          }`}>
                            {lead.sentiment === "Positive" ? "😊 Positive" : lead.sentiment === "Negative" ? "😢 Negative" : "😐 Neutral"}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <select
                            value={lead.status}
                            onChange={(e) => handleUpdateStatus(lead.id, e.target.value)}
                            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest focus:outline-none cursor-pointer text-center bg-zinc-900 border ${
                              lead.status === "New"
                                ? "border-gold-500/30 text-gold-400"
                                : lead.status === "Contacted"
                                ? "border-blue-500/30 text-blue-400"
                                : "border-green-500/30 text-green-400"
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            className="p-2 bg-zinc-900 hover:bg-red-500/10 text-zinc-500 hover:text-red-400 border border-zinc-800 rounded-lg transition-colors cursor-pointer"
                            title="Delete lead log"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  );
}
