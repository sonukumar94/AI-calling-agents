import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { IndustryType, UserRole } from "../types";
import { Phone, Mail, Lock, Building, Layers, Eye, EyeOff, Sparkles, LogIn, ArrowRight } from "lucide-react";

export default function LoginSignup() {
  const { setUser, setIsDarkMode } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  
  // Auth Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otpLogin, setOtpLogin] = useState(false);
  const [phone, setPhone] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  // Signup State
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryType>("Loan Provider");
  const [selectedRole, setSelectedRole] = useState<UserRole>("Vendor Admin");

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

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpLogin && !otpSent) {
      setOtpSent(true);
      return;
    }

    // Connect user
    setUser({
      id: "usr-" + Math.floor(Math.random() * 10000),
      name: otpLogin ? "Phone User" : email.split("@")[0] || "Administrator",
      email: email || "admin@vocalis-saas.com",
      phone: phone || "+91 99999 88888",
      companyName: "Enterprise Corp",
      industry: "Customer Support",
      role: "Vendor Admin",
      isLoggedIn: true
    });
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      id: "usr-" + Math.floor(Math.random() * 10000),
      name: fullName || "Guest Partner",
      email: email || "partner@company.com",
      phone: phone || "+91 99999 77777",
      companyName: companyName || "SaaS Ventures",
      industry: selectedIndustry,
      role: selectedRole,
      isLoggedIn: true
    });
  };

  return (
    <div id="login-signup-viewport" className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 md:p-8 relative overflow-hidden">
      {/* Absolute Decorative Background Elements */}
      <div className="absolute top-1/4 -left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl" />

      {/* Header Panel */}
      <div className="mb-6 text-center z-10 flex flex-col items-center">
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-3 backdrop-blur-md">
          <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
          <span className="font-display font-medium text-sm tracking-widest text-indigo-300 uppercase">VOCALIS AI PLATFORM</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white mb-2">
          Enterprise Voice Automation
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-md">
          Deploy and scale human-like calling agents in sub-100ms. Integrated with enterprise CRMs and telephony pipelines.
        </p>
      </div>

      {/* Main glass box form container */}
      <div className="w-full max-w-xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl rounded-2xl shadow-2xl p-6 md:p-8 z-10">
        
        {/* Toggle tabs for Login / Signup */}
        <div className="flex border-b border-slate-800 mb-6 pb-2">
          <button
            id="login-tab-btn"
            onClick={() => { setIsLogin(true); setOtpSent(false); }}
            className={`flex-1 text-center py-2 font-display font-medium transition-all ${
              isLogin ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Access Dashboard
          </button>
          <button
            id="signup-tab-btn"
            onClick={() => { setIsLogin(false); }}
            className={`flex-1 text-center py-2 font-display font-medium transition-all ${
              !isLogin ? "text-indigo-400 border-b-2 border-indigo-500" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Deploy New Instance
          </button>
        </div>

        {isLogin ? (
          /* LOGIN COMPONENT */
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <h3 className="text-xl font-display font-semibold text-white mb-2">Welcome Back</h3>
            <p className="text-xs text-slate-400">Select your preferred authentication layer to load your active voice agents dashboard.</p>

            {/* OTP Toggle Option */}
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs mb-4">
              <button
                type="button"
                onClick={() => setOtpLogin(false)}
                className={`flex-1 text-center py-1.5 rounded transition ${!otpLogin ? "bg-slate-800 text-white font-medium" : "text-slate-400"}`}
              >
                Password Access
              </button>
              <button
                type="button"
                onClick={() => setOtpLogin(true)}
                className={`flex-1 text-center py-1.5 rounded transition ${otpLogin ? "bg-slate-800 text-white font-medium" : "text-slate-400"}`}
              >
                Mobile OTP Core
              </button>
            </div>

            {!otpLogin ? (
              <>
                {/* Email Login inputs */}
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Corporate Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-semibold text-slate-400 block">Password</label>
                    <a href="#forgot" className="text-xs text-indigo-400 hover:underline">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-10 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* OTP Login fields */}
                <div>
                  <label className="text-xs font-semibold text-slate-400 block mb-1">Mobile Contact Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                </div>

                {otpSent && (
                  <div>
                    <label className="text-xs font-semibold text-slate-400 block mb-1">6-Digit Verification Code</label>
                    <input
                      type="text"
                      maxLength={6}
                      required
                      placeholder="123456"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-4 text-center text-lg tracking-widest font-mono text-white focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                    <span className="text-xs text-emerald-400 block mt-1.5">✓ Simulated OTP code sent successfully to {phone}</span>
                  </div>
                )}
              </>
            )}

            <button
              type="submit"
              id="login-submit-btn"
              className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium py-3 rounded-lg hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-600/20 active:translate-y-[1px] transition-all flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{otpLogin && !otpSent ? "Generate OTP Code" : "Initialise Application Console"}</span>
            </button>

            {/* Social Logins */}
            <div className="relative my-6 text-center">
              <span className="bg-slate-900 px-3 text-xs text-slate-500 relative z-10 font-mono">OR LOG WITH INTEGRATIONS</span>
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-800"></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setUser({
                    id: "usr-g",
                    name: "Google Workspace Hub",
                    email: "workspace@google.vocalis.corp",
                    phone: "+1 555-google",
                    companyName: "Google Workspace LLC",
                    industry: "Customer Support",
                    role: "Super Admin",
                    isLoggedIn: true
                  });
                }}
                className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-lg p-2.5 flex items-center justify-center gap-2 text-xs transition"
              >
                <img src="https://www.google.com/favicon.ico" className="w-3.5 h-3.5" alt="Google" />
                <span>Google OAuth</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setUser({
                    id: "usr-ms",
                    name: "Microsoft Tenant User",
                    email: "tenant@outlook.vocalis.corp",
                    phone: "+1 555-msft",
                    companyName: "Microsoft Tenant Corp",
                    industry: "Banking",
                    role: "Super Admin",
                    isLoggedIn: true
                  });
                }}
                className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-lg p-2.5 flex items-center justify-center gap-2 text-xs transition"
              >
                <img src="https://microsoft.com/favicon.ico" className="w-3.5 h-3.5" alt="Microsoft" />
                <span>Azure Entra ID</span>
              </button>
            </div>
          </form>
        ) : (
          /* SIGNUP COMPONENT WITH INDUSTRY DROP DOWN */
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <h3 className="text-xl font-display font-semibold text-white mb-1">Create Vendor Organization</h3>
            <p className="text-xs text-slate-400 mb-2">Deploy your dedicated node of the autonomous AI Voice engine. This initializes templates matching your business industry.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Your Full Name</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder="Arjun Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Company / Organization</label>
                <div className="relative">
                  <Building className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder="Refinance Corp Ltd"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Industry Customization (Critical)</label>
                <div className="relative">
                  <Layers className="absolute left-3 top-3 w-4 h-4 text-indigo-400" />
                  <select
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value as IndustryType)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none cursor-pointer"
                  >
                    {industries.map((ind) => (
                      <option key={ind} value={ind} className="bg-slate-950 text-slate-100">{ind}</option>
                    ))}
                  </select>
                </div>
                <span className="text-[10px] text-slate-500 block mt-1">Changes interface presets and LLM scripts automatically.</span>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Role Architecture</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="Super Admin">Super Admin (Multi-vendor controller)</option>
                  <option value="Vendor Admin">Vendor Admin (Full organization dashboard)</option>
                  <option value="Team Member">Team Member (Assigned leads lookup)</option>
                </select>
                <span className="text-[10px] text-slate-500 block mt-1">SaaS Access Tier selection. See system permissions.</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 91234 56789"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              id="signup-submit-btn"
              className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-medium py-3 rounded-lg hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-600/20 active:translate-y-[1px] transition-all flex items-center justify-center gap-2 mt-4"
            >
              <span>Bootstrap and Deploy Pipeline</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Informative Footer */}
        <div className="mt-6 text-center text-xs text-slate-600 border-t border-slate-800/80 pt-4 flex justify-between">
          <span>Region: ap-south-1 (Mumbai)</span>
          <span>System Version 2.4.0 (Express/ESM)</span>
        </div>
      </div>
    </div>
  );
}
