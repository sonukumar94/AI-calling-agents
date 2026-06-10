import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import LoginSignup from "./components/LoginSignup";
import DashboardOverview from "./components/DashboardOverview";
import CustomerLeadManagement from "./components/CustomerLeadManagement";
import CampaignBuilder from "./components/CampaignBuilder";
import AIAgentTester from "./components/AIAgentTester";
import CallListMetrics from "./components/CallListMetrics";
import TeamManagement from "./components/TeamManagement";
import SubscriptionPlans from "./components/SubscriptionPlans";
import SettingsConfig from "./components/SettingsConfig";

import {
  LayoutDashboard,
  Users,
  Megaphone,
  Volume2,
  PhoneCall,
  Activity,
  Award,
  Settings,
  LogOut,
  Sparkles,
  Menu,
  X,
  Layers,
  PhoneIncoming,
  ShieldCheck,
  Building
} from "lucide-react";

function MainAppShell() {
  const {
    user,
    setUser,
    activeTab,
    setActiveTab,
    currentRole,
    currentIndustry,
    isDarkMode,
    setIsDarkMode,
    industryDetails
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!user.isLoggedIn) {
    return <LoginSignup />;
  }

  // Sidebar items mapped directly to pages
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "leads", label: "Customers & Leads", icon: Users },
    { id: "campaigns", label: "Campaigns", icon: Megaphone },
    { id: "agents", label: "AI Voice Agents", icon: Volume2 },
    { id: "calls", label: "Recording & Calls", icon: PhoneCall },
    { id: "team", label: "Team Management", icon: ShieldCheck },
    { id: "subscription", label: "Subscriptions", icon: Award },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleLogout = () => {
    setUser({ ...user, isLoggedIn: false });
  };

  const renderActiveTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />;
      case "leads":
        return <CustomerLeadManagement />;
      case "campaigns":
        return <CampaignBuilder />;
      case "agents":
        return <AIAgentTester />;
      case "calls":
        return <CallListMetrics />;
      case "team":
        return <TeamManagement />;
      case "subscription":
        return <SubscriptionPlans />;
      case "settings":
        return <SettingsConfig />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className={`min-h-screen flex text-slate-100 ${isDarkMode ? "bg-slate-950" : "bg-slate-50 text-slate-900"}`}>
      
      {/* BACKGROUND DECORATIONS (SUBTLE ENTERPRISE GLOW) */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* DESKTOP SIDEBAR PANEL */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900/60 border-r border-slate-800/80 p-5 shrink-0 backdrop-blur-md justify-between z-10">
        <div className="space-y-6">
          
          {/* Platform Identity branding */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-600/35">
              <PhoneIncoming className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <span className="font-display font-extrabold text-white text-base tracking-tight block">Vocalis Core</span>
              <span className="text-[9px] text-indigo-400 font-mono tracking-widest uppercase block">Voice SaaS Node</span>
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-3 rounded-lg flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Industry Presets</span>
              <span className="text-xs text-white block font-semibold truncate">{currentIndustry}</span>
            </div>
          </div>

          {/* Nav list */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition duration-150 ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/15"
                      : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Foot user card info */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center gap-2.5 px-1 min-w-0">
            <div className="w-8.5 h-8.5 rounded-full bg-slate-800 flex items-center justify-center font-bold text-indigo-400 shrink-0 text-sm">
              {user.name[0]}
            </div>
            <div className="min-w-0">
              <span className="text-xs text-white font-bold block truncate" title={user.name}>{user.name}</span>
              <span className="text-[10px] text-indigo-400 block font-mono capitalize truncate">{currentRole}</span>
            </div>
          </div>

          <button
            id="sidebar-logout-btn"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-slate-500 hover:text-rose-400 text-xs transition rounded-lg hover:bg-rose-500/5 font-semibold"
          >
            <LogOut className="w-4 h-4" />
            <span>Mute Admin Console</span>
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER BAR */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-slate-900 border-b border-slate-800/80 px-4 py-3 flex justify-between items-center z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <PhoneIncoming className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-white text-sm tracking-tight">Vocalis Core</span>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 text-slate-400 hover:text-white transition"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* MOBILE POPUP MENU DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-slate-950/95 z-20 pt-16 flex flex-col justify-between p-5 animate-fadeIn">
          <div className="space-y-4">
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition ${
                      isActive ? "bg-indigo-600 text-white" : "text-slate-400"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-indigo-400">
                {user.name[0]}
              </div>
              <div>
                <span className="text-xs text-white font-bold block">{user.name}</span>
                <span className="text-[9px] text-slate-500 font-mono block">{currentRole}</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-slate-400 hover:text-rose-400 p-2 flex items-center gap-1.5 text-xs font-semibold"
            >
              <LogOut className="w-4 h-4" />
              <span>Exit</span>
            </button>
          </div>
        </div>
      )}

      {/* PRIMARY CONTROLLER STAGE */}
      <main className="flex-1 min-w-0 pt-16 lg:pt-0 flex flex-col justify-between">
        
        {/* Main Content Area */}
        <div className="p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6 z-10 flex-1">
          
          {/* Page Title & Breadcrumbs header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-slate-900 pb-5">
            <div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono tracking-wider uppercase mb-1">
                <span>Enterprise Portal</span>
                <span>/</span>
                <span className="text-indigo-400 font-bold">{activeTab}</span>
              </div>
              <h1 className="text-2xl font-display font-black text-white tracking-tight flex items-center gap-3">
                <span>{navItems.find(n => n.id === activeTab)?.label} Control</span>
                <span className="text-xs font-mono font-normal bg-indigo-505 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 py-0.5 px-2 rounded-full uppercase">
                  v2.4.0 Live
                </span>
              </h1>
            </div>

            {/* Quick Status Bar */}
            <div className="flex gap-2.5 items-center bg-slate-900/30 p-2 border border-slate-800/80 rounded-lg backdrop-blur text-xs font-mono">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Line 1 Connected</span>
              </div>
              <span className="text-slate-650 text-slate-700">|</span>
              <span className="text-slate-400">Sub-Latency: 95ms</span>
            </div>
          </div>

          {/* Render individual page */}
          <div className="animate-fadeIn">
            {renderActiveTabContent()}
          </div>

        </div>

        {/* Footer info line */}
        <footer className="py-4 border-t border-slate-900 bg-slate-950/40 text-[10px] text-slate-600 text-center font-mono z-10">
          <span>AI Voice Calling Agent Platforms • Lyzr & Twilio Powered Channels • Active Host: {currentIndustry} Framework</span>
        </footer>

      </main>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppShell />
    </AppProvider>
  );
}
