import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Lead, LeadStatus, IndustryType } from "../types";
import { Search, Plus, Upload, Filter, Trash2, CheckCircle2, RefreshCw, AlertCircle, Sparkles, Sliders } from "lucide-react";

export default function CustomerLeadManagement() {
  const { leads, setLeads, currentIndustry, agents } = useApp();
  
  // Handlers for lists
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Manual Lead Form State
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newSource, setNewSource] = useState("Direct Enquire Web");
  const [newStatus, setNewStatus] = useState<LeadStatus>("New Lead");
  const [newNotes, setNewNotes] = useState("");
  const [assignedAgentId, setAssignedAgentId] = useState("");

  // CSV Drag and drop file simulator state
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [uploadedHeaders, setUploadedHeaders] = useState<string[]>([]);
  const [isProcessingCsv, setIsProcessingCsv] = useState(false);

  const statuses: LeadStatus[] = [
    "New Lead",
    "Interested",
    "Follow Up",
    "Callback Requested",
    "Qualified",
    "Appointment Booked",
    "Converted",
    "Not Interested",
    "DND",
    "Closed"
  ];

  // Helper for color coding status
  const getStatusColor = (status: LeadStatus) => {
    switch (status) {
      case "New Lead":
        return "bg-blue-500/10 text-blue-400 border border-blue-500/20";
      case "Interested":
        return "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20";
      case "Follow Up":
        return "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20";
      case "Callback Requested":
        return "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20";
      case "Qualified":
        return "bg-orange-500/10 text-orange-400 border border-orange-500/20";
      case "Appointment Booked":
        return "bg-teal-500/10 text-teal-400 border border-teal-500/20";
      case "Converted":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "Closed":
        return "bg-slate-500/10 text-slate-400 border border-slate-500/20";
      case "DND":
      case "Not Interested":
        return "bg-rose-500/10 text-rose-400 border border-rose-500/20";
      default:
        return "bg-slate-700 text-slate-300";
    }
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPhone) return;

    const opAgent = agents.find(a => a.id === assignedAgentId) || agents[0];

    const newlyCreated: Lead = {
      id: "lead-" + Date.now(),
      name: newName,
      phone: newPhone,
      email: newEmail || "not-supplied@company.com",
      address: newAddress || "Online Prospect",
      leadSource: newSource,
      industry: currentIndustry,
      assignedAgentId: opAgent?.id || "agent-1",
      assignedAgentName: opAgent?.name.split(" ")[0] || "Elena",
      status: newStatus,
      notes: newNotes || "Prospect added via manual console entry pipeline",
      createdAt: new Date().toISOString()
    };

    setLeads(prev => [newlyCreated, ...prev]);
    setShowAddModal(false);
    
    // Reset Form
    setNewName("");
    setNewPhone("");
    setNewEmail("");
    setNewAddress("");
    setNewSource("Direct Enquire Web");
    setNewStatus("New Lead");
    setNewNotes("");
  };

  // CSV Simulator action
  const triggerDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const triggerDragLeave = () => {
    setIsDragging(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      simulateCsvProcess(file.name);
    }
  };

  const simulateCsvProcess = (fileName: string) => {
    setUploadedFileName(fileName);
    setUploadedHeaders(["fullname", "contact_number", "email", "address", "lead_source"]);
    setIsProcessingCsv(true);

    setTimeout(() => {
      // Create some beautiful mock CSV entries
      const mockCsvEntries: Lead[] = [
        {
          id: "csv-1-" + Date.now(),
          name: "Rohan Kulkarni",
          phone: "+91 91112 22333",
          email: "rohan.k@outbound.net",
          address: "Pune, MH, India",
          leadSource: "CSV Bulk Batch",
          industry: currentIndustry,
          assignedAgentId: "agent-1",
          assignedAgentName: "Elena",
          status: "New Lead",
          notes: "Imported via CSV file " + fileName,
          createdAt: new Date().toISOString()
        },
        {
          id: "csv-2-" + Date.now(),
          name: "Janice Smith",
          phone: "+1 415-300-3322",
          email: "janice.s@enterprise.com",
          address: "San Jose, CA",
          leadSource: "CSV Bulk Batch",
          industry: currentIndustry,
          assignedAgentId: "agent-1",
          assignedAgentName: "Elena",
          status: "New Lead",
          notes: "Imported via CSV file " + fileName,
          createdAt: new Date().toISOString()
        }
      ];

      setLeads(prev => [...mockCsvEntries, ...prev]);
      setIsProcessingCsv(false);
      setShowUploadModal(false);
    }, 1500);
  };

  const handleDeleteLead = (id: string) => {
    setLeads(prev => prev.filter(l => l.id !== id));
  };

  const handleUpdateStatusAndAgent = (id: string, status: LeadStatus, agentId: string) => {
    const freshAgent = agents.find(a => a.id === agentId);
    setLeads(prev => prev.map(l => {
      if (l.id === id) {
        return {
          ...l,
          status,
          assignedAgentId: agentId,
          assignedAgentName: freshAgent ? freshAgent.name.split(" ")[0] : l.assignedAgentName
        };
      }
      return l;
    }));
  };

  // Filter list
  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.phone.includes(searchTerm) || 
                          l.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div id="customer-leads-tab" className="space-y-6">
      
      {/* Top command buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 glass p-4 rounded-2xl">
        <div className="flex flex-1 items-center gap-3 w-full">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search leads by name, email, contact..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-300 appearance-none pr-8 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <Filter className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            id="open-upload-btn"
            onClick={() => setShowUploadModal(true)}
            className="bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 font-medium px-3.5 py-2 rounded-lg text-xs transition flex items-center gap-2"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>CSV Bulk Upload</span>
          </button>
          <button
            id="open-manual-lead-btn"
            onClick={() => setShowAddModal(true)}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 rounded-lg text-xs transition flex items-center gap-2 shadow shadow-indigo-600/10"
          >
            <Plus className="w-3.5 h-3.5 animate-pulse" />
            <span>Add Single Lead</span>
          </button>
        </div>
      </div>

      {/* Leads List Layout */}
      <div className="glass rounded-2xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/40 text-slate-400 text-[11px] font-mono uppercase tracking-wider">
              <th className="py-4 px-5">Lead Profile</th>
              <th className="py-4 px-4">Contact Detail</th>
              <th className="py-4 px-4">Campaign Agent</th>
              <th className="py-4 px-4">Pipeline Status</th>
              <th className="py-4 px-4">Notes Overview</th>
              <th className="py-4 px-4 text-center">Delete</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900">
            {filteredLeads.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-10 text-slate-500 text-xs">
                  No active qualified leads matching filters. Click "Add Single Lead" to get started!
                </td>
              </tr>
            ) : (
              filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-900/10 transition group">
                  <td className="py-3 px-5">
                    <span className="font-semibold text-white block text-xs">{lead.name}</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">{lead.leadSource} • {lead.address}</span>
                  </td>
                  <td className="py-3 px-4 font-mono text-[11px]">
                    <span className="text-slate-300 block">{lead.phone}</span>
                    <span className="text-slate-500 block text-[10px]">{lead.email}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <select
                        value={lead.assignedAgentId}
                        onChange={(e) => handleUpdateStatusAndAgent(lead.id, lead.status, e.target.value)}
                        className="bg-slate-950 border border-slate-850 py-1 px-1.5 rounded text-[11px] text-slate-300 focus:outline-none"
                      >
                        {agents.map(a => <option key={a.id} value={a.id}>{a.name.split(" ")[0]}</option>)}
                      </select>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={lead.status}
                      onChange={(e) => handleUpdateStatusAndAgent(lead.id, e.target.value as LeadStatus, lead.assignedAgentId)}
                      className={`text-[11px] font-semibold py-1 px-2 rounded-full cursor-pointer focus:outline-none ${getStatusColor(lead.status)}`}
                    >
                      {statuses.map(s => <option key={s} value={s} className="bg-slate-950 text-slate-200">{s}</option>)}
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <p className="text-[11px] text-slate-400 max-w-xs truncate" title={lead.notes}>
                      {lead.notes}
                    </p>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => handleDeleteLead(lead.id)}
                      className="p-1 text-slate-600 hover:text-rose-400 rounded transition duration-150"
                      title="Delete profile"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MANUAL SINGLE ADD LEAD MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-md w-full p-6 text-slate-100">
            <h3 className="font-display font-semibold text-white text-base mb-4">Add Single Client Profile</h3>
            
            <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">Full Client Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priyank Sen"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Contact Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 99999 XXXXX"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="email@domain.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">Geographic Address</label>
                <input
                  type="text"
                  placeholder="e.g. Koramangala, Bengaluru"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Assign Agent</label>
                  <select
                    value={assignedAgentId}
                    onChange={(e) => setAssignedAgentId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-2 text-slate-200 focus:outline-none"
                  >
                    {agents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Initial Status</label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as LeadStatus)}
                    className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-2 text-slate-200 focus:outline-none"
                  >
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">Initial Prospect Notes</label>
                <textarea
                  rows={2}
                  placeholder="Additional context on active interest / debts / treatment plans..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-slate-950 text-slate-400 hover:text-slate-200 px-4 py-2 rounded text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded text-xs transition shadow shadow-indigo-600/10"
                >
                  Save Prospect
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CSV UPLOAD SIMULATION MODAL */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-md w-full p-6 text-slate-100 text-xs">
            <h3 className="font-display font-semibold text-white text-base mb-2">Bulk CSV Lead Importer</h3>
            <p className="text-slate-400 text-[11px] mb-4">Upload CSV with standard headers (fullname, contact_number, email). Instantly triggers voice campaigns schedule.</p>

            {/* Drag drop zone */}
            <div
              onDragOver={triggerDragOver}
              onDragLeave={triggerDragLeave}
              onDrop={handleDrop}
              onClick={() => simulateCsvProcess("outbound_leads_june_2026.csv")}
              className={`border-2 border-dashed rounded-xl p-8 text-center flex flex-col items-center justify-center cursor-pointer transition ${
                isDragging ? "border-indigo-400 bg-indigo-500/5" : "border-slate-800 hover:border-slate-705 text-slate-500"
              }`}
            >
              <Upload className="w-10 h-10 text-indigo-400 mb-3 animate-bounce" />
              <p className="text-slate-300 font-medium">Drag & Drop CSV / Excel sheet here</p>
              <p className="text-[10px] text-slate-500 mt-1">or click anywhere to simulate immediate uploading</p>
            </div>

            {isProcessingCsv ? (
              <div className="mt-4 p-3 bg-indigo-500/5 rounded border border-indigo-500/10 flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-indigo-400 animate-spin" />
                <span className="text-slate-300 text-[11px]">Processing {uploadedFileName}... Initializing sub-latency nodes ...</span>
              </div>
            ) : (
              <div className="mt-4 p-3 bg-indigo-500/5 border border-indigo-500/10 text-indigo-300 rounded flex gap-2.5">
                <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5" />
                <span>Simulated upload automatically appends custom lead entries matching your selected industry template. Easy and robust!</span>
              </div>
            )}

            <div className="flex justify-end pt-3 mt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => { setShowUploadModal(false); setUploadedFileName(""); }}
                className="bg-slate-950 text-slate-400 hover:text-slate-200 px-4 py-2 rounded transition"
              >
                Close Importer
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
