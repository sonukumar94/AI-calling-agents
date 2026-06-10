import React from "react";
import { useApp } from "../context/AppContext";
import { Phone, CheckCircle, Clock, TrendingUp, Users, DollarSign, Activity, AlertCircle, Sparkles, Wifi, RefreshCw, Shield } from "lucide-react";

export default function DashboardOverview() {
  const { leads, calls, campaigns, currentIndustry, industryDetails, currentRole } = useApp();

  // Real-time API latency monitor state
  const [latencies, setLatencies] = React.useState({
    twilio: 86,
    openai: 178,
    lyzr: 41
  });
  const [isPinging, setIsPinging] = React.useState(false);

  // Interval fluctuation for high-fidelity look
  React.useEffect(() => {
    const interval = setInterval(() => {
      if (!isPinging) {
        setLatencies(prev => ({
          twilio: Math.max(70, Math.min(130, prev.twilio + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 4))),
          openai: Math.max(140, Math.min(240, prev.openai + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 6))),
          lyzr: Math.max(30, Math.min(65, prev.lyzr + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3)))
        }));
      }
    }, 3500);
    return () => clearInterval(interval);
  }, [isPinging]);

  const runLatencyDiagnostic = () => {
    setIsPinging(true);
    setTimeout(() => {
      setLatencies({
        twilio: Math.floor(Math.random() * 25) + 75, // 75-100ms
        openai: Math.floor(Math.random() * 70) + 140, // 140-210ms
        lyzr: Math.floor(Math.random() * 15) + 35 // 35-50ms
      });
      setIsPinging(false);
    }, 850);
  };

  const getLatencyIndicator = (ms: number, service: "twilio" | "openai" | "lyzr") => {
    if (service === "lyzr") {
      if (ms < 45) return { status: "Optimal", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", indicator: "bg-emerald-500" };
      if (ms < 58) return { status: "Nominal", color: "text-amber-400 bg-amber-500/10 border-amber-500/20", indicator: "bg-amber-500" };
      return { status: "Degraded", color: "text-rose-400 bg-rose-500/10 border-rose-500/20", indicator: "bg-rose-500" };
    }
    if (service === "twilio") {
      if (ms < 95) return { status: "Optimal", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", indicator: "bg-emerald-500" };
      if (ms < 120) return { status: "Nominal", color: "text-amber-400 bg-amber-500/10 border-amber-500/20", indicator: "bg-amber-500" };
      return { status: "Degraded", color: "text-rose-400 bg-rose-500/10 border-rose-500/20", indicator: "bg-rose-500" };
    }
    // OpenAI thresholds
    if (ms < 160) return { status: "Optimal", color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", indicator: "bg-emerald-500" };
    if (ms < 210) return { status: "Nominal", color: "text-amber-400 bg-amber-500/10 border-amber-500/20", indicator: "bg-amber-500" };
    return { status: "Degraded", color: "text-rose-400 bg-rose-500/10 border-rose-500/20", indicator: "bg-rose-500" };
  };

  // Dynamically calculate KPIs based on leads and calls
  const totalCalls = calls.length + 1280; // mock high base
  const connectedCalls = calls.filter(c => c.status === "Connected").length + 942;
  const missedCalls = calls.filter(c => c.status !== "Connected" && c.status !== "No Answer").length + 85;
  const qualifiedLeads = leads.filter(l => ["Qualified", "Appointment Booked", "Converted"].includes(l.status)).length + 180;
  
  // Custom revenue generation metric representation
  const revenueGeneratedValue = leads.filter(l => l.status === "Converted").length * 1250 + 48200;
  const conversionRate = (leads.filter(l => ["Converted", "Appointment Booked"].includes(l.status)).length / leads.length * 100).toFixed(1);

  // Industry-specific metric cards
  const activeMetrics = [
    {
      id: "metric-1",
      label: "Total Connected Calls",
      value: connectedCalls,
      change: "+12.4% vs last week",
      trend: "up",
      icon: Phone,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    },
    {
      id: "metric-2",
      label: industryDetails.metricLabel || "Qualified Pipeline",
      value: industryDetails.metricVal || `${qualifiedLeads} Leads`,
      change: "+8.2% conversion spike",
      trend: "up",
      icon: CheckCircle,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      id: "metric-3",
      label: "Mean Call Latency",
      value: "95 ms",
      change: "Optimized (sub-100ms standard)",
      trend: "down",
      icon: Activity,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
    },
    {
      id: "metric-4",
      label: "Estimated Generated Rev",
      value: `$${revenueGeneratedValue.toLocaleString()}`,
      change: `Industry value: ${industryDetails.tagline}`,
      trend: "up",
      icon: DollarSign,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20"
    }
  ];

  return (
    <div id="dashboard-overview-tab" className="space-y-6">
      
      {/* Industry Banner with taglines */}
      <div className="bg-gradient-to-r from-indigo-900/30 to-slate-900 border border-slate-800/80 rounded-xl p-5 md:p-6 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-1/2 -right-16 w-60 h-60 bg-indigo-500/5 rounded-full blur-2xl" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <span className="text-xs bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-mono px-3 py-1 rounded">
              Active Focus: {currentIndustry} Platform
            </span>
            <h2 className="text-xl md:text-2xl font-display font-bold text-white mt-2">
              Industry Customization: {industryDetails.tagline}
            </h2>
            <p className="text-xs md:text-sm text-slate-400 max-w-2xl">
              Use-case profile loaded. AI voice agent greetings and parameters optimized for {industryDetails.primaryUse}
            </p>
          </div>
          {currentRole === "Super Admin" && (
            <div className="shrink-0 bg-amber-500/10 border border-amber-500/30 text-amber-300 rounded-lg p-3 text-xs max-w-xs">
              <span className="font-semibold block mb-0.5">⭐ Super Admin Node Control</span>
              Overlooking all managed vendor deployments and call server loads.
            </div>
          )}
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {activeMetrics.map((met) => {
          const Icon = met.icon;
          const isRev = met.label === "Estimated Generated Rev";
          return (
            <div
              key={met.id}
              className={`glass p-4 rounded-xl hover:bg-white/[0.05] transition-all duration-300 ${
                isRev ? "border-indigo-500/30 bg-indigo-500/5 shadow-[0_0_12px_rgba(99,102,241,0.05)]" : ""
              }`}
            >
              <div className="flex justify-between items-start">
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{met.label}</p>
                <div className={`p-1.5 rounded-lg border ${met.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <div className="mt-3">
                <span className={`text-2xl font-display font-extrabold ${isRev ? "gradient-text" : "text-white"}`}>
                  {met.value}
                </span>
                <span className="block text-[10px] text-slate-500 mt-0.5 font-mono">
                  {met.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Gorgeous charts section (SVG Custom) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Call Volume Chart Curve */}
        <div className="lg:col-span-8 glass rounded-2xl p-5">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-sm font-semibold text-white">Continuous Call Analytics & Synthesis Load</h3>
              <p className="text-xs text-slate-500 font-mono">Real-time daily concurrent conversations count (sub-100ms pipelines)</p>
            </div>
            <span className="text-xs bg-slate-950 border border-slate-800/80 px-3 py-1 text-indigo-400 font-mono rounded-lg">
              Total: {totalCalls} Completed
            </span>
          </div>

          {/* SVG Line Graph */}
          <div className="h-60 w-full relative flex items-end">
            <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* grid lines */}
              <line x1="0" y1="40" x2="500" y2="40" stroke="#1e293b" strokeDasharray="3,3" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#1e293b" strokeDasharray="3,3" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#1e293b" strokeDasharray="3,3" />
              
              {/* fill gradient */}
              <path
                d="M 0 160 Q 70 140 100 120 Q 150 140 200 90 Q 250 110 300 60 Q 380 90 420 50 Q 460 70 500 20 L 500 200 L 0 200 Z"
                fill="url(#chartGradient)"
              />
              
              {/* actual spline path */}
              <path
                d="M 0 160 Q 70 140 100 120 Q 150 140 200 90 Q 250 110 300 60 Q 380 90 420 50 Q 460 70 500 20"
                fill="none"
                stroke="#5452f6"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* anchor dots */}
              <circle cx="100" cy="120" r="5" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="200" cy="90" r="5" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="300" cy="60" r="5" fill="#06b6d4" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="420" cy="50" r="5" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" />
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[10px] text-slate-500 font-mono pt-2 px-1">
              <span>08:00 AM</span>
              <span>11:00 AM</span>
              <span>02:00 PM</span>
              <span>04:00 PM</span>
              <span>06:00 PM</span>
              <span>Current Time</span>
            </div>
          </div>
        </div>

        {/* Campaign Funnel Results Ratio */}
        <div className="lg:col-span-4 glass rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-white mb-2">Campaign Status Ratio</h3>
          <p className="text-xs text-slate-500 font-mono mb-4">Total lead pipeline conversions</p>

          <div className="relative flex items-center justify-center p-6">
            <svg width="150" height="150" viewBox="0 0 100 100" className="transform -rotate-90">
              {/* background tracking circle */}
              <circle cx="50" cy="50" r="40" stroke="#1e293b" strokeWidth="11" fill="transparent" />
              {/* primary color sector (conversion) */}
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="#4f46e5"
                strokeWidth="11"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset={251.2 - (251.2 * parseFloat(conversionRate)) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-2xl font-extrabold text-white block font-mono">{conversionRate}%</span>
              <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-sans">Conversion</span>
            </div>
          </div>

          <div className="space-y-3 mt-4 text-xs">
            <div className="flex justify-between items-center text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-indigo-500 rounded-full" />
                <span>Appointments Booking Rate</span>
              </div>
              <span className="font-mono text-slate-200">{conversionRate}%</span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-slate-700 rounded-full" />
                <span>General follow ups</span>
              </div>
              <span className="font-mono text-slate-200">18.2%</span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-rose-500/60 rounded-full" />
                <span>Not interested / DND</span>
              </div>
              <span className="font-mono text-slate-200">9.4%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Suggested KPI Action Cards based on active industry */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Automated Industry KPIs suggestions</span>
        </h3>
        <p className="text-xs text-slate-400 mb-4">Our LLM has custom configured three core metrics for {currentIndustry} workflows:</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(industryDetails.suggestedKpis || ["Call resolution", "Synthesizer feedback speed", "Satisfactions score"]).map((kpi: string, index: number) => (
            <div key={index} className="bg-slate-950/60 border border-slate-800/80 p-3.5 rounded-xl flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center font-mono font-bold text-sm text-indigo-400">
                0{index + 1}
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-200 block">{kpi}</span>
                <span className="text-[10px] text-emerald-400 font-mono tracking-wider">✓ ACTIVE PRESET</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* System Health Monitor Widget */}
      <div className="glass rounded-2xl p-5 border-t border-slate-800/80">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-3 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="absolute w-4.5 h-4.5 rounded-full bg-emerald-500/20 animate-ping" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <span>System Health Monitor</span>
                <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-normal uppercase">Real-Time Indicators</span>
              </h3>
              <p className="text-xs text-slate-500 font-mono">Real-time latency diagnostics for Twilio Voice Channels and OpenAI synthesis nodes</p>
            </div>
          </div>
          
          <button
            onClick={runLatencyDiagnostic}
            disabled={isPinging}
            className={`w-full md:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-300 disabled:text-slate-600 border border-slate-800 rounded-lg px-3.5 py-1.5 text-xs font-semibold font-mono transition duration-150 ${
              isPinging ? "cursor-wait opacity-60" : ""
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isPinging ? "animate-spin text-indigo-400" : ""}`} />
            <span>{isPinging ? "Pinging Nodes..." : "Test Diagnostics"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Twilio Monitor */}
          {(() => {
            const statusStyle = getLatencyIndicator(latencies.twilio, "twilio");
            return (
              <div className="bg-slate-950/40 border border-slate-900 p-3.5 rounded-xl flex items-center justify-between hover:border-slate-850 hover:bg-slate-900/10 transition duration-200">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border font-semibold ${statusStyle.color}`}>
                    <Wifi className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block">Twilio Voice Node</span>
                    <span className="text-[10px] text-slate-500 block font-mono">SIP WebRTC Link</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className={`w-2 h-2 rounded-full ${statusStyle.indicator}`} />
                    <span className="text-xs font-bold text-white font-mono">{latencies.twilio} ms</span>
                  </div>
                  <span className={`text-[9px] font-mono tracking-wider uppercase font-semibold ${statusStyle.color.split(' ')[0]}`}>
                    {statusStyle.status}
                  </span>
                </div>
              </div>
            );
          })()}

          {/* OpenAI Monitor */}
          {(() => {
            const statusStyle = getLatencyIndicator(latencies.openai, "openai");
            return (
              <div className="bg-slate-950/40 border border-slate-900 p-3.5 rounded-xl flex items-center justify-between hover:border-slate-850 hover:bg-slate-900/10 transition duration-200">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border font-semibold ${statusStyle.color}`}>
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block">OpenAI TTS Core</span>
                    <span className="text-[10px] text-slate-500 block font-mono">LLM Synthesis API</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className={`w-2 h-2 rounded-full ${statusStyle.indicator}`} />
                    <span className="text-xs font-bold text-white font-mono">{latencies.openai} ms</span>
                  </div>
                  <span className={`text-[9px] font-mono tracking-wider uppercase font-semibold ${statusStyle.color.split(' ')[0]}`}>
                    {statusStyle.status}
                  </span>
                </div>
              </div>
            );
          })()}

          {/* Lyzr Engine Monitor */}
          {(() => {
            const statusStyle = getLatencyIndicator(latencies.lyzr, "lyzr");
            return (
              <div className="bg-slate-950/40 border border-slate-900 p-3.5 rounded-xl flex items-center justify-between hover:border-slate-850 hover:bg-slate-900/10 transition duration-200">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border font-semibold ${statusStyle.color}`}>
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block">Lyzr Core Pipeline</span>
                    <span className="text-[10px] text-slate-500 block font-mono">Telemetry Sync</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className={`w-2 h-2 rounded-full ${statusStyle.indicator}`} />
                    <span className="text-xs font-bold text-white font-mono">{latencies.lyzr} ms</span>
                  </div>
                  <span className={`text-[9px] font-mono tracking-wider uppercase font-semibold ${statusStyle.color.split(' ')[0]}`}>
                    {statusStyle.status}
                  </span>
                </div>
              </div>
            );
          })()}

        </div>
      </div>

    </div>
  );
}
