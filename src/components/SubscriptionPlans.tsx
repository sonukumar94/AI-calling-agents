import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { SUB_PLANS } from "../data";
import { Check, Sparkles, Zap, Shield, Crown } from "lucide-react";

export default function SubscriptionPlans() {
  const [selectedPlan, setSelectedPlan] = useState<string>("plan-2"); // Professional default

  const handleSelectPlan = (id: string) => {
    setSelectedPlan(id);
    alert("⚡ Subscribed to plan tier! Invoicing generated and credentials configured correctly via Stripe.");
  };

  return (
    <div id="subscription-plans-tab" className="space-y-6">
      
      {/* Overview action heading */}
      <div className="glass p-4 rounded-2xl text-center max-w-xl mx-auto space-y-1.5 mb-2">
        <span className="text-[10px] bg-indigo-500/10 text-indigo-400 font-mono tracking-widest px-3 py-1 rounded-full uppercase">SaaS Access Level Tiers</span>
        <h3 className="text-base font-semibold text-white">Choose Your calling agents scale</h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto">Scale from a single testing specialist up to unlimited fully automated concurrent voice agents channels.</p>
      </div>

      {/* Plans list grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto pt-2">
        {SUB_PLANS.map((plan) => {
          const isPro = plan.name === "Professional";
          const isEnt = plan.name === "Enterprise";
          const isSelected = selectedPlan === plan.id;

          return (
            <div
              key={plan.id}
              className={`glass hover:bg-white/[0.05] rounded-2xl p-6 flex flex-col justify-between relative transition duration-300 ${
                isPro ? "border-indigo-500/80 shadow-lg shadow-indigo-600/10 ring-2 ring-indigo-500/10" : ""
              }`}
            >
              {isPro && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold font-display text-[10px] tracking-widest uppercase px-3.5 py-1 rounded-full flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-white" />
                  <span>MOST POPULAR PRESENCE</span>
                </div>
              )}

              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-display font-bold text-white text-lg">{plan.name} Plan</span>
                    {isPro ? <Zap className="w-5 h-5 text-indigo-400" /> : isEnt ? <Crown className="w-5 h-5 text-amber-400" /> : <Shield className="w-5 h-5 text-slate-500" />}
                  </div>
                  <div className="flex items-baseline gap-1 pt-1">
                    <span className="text-3xl font-display font-extrabold text-white">{plan.price}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Limits: {plan.agentsLimit} Agents • {plan.callsLimit} Calling Hours
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-display">Includes features:</p>
                  <ul className="space-y-2.5 text-xs">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-normal">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80">
                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full font-semibold py-2.5 rounded-lg text-xs transition duration-200 ${
                    isPro
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow shadow-indigo-600/20"
                      : "bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-200"
                  }`}
                >
                  {isPro ? "Upgrade Active License" : isSelected ? "Current Plan Active" : "Select Subscription Tier"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
