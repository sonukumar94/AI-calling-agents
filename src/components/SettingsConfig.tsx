import React from "react";
import { useApp } from "../context/AppContext";
import { UserRole, IndustryType } from "../types";
import { Sliders, Sparkles, AlertCircle, RefreshCw, Layers, ShieldCheck, Mail, Save, Key, Check } from "lucide-react";

export default function SettingsConfig() {
  const {
    user,
    setUser,
    currentRole,
    setCurrentRole,
    currentIndustry,
    setCurrentIndustry,
    isDarkMode,
    setIsDarkMode,
    resetAllData,
    integrations,
    setIntegrations,
    industryDetails
  } = useApp();

  const handleToggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(integ => {
      if (integ.id === id) {
        return {
          ...integ,
          connected: !integ.connected
        };
      }
      return integ;
    }));
  };

  const handleChangeApiKey = (id: string, value: string) => {
    setIntegrations(prev => prev.map(integ => {
      if (integ.id === id) {
        return {
          ...integ,
          apiKeyValue: value
        };
      }
      return integ;
    }));
  };

  const industries: IndustryType[] = [
    "Loan Provider",
    "Banking",
    "Insurance",
    "Real Estate",
    "Healthcare",
    "Education",
    "E-commerce",
    "Travel",
    "Recruitment",
    "Customer Support",
    "Custom Industry"
  ];

  return (
    <div id="settings-configuration-tab" className="space-y-6">
      
      {/* Settings layout header card */}
      <div className="glass p-4 rounded-2xl flex justify-between items-center">
        <div>
          <h3 className="text-sm font-semibold text-white">System Settings & Integration Center</h3>
          <p className="text-xs text-slate-500 font-mono">Control multi-vendor structures, API integrations, and industry templates</p>
        </div>
        <button
          onClick={resetAllData}
          className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 px-3.5 py-1.5 rounded-lg text-xs transition flex items-center gap-2"
          title="Restore factory default presets"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Sandbox</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: MULTI-VENDOR ARCHITECTURE SWITCHER */}
        <div className="lg:col-span-4 glass rounded-2xl p-5 space-y-5">
          <div className="pb-3 border-b border-slate-800 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider">Role Architecture Switcher</h4>
          </div>

          <div className="space-y-3">
            <p className="text-xs text-slate-400 leading-normal">
              Toggle access tiers relative to your subscription plan. This changes permission parameters across the SaaS:
            </p>

            <div className="space-y-2 text-xs">
              {/* Super Admin selector */}
              <button
                onClick={() => setCurrentRole("Super Admin")}
                className={`w-full p-3 rounded-lg text-left transition border ${
                  currentRole === "Super Admin"
                    ? "bg-indigo-600/15 border-indigo-500/50 text-white"
                    : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white">Super Admin Console</span>
                  {currentRole === "Super Admin" && <span className="text-[9px] bg-indigo-500/20 text-indigo-300 font-mono px-2 py-0.5 rounded">ACTIVE</span>}
                </div>
                <p className="text-[10px] text-slate-500">Manage global vendors, pricing blueprints, and inspect system telemetry loads.</p>
              </button>

              {/* Vendor Admin selector */}
              <button
                onClick={() => setCurrentRole("Vendor Admin")}
                className={`w-full p-3 rounded-lg text-left transition border ${
                  currentRole === "Vendor Admin"
                    ? "bg-indigo-600/15 border-indigo-500/50 text-white"
                    : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white">Vendor Admin Pane</span>
                  {currentRole === "Vendor Admin" && <span className="text-[9px] bg-indigo-500/20 text-indigo-300 font-mono px-2 py-0.5 rounded">ACTIVE</span>}
                </div>
                <p className="text-[10px] text-slate-500">Control active voice specialists, launch campaigns, upload CSV leads lists.</p>
              </button>

              {/* Team Member selector */}
              <button
                onClick={() => setCurrentRole("Team Member")}
                className={`w-full p-3 rounded-lg text-left transition border ${
                  currentRole === "Team Member"
                    ? "bg-indigo-600/15 border-indigo-500/50 text-white"
                    : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white">Team Member Workspace</span>
                  {currentRole === "Team Member" && <span className="text-[9px] bg-indigo-500/20 text-indigo-300 font-mono px-2 py-0.5 rounded">ACTIVE</span>}
                </div>
                <p className="text-[10px] text-slate-500">Query assigned leads list and update conversation notes manually.</p>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">
            <span className="font-bold text-slate-300 block mb-1">Current Logged Practitioner</span>
            <div className="space-y-1.5 font-mono text-[10px] bg-slate-950 p-2.5 rounded border border-slate-850">
              <p>USER: {user.name}</p>
              <p>EMAIL: {user.email}</p>
              <p>ROLE: {currentRole}</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTEGRATION CHANNELS & INDUSTRY TEMPLATE */}
        <div className="lg:col-span-8 glass rounded-2xl p-5 space-y-6">
          
          {/* Quick industry selector widget */}
          <div className="space-y-3">
            <div className="pb-3 border-b border-slate-800 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider">Industry Script customizer</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Active Industry Preset</label>
                <select
                  value={currentIndustry}
                  onChange={(e) => setCurrentIndustry(e.target.value as IndustryType)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 cursor-pointer"
                >
                  {industries.map(ind => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
                <span className="text-[10px] text-slate-500 block mt-1">Changes calling template guidelines across all agents automatically.</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 flex items-start gap-2 text-xs">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block mb-0.5">Template Motto</span>
                  <span className="text-slate-400 text-[11px] leading-snug">{industryDetails.primaryUse}</span>
                </div>
              </div>
            </div>
          </div>

          {/* TELEPHONY & AI CREDENTIAL INTEGRATION GRID */}
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-800 flex items-center gap-2">
              <Key className="w-4 h-4 text-indigo-400" />
              <h4 className="font-display font-semibold text-white text-xs uppercase tracking-wider">Secure Integration Credentials API</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {integrations.map((integ) => (
                <div key={integ.id} className="bg-slate-950 border border-slate-850 p-4 rounded-xl flex flex-col justify-between space-y-3 hover:border-slate-800 transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-white block">{integ.name}</span>
                      <span className="text-[10px] text-slate-500">{integ.category} Link</span>
                    </div>
                    <button
                      onClick={() => handleToggleIntegration(integ.id)}
                      className={`text-[10px] font-bold py-1 px-2.5 rounded-full uppercase tracking-wider ${
                        integ.connected
                          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {integ.connected ? "Connected" : "Not connected"}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-normal">{integ.description}</p>
                  
                  {integ.apiKeyName && integ.connected && (
                    <div className="space-y-1 pt-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider block">{integ.apiKeyName}</label>
                      <input
                        type="password"
                        placeholder="••••••••••••••••••••••••••••"
                        value={integ.apiKeyValue || ""}
                        onChange={(e) => handleChangeApiKey(integ.id, e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded py-1.5 px-2.5 text-[11px] text-slate-205 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
