import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { CallRecord } from "../types";
import { Phone, Download, Clock, Activity, MessageSquare, Play, Pause, ChevronRight, Sparkles, Smile, Flame } from "lucide-react";

export default function CallListMetrics() {
  const { calls, setCalls } = useApp();
  const [selectedCall, setSelectedCall] = useState<CallRecord | null>(calls[0] || null);
  const [isPlayingRecording, setIsPlayingRecording] = useState(false);
  const [audioProgress, setAudioProgress] = useState(30);

  const handleSelectCall = (call: CallRecord) => {
    setSelectedCall(call);
    setIsPlayingRecording(false);
    setAudioProgress(10);
  };

  const getSentimentBadge = (sentiment: string) => {
    switch (sentiment) {
      case "Positive":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "Negative":
        return "bg-rose-500/10 text-rose-400 border border-rose-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border border-slate-550/20";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Connected":
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      case "No Answer":
        return "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border";
    }
  };

  const simulateDownload = (fileName: string) => {
    alert(`⚡ Verifying secure token... Started downloading ${fileName}_transcription_package.zip which includes HD audio recording and text transcription JSON metadata.`);
  };

  return (
    <div id="calls-analysis-tab" className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-955/10 p-1">
      
      {/* LEFT LIST: CALL LOGS */}
      <div className="lg:col-span-5 glass rounded-2xl p-4 h-[600px] flex flex-col">
        <h3 className="font-display font-semibold text-white text-sm mb-4 pb-2 border-b border-slate-800">Recent Completed Calls</h3>
        
        <div className="space-y-2 flex-1 overflow-y-auto scrollbar pr-1">
          {calls.length === 0 ? (
            <p className="text-center py-10 text-xs text-slate-500">No active calls matching pipeline database.</p>
          ) : (
            calls.map((call) => (
              <div
                key={call.id}
                onClick={() => handleSelectCall(call)}
                className={`p-3.5 rounded-lg border cursor-pointer transition flex justify-between items-center ${
                  selectedCall?.id === call.id
                    ? "bg-indigo-600/15 border-indigo-500/40"
                    : "bg-slate-950/60 border-slate-850 hover:bg-slate-900/40"
                }`}
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex justify-between items-center pr-2">
                    <span className="font-semibold text-white text-xs block truncate">{call.customerName}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{call.duration} mins</span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono">{call.phoneNumber}</p>
                  
                  <div className="flex gap-2 items-center pt-1">
                    <span className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded ${getStatusBadge(call.status)}`}>
                      {call.status}
                    </span>
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${getSentimentBadge(call.sentiment)}`}>
                      Sentiment: {call.sentiment}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600 shrink-0 ml-2" />
              </div>
            ))
          )}
        </div>
      </div>

      {/* RIGHT PREVIEW: DETAILED TRANSCRIPT & AI RECORDING DETAILS */}
      <div className="lg:col-span-7 glass rounded-2xl p-5 h-[600px] flex flex-col justify-between">
        {selectedCall ? (
          <>
            <div className="space-y-4 overflow-y-auto scrollbar pr-1 flex-1">
              
              {/* Header Details */}
              <div className="flex justify-between items-start pb-4 border-b border-slate-800/80">
                <div>
                  <h4 className="font-display font-bold text-white text-base">{selectedCall.customerName}</h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{selectedCall.phoneNumber} • {new Date(selectedCall.timestamp).toLocaleTimeString()}</p>
                </div>
                <button
                  onClick={() => simulateDownload(`${selectedCall.customerName.replace(/\s+/g, '_')}_call_${selectedCall.id}`)}
                  className="bg-slate-950 hover:bg-slate-800 text-indigo-400 border border-slate-800 p-2 rounded-lg text-xs transition flex items-center gap-1.5"
                  title="Download Recording & Verbatim Transcript"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export Package</span>
                </button>
              </div>

              {/* HD AUDIO RECORDING VISUALIZER SIMULATOR */}
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-850 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[10px] text-slate-400 font-mono">HD voice recording file</span>
                  <span className="text-[10px] text-indigo-400 font-mono tracking-widest">SAMPLING RATE: 24KHZ</span>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      setIsPlayingRecording(!isPlayingRecording);
                      if (!isPlayingRecording) {
                        // simulate progress increment
                        const interval = setInterval(() => {
                          setAudioProgress(prev => {
                            if (prev >= 100) {
                              clearInterval(interval);
                              setIsPlayingRecording(false);
                              return 100;
                            }
                            return prev + 5;
                          });
                        }, 800);
                      }
                    }}
                    className="w-10 h-10 bg-indigo-600 hover:bg-indigo-500 rounded-full flex items-center justify-center text-white shrink-0 active:scale-95 transition"
                  >
                    {isPlayingRecording ? <span className="text-xs font-mono font-bold">||</span> : <Play className="w-4 h-4 fill-white ml-0.5" />}
                  </button>

                  <div className="flex-1 space-y-1.5">
                    {/* Fake wave diagram lines */}
                    <div className="flex gap-0.5 items-end h-6">
                      {Array.from({ length: 40 }).map((_, idx) => {
                        const randomHeight = isPlayingRecording ? Math.floor(Math.random() * 20) + 4 : (idx % 3 === 0 ? 12 : 5);
                        const isPlayed = idx < (audioProgress / 100) * 40;
                        return (
                          <span
                            key={idx}
                            className={`flex-1 rounded-full ${isPlayed ? "bg-indigo-500" : "bg-slate-800"}`}
                            style={{ height: `${randomHeight}px` }}
                          />
                        );
                      })}
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-500 font-mono font-semibold">
                      <span>0:00</span>
                      <span>Total Duration: {selectedCall.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI GENERATED SUMMARY CARD */}
              <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-indigo-400">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  <span className="text-xs font-bold font-display uppercase tracking-wider">AI Automated Summary & Notes</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{selectedCall.summary}</p>
                <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-900 flex justify-between font-mono">
                  <span>Sentiment Score: {selectedCall.sentiment === "Positive" ? "92% (Excellent)" : "45% (Irritated)"}</span>
                  <span>CRM Status: Auto-Updated</span>
                </div>
              </div>

              {/* VERBATIM TRANSCRIPT SECTION */}
              <div className="space-y-3 pb-3">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-display">Verbatim Conversation Transcript</h5>
                
                <div className="space-y-3 pl-1 border-l-2 border-indigo-500/20">
                  {selectedCall.transcript.length === 0 ? (
                    <p className="text-xs text-slate-500 italic pl-2">No transcript recorded for this call. Call had no answers.</p>
                  ) : (
                    selectedCall.transcript.map((item, idx) => {
                      const isAgent = item.speaker === "agent";
                      return (
                        <div key={idx} className="space-y-1 pl-3 relative">
                          <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-slate-900 border-2 border-indigo-500" />
                          <div className="flex justify-between items-center text-[10px]">
                            <span className={`font-mono uppercase font-bold tracking-wider ${isAgent ? "text-indigo-400" : "text-amber-400"}`}>
                              {isAgent ? " Елена (Voice Agent)" : `👤 Customer (${selectedCall.customerName})`}
                            </span>
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-2 rounded border border-slate-900">{item.text}</p>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

            </div>
            
            {/* Informative advice */}
            <div className="pt-3 border-t border-slate-800/80 text-[10px] text-slate-500 flex justify-between">
              <span>GDPR compliant recording network</span>
              <span>Looup ID: {selectedCall.id}</span>
            </div>
          </>
        ) : (
          <div className="m-auto text-center p-8 space-y-2">
            <MessageSquare className="w-10 h-10 text-slate-700 mx-auto" />
            <p className="text-sm font-semibold text-slate-400">No Call Selected</p>
            <p className="text-xs text-slate-600">Choose a completed conversation from the left log to review verbatim transcripts.</p>
          </div>
        )}
      </div>

    </div>
  );
}
