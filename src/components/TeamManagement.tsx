import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { TeamMember, UserRole } from "../types";
import { Plus, Users, Mail, Settings, ShieldAlert, Trash2 } from "lucide-react";

export default function TeamManagement() {
  const { team, setTeam, currentRole } = useApp();
  const [showAddMember, setShowAddMember] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<UserRole>("Team Member");

  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const newlyTeammate: TeamMember = {
      id: "team-" + Date.now(),
      name,
      email,
      phone: phone || "+91 XXXXX XXXXX",
      role,
      assignedCampaigns: ["camp-1"],
      status: "Active"
    };

    setTeam(prev => [...prev, newlyTeammate]);
    setShowAddMember(false);
    
    // reset form
    setName("");
    setEmail("");
    setPhone("");
    setRole("Team Member");
  };

  const handleDeleteMember = (id: string) => {
    setTeam(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div id="team-management-tab" className="space-y-6">
      
      {/* Top command buttons */}
      <div className="flex justify-between items-center glass p-4 rounded-2xl">
        <div>
          <h3 className="text-sm font-semibold text-white">Team Management Roster</h3>
          <p className="text-xs text-slate-500 font-mono">Invite, configure settings, and allocate campaigns to support practitioners</p>
        </div>
        <button
          onClick={() => setShowAddMember(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 rounded-lg text-xs transition flex items-center gap-2 shadow shadow-indigo-600/10"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Invite Team Member</span>
        </button>
      </div>

      {/* Team list table */}
      <div className="glass rounded-2xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950/40 text-slate-400 text-[11px] font-mono uppercase tracking-wider">
              <th className="py-4 px-5">Teammate Profile</th>
              <th className="py-4 px-4">Role / Access Level</th>
              <th className="py-4 px-4">Contact Detail</th>
              <th className="py-4 px-4">Active Status</th>
              <th className="py-4 px-4 text-center">Delete</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900 text-xs">
            {team.map((member) => (
              <tr key={member.id} className="hover:bg-slate-900/10 transition">
                <td className="py-3.5 px-5">
                  <span className="font-semibold text-white block">{member.name}</span>
                  <span className="text-[10px] text-slate-500 block">{member.assignedCampaigns.length} campaigns assigned</span>
                </td>
                <td className="py-3.5 px-4 font-mono text-[11px] text-indigo-400">
                  {member.role}
                </td>
                <td className="py-3.5 px-4">
                  <span className="text-slate-300 block">{member.email}</span>
                  <span className="text-[10px] text-slate-500 block">{member.phone}</span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono px-2 py-0.5 rounded">
                    {member.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-center">
                  <button
                    onClick={() => handleDeleteMember(member.id)}
                    className="p-1 text-slate-600 hover:text-rose-400 rounded transition"
                    title="Remove member roster"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADD MEMBER MODAL */}
      {showAddMember && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-sm w-full p-6 text-slate-100 placeholder-slate-550 text-xs">
            <h3 className="font-display font-semibold text-white text-base mb-3">Invite Team Practitioner</h3>
            
            <form onSubmit={handleCreateMember} className="space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">Full Practitioner Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Roshni Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">Corporate Email</label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 99999 XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-3 text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-400 block mb-1">Permission Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full bg-slate-950 border border-slate-800 rounded py-2 px-2 text-slate-200 focus:outline-none"
                  >
                    <option value="Vendor Admin">Vendor Admin</option>
                    <option value="Team Member">Team Member</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-3 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setShowAddMember(false)}
                  className="bg-slate-950 text-slate-400 hover:text-slate-200 px-4 py-2 rounded transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded transition shadow shadow-indigo-600/10"
                >
                  Invite Practitioner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
