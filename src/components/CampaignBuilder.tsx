import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Campaign } from "../types";
import { Plus, Play, Pause, Calendar, Users, Volume2, Sparkles, AlertCircle, RefreshCw } from "lucide-react";

export default function CampaignBuilder() {
  const { campaigns, setCampaigns, agents, currentIndustry } = useApp();
  const [showAddCamp, setShowAddCamp] = useState(false);

  // New Campaign Form State
  const [name, setName] = useState("");
  const [selectedAgentId, setSelectedAgentId] = useState("");
  const [scheduledTime, setScheduledTime] = useState("Immediate");
  const [targetUploadedLeads, setTargetUploadedLeads] = useState(150);

  const handleStartStopCampaign = (id: string) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: c.status === "Active" ? "Draft" : "Active"
        };
      }
      return c;
    }));
  };

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const assignedAgent = agents.find(a => a.id === selectedAgentId) || agents[0];

    const newlyCampaign: Campaign = {
      id: "camp-" + Date.now(),
      name: name,
      agentId: assignedAgent?.id || "agent-1",
      agentName: assignedAgent?.name.split(" ")[0] || "Elena",
      voice: assignedAgent?.voice || "English Voice Core (Female - USA)",
      status: scheduledTime === "Immediate" ? "Active" : "Scheduled",
      scheduledTime: scheduledTime,
      leadsUploaded: Number(targetUploadedLeads) || 100,
      leadsProcessed: 0,
      leadsConnected: 0,
      leadsQualified: 0,
      createdAt: new Date().toISOString()
    };

    setCampaigns(prev => [newlyCampaign, ...prev]);
    setShowAddCamp(false);
    
    // reset form
    setName("");
    setScheduledTime("Immediate");
    setTargetUploadedLeads(150);
  };

  return (
    <div id="campaigns-tab" className="space-y-6">
      
      {/* Overview action heading */}
      <div className="flex justify-between items-center glass p-4 rounded-2xl">
        <div>
          <h3 className="text-sm font-semibold text-white">Campaign Scheduler</h3>
          <p className="text-xs text-slate-500 font-mono">Deploy automated outbound high-concurrency calling batches</p>
        </div>
        <button
          id="add-campaign-btn"
          onClick={() => setShowAddCamp(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 rounded-lg text-xs transition flex items-center gap-2 shadow shadow-indigo-600/10"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Launch Campaign Panel</span>
        </button>
      </div>

      {/* Campaign List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {campaigns.map((camp) => (
          <div key={camp.id} className="glass hover:bg-white/[0.05] rounded-2xl p-5 flex flex-col justify-between transition-all duration-300">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className={`text-[9px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  camp.status === "Active" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                  camp.status === "Scheduled" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" :
                  "bg-slate-500/10 text-slate-400 border"
                }`}>
                  {camp.status}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Created: {new Date(camp.createdAt).toLocaleDateString()}</span>
              </div>

              <div>
                <h4 className="font-display font-bold text-white text-sm hover:text-indigo-400 transition cursor-pointer">{camp.name}</h4>
                <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-slate-400">
                  <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Assigned: {camp.agentName} ({camp.voice})</span>
                </div>
              </div>

              {/* Progress metrics sliders */}
              <div className="space-y-2 pt-2 text-xs">
                <div className="flex justify-between font-mono text-[10px] text-slate-500">
                  <span>Processed Leads: {camp.leadsProcessed} / {camp.leadsUploaded}</span>
                  <span>{camp.leadsUploaded > 0 ? ((camp.leadsProcessed / camp.leadsUploaded) * 100).toFixed(0) : 0}%</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${camp.leadsUploaded > 0 ? (camp.leadsProcessed / camp.leadsUploaded) * 100 : 0}%` }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-center pt-2">
                  <div className="bg-slate-950/80 p-1.5 rounded border border-slate-905">
                    <span className="text-slate-400 block">Connected</span>
                    <span className="text-slate-200 font-semibold">{camp.leadsConnected}</span>
                  </div>
                  <div className="bg-slate-950/80 p-1.5 rounded border border-slate-905">
                    <span className="text-slate-400 block">Qualified</span>
                    <span className="text-emerald-400 font-semibold">{camp.leadsQualified}</span>
                  </div>
                  <div className="bg-slate-950/80 p-1.5 rounded border border-slate-905">
                    <span className="text-slate-400 block">Ratio %</span>
                    <span className="text-indigo-400 font-semibold">
                      {camp.leadsConnected > 0 ? ((camp.leadsQualified / camp.leadsConnected) * 100).toFixed(0) : 0}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 mt-4 border-t border-slate-800/80 text-xs justify-between">
              <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[10px]">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Start: {camp.scheduledTime}</span>
              </div>

              <button
                onClick={() => handleStartStopCampaign(camp.id)}
                className={`py-1 px-3 rounded text-[11px] font-semibold transition ${
                  camp.status === "Active" ? "bg-rose-500/10 text-rose-400 hover:bg-rose-500/20" : "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                }`}
              >
                {camp.status === "Active" ? "Deactivate" : "Activate"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* LAUNCH DYNAMIC CAMPAIGN MODAL */}
      {showAddCamp && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-md w-full p-6 text-slate-100 placeholder-slate-550 text-xs">
            <h3 className="font-display font-semibold text-white text-base mb-3">Launch Automated Call Campaign</h3>
            <p className="text-slate-400 text-[11px] mb-4">Initialize background dialers querying available CRM leads matching active {currentIndustry} requirements.</p>

            <form onSubmit={handleCreateCampaign} className="space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">Campaign Descriptive Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Q2 Refinance Outbound Followups"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">Select AI Call Specialist</label>
                <select
                  value={selectedAgentId}
                  onChange={(e) => setSelectedAgentId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-2 text-slate-200 focus:outline-none"
                >
                  <option value="">-- Choose Agent Blueprint --</option>
                  {agents.map(a => <option key={a.id} value={a.id}>{a.name} ({a.voice})</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Launch Schedule</label>
                  <select
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-2 text-slate-200 focus:outline-none"
                  >
                    <option value="Immediate">Immediate / Real-time</option>
                    <option value="Tomorrow 10 AM">Tomorrow 10 AM</option>
                    <option value="Next Monday Noon">Next Monday Noon</option>
                    <option value="Pending Manual Start">Pending Manual Start</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Batch Sizing</label>
                  <input
                    type="number"
                    value={targetUploadedLeads}
                    onChange={(e) => setTargetUploadedLeads(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 bg-indigo-500/5 rounded border border-indigo-500/10 text-indigo-300 flex gap-2.5">
                <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>Launching is automatic. Dialers operate as background server nodes with real-time Sentiment logging.</span>
              </div>

              <div className="flex gap-2 justify-end pt-3 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setShowAddCamp(false)}
                  className="bg-slate-950 text-slate-400 hover:text-slate-200 px-4 py-2 rounded transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded transition shadow shadow-indigo-600/10"
                >
                  Launch Dialer Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
