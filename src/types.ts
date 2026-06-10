export type UserRole = "Super Admin" | "Vendor Admin" | "Team Member";

export type IndustryType =
  | "Loan Provider"
  | "Banking"
  | "Insurance"
  | "Real Estate"
  | "Healthcare"
  | "Education"
  | "E-commerce"
  | "Travel"
  | "Recruitment"
  | "Customer Support"
  | "Custom Industry";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  industry: IndustryType;
  role: UserRole;
  isLoggedIn: boolean;
}

export type LeadStatus =
  | "New Lead"
  | "Interested"
  | "Follow Up"
  | "Callback Requested"
  | "Qualified"
  | "Appointment Booked"
  | "Converted"
  | "Not Interested"
  | "DND"
  | "Closed";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  leadSource: string;
  industry: IndustryType;
  assignedAgentId: string;
  assignedAgentName: string;
  status: LeadStatus;
  notes: string;
  createdAt: string;
}

export interface AIAgent {
  id: string;
  name: string;
  voice: string;
  language: string;
  purpose: string;
  systemPrompt: string;
  temperature: number;
  interruptHandling: boolean;
  sentimentAnalysis: boolean;
  greetingMessage: string;
  callsCount: number;
  status: "Active" | "Inactive" | "Training";
}

export interface Campaign {
  id: string;
  name: string;
  agentId: string;
  agentName: string;
  voice: string;
  status: "Active" | "Scheduled" | "Completed" | "Draft";
  scheduledTime: string;
  leadsUploaded: number;
  leadsProcessed: number;
  leadsConnected: number;
  leadsQualified: number;
  createdAt: string;
}

export interface CallRecord {
  id: string;
  customerName: string;
  phoneNumber: string;
  duration: string; // e.g. "02:14"
  status: "Connected" | "Missed" | "Busy" | "No Answer";
  sentiment: "Positive" | "Neutral" | "Negative";
  summary: string;
  transcript: { speaker: "agent" | "customer"; text: string }[];
  recordingUrl: string; // Mock or actual url
  timestamp: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  assignedCampaigns: string[];
  status: "Active" | "Pending" | "Inactive";
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  category: "Telephony" | "AI" | "Messaging" | "Calendar" | "Payment";
  connected: boolean;
  icon: string;
  apiKeyName?: string;
  apiKeyValue?: string;
}

export interface Plan {
  id: string;
  name: "Starter" | "Professional" | "Enterprise";
  price: string;
  features: string[];
  agentsLimit: string;
  callsLimit: string;
}
