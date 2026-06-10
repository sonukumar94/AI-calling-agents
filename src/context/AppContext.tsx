import React, { createContext, useContext, useState, useEffect } from "react";
import { User, Lead, AIAgent, Campaign, CallRecord, TeamMember, Integration, UserRole, IndustryType, Plan } from "../types";
import { MOCK_LEADS, DEFAULT_AGENTS, MOCK_CALLS, INITIAL_CAMPAIGNS, INITIAL_TEAM, INTEGRATIONS_LIST, getIndustryDetails } from "../data";

interface AppContextType {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  agents: AIAgent[];
  setAgents: React.Dispatch<React.SetStateAction<AIAgent[]>>;
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  calls: CallRecord[];
  setCalls: React.Dispatch<React.SetStateAction<CallRecord[]>>;
  team: TeamMember[];
  setTeam: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  integrations: Integration[];
  setIntegrations: React.Dispatch<React.SetStateAction<Integration[]>>;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  industryDetails: any;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentIndustry: IndustryType;
  setCurrentIndustry: (ind: IndustryType) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Try loading initial states from localStorage, falling back to defaults
  const [user, setUser] = useState<User>(() => {
    const saved = localStorage.getItem("vocalis_user");
    return saved
      ? JSON.parse(saved)
      : {
          id: "u-1",
          name: "Arjun Sharma",
          email: "arjun@vocalis-demo.com",
          phone: "+91 98765 00123",
          companyName: "Vocalis India Core",
          industry: "Loan Provider" as IndustryType,
          role: "Vendor Admin" as UserRole,
          isLoggedIn: true
        };
  });

  const [currentIndustry, setCurrentIndustry] = useState<IndustryType>(() => user.industry);
  const [currentRole, setCurrentRole] = useState<UserRole>(() => user.role);

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem("vocalis_leads");
    return saved ? JSON.parse(saved) : MOCK_LEADS(currentIndustry);
  });

  const [agents, setAgents] = useState<AIAgent[]>(() => {
    const saved = localStorage.getItem("vocalis_agents");
    return saved ? JSON.parse(saved) : DEFAULT_AGENTS(currentIndustry);
  });

  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    const saved = localStorage.getItem("vocalis_campaigns");
    return saved ? JSON.parse(saved) : INITIAL_CAMPAIGNS(currentIndustry);
  });

  const [calls, setCalls] = useState<CallRecord[]>(() => {
    const saved = localStorage.getItem("vocalis_calls");
    return saved ? JSON.parse(saved) : MOCK_CALLS(currentIndustry);
  });

  const [team, setTeam] = useState<TeamMember[]>(() => {
    const saved = localStorage.getItem("vocalis_team");
    return saved ? JSON.parse(saved) : INITIAL_TEAM;
  });

  const [integrations, setIntegrations] = useState<Integration[]>(() => {
    const saved = localStorage.getItem("vocalis_integrations");
    return saved ? JSON.parse(saved) : INTEGRATIONS_LIST;
  });

  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Default to premium dark mode as requested

  // Get active industry branding details
  const [industryDetails, setIndustryDetails] = useState(() => getIndustryDetails(currentIndustry));

  // Sync user changes to current state shortcuts
  useEffect(() => {
    setCurrentIndustry(user.industry);
    setCurrentRole(user.role);
    localStorage.setItem("vocalis_user", JSON.stringify(user));
  }, [user]);

  // Handle automatic updates when the industry changes
  useEffect(() => {
    setIndustryDetails(getIndustryDetails(currentIndustry));
    // Optionally update leads/agents to match the current selected industry for deep demonstration
    const industryLeads = MOCK_LEADS(currentIndustry);
    const industryAgents = DEFAULT_AGENTS(currentIndustry);
    setLeads(industryLeads);
    setAgents(industryAgents);
    
    // update user state
    setUser(prev => ({ ...prev, industry: currentIndustry }));
  }, [currentIndustry]);

  // Sync state stores to localStorage
  useEffect(() => {
    localStorage.setItem("vocalis_leads", JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem("vocalis_agents", JSON.stringify(agents));
  }, [agents]);

  useEffect(() => {
    localStorage.setItem("vocalis_campaigns", JSON.stringify(campaigns));
  }, [campaigns]);

  useEffect(() => {
    localStorage.setItem("vocalis_calls", JSON.stringify(calls));
  }, [calls]);

  useEffect(() => {
    localStorage.setItem("vocalis_team", JSON.stringify(team));
  }, [team]);

  useEffect(() => {
    localStorage.setItem("vocalis_integrations", JSON.stringify(integrations));
  }, [integrations]);

  const resetAllData = () => {
    const ind = "Loan Provider" as IndustryType;
    const defaultUser: User = {
      id: "u-1",
      name: "Arjun Sharma",
      email: "arjun@vocalis-demo.com",
      phone: "+91 98765 00123",
      companyName: "Vocalis India Core",
      industry: ind,
      role: "Vendor Admin" as UserRole,
      isLoggedIn: true
    };
    setUser(defaultUser);
    setCurrentIndustry(ind);
    setCurrentRole("Vendor Admin");
    setLeads(MOCK_LEADS(ind));
    setAgents(DEFAULT_AGENTS(ind));
    setCampaigns(INITIAL_CAMPAIGNS(ind));
    setCalls(MOCK_CALLS(ind));
    setTeam(INITIAL_TEAM);
    setIntegrations(INTEGRATIONS_LIST);
    setActiveTab("dashboard");
    setIsDarkMode(true);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        leads,
        setLeads,
        agents,
        setAgents,
        campaigns,
        setCampaigns,
        calls,
        setCalls,
        team,
        setTeam,
        integrations,
        setIntegrations,
        activeTab,
        setActiveTab,
        isDarkMode,
        setIsDarkMode,
        industryDetails,
        currentRole,
        setCurrentRole: (role: UserRole) => {
          setCurrentRole(role);
          setUser(prev => ({ ...prev, role }));
        },
        currentIndustry,
        setCurrentIndustry,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
