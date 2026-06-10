import { AIAgent, Campaign, Lead, CallRecord, TeamMember, Integration, Plan, IndustryType } from "./types";

export const SUB_PLANS: Plan[] = [
  {
    id: "plan-1",
    name: "Starter",
    price: "$99/mo",
    features: [
      "1 AI Calling Agent",
      "Up to 500 Calls/month",
      "Standard Voice Quality (English/Hindi)",
      "Basic Call Analytics",
      "CSV List Uploads",
      "Email Customer Support"
    ],
    agentsLimit: "1",
    callsLimit: "500"
  },
  {
    id: "plan-2",
    name: "Professional",
    price: "$399/mo",
    features: [
      "5 AI Calling Agents",
      "Up to 5,000 Calls/month",
      "Human-like High-Quality voice presets",
      "Real-time Call Interrupt handling",
      "Emotion & Sentiment Analysis backend",
      "WhatsApp & SMS Follow-Up integrations",
      "Priority 24/7 Support"
    ],
    agentsLimit: "5",
    callsLimit: "5,000"
  },
  {
    id: "plan-3",
    name: "Enterprise",
    price: "Custom Pricing",
    features: [
      "Unlimited AI Agents",
      "Unlimited Calling Actions",
      "Custom voice training & Voice cloning",
      "Deep CRM pipeline synchronization (HubSpot, Salesforce)",
      "Custom LLM fine-tuning options",
      "Dedicated account manager & SLA",
      "Multi-vendor administrative network"
    ],
    agentsLimit: "Unlimited",
    callsLimit: "Unlimited"
  }
];

export const INTEGRATIONS_LIST: Integration[] = [
  {
    id: "twilio",
    name: "Twilio Telephony",
    description: "Provide enterprise phone lines, SIP trunking, and native phone numbers for scalable AI calling.",
    category: "Telephony",
    connected: true,
    icon: "PhoneCall",
    apiKeyName: "Account SID"
  },
  {
    id: "openai",
    name: "OpenAI GPT-4",
    description: "Powers conversational understanding, interrupt detection, and semantic task scheduling.",
    category: "AI",
    connected: true,
    icon: "Cpu",
    apiKeyName: "API Secret Key"
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs Speech Synthesis",
    description: "Enables natural, expressive, low-latency voices with real-time emotion mapping.",
    category: "AI",
    connected: true,
    icon: "Volume2",
    apiKeyName: "ElevenLabs API Key"
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business API",
    description: "Auto-send confirmation texts, appointment sheets, and invoice reminders post-call.",
    category: "Messaging",
    connected: false,
    icon: "MessageSquare",
    apiKeyName: "WhatsApp Token ID"
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    description: "Enables AI agents to book, cancel, or reschedule customer appointments in real-time.",
    category: "Calendar",
    connected: true,
    icon: "Calendar",
    apiKeyName: "OAuth Client ID"
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Process real-time recurring client payments via digital IVR secure links generated dynamically.",
    category: "Payment",
    connected: false,
    icon: "CreditCard",
    apiKeyName: "Stripe Publishable Key"
  }
];

// Generates industry-specific content for the SaaS platform
export function getIndustryDetails(industry: IndustryType) {
  switch (industry) {
    case "Loan Provider":
      return {
        tagline: "Debt Recovery & Loan Qualification",
        primaryUse: "Qualify applicants and send automated soft-reminder payment notices.",
        metricLabel: "Active Loan Applications",
        metricVal: "1,248 Active",
        exampleAgentName: "Elena (Loan Specialist)",
        exampleScript: "Hello, this is Elena from Capital One. I see you recently enquired about a home refinance loan. I'd like to check a few criteria...",
        suggestedKpis: ["Interest Rate Match Score", "Repayment Reminders Sent", "DTI Cleared Rate"]
      };
    case "Banking":
      return {
        tagline: "Secured Credit Verification & Fraud Warnings",
        primaryUse: "Automate outbound compliance surveys and instant fraud check confirmations.",
        metricLabel: "Accounts Verified This Week",
        metricVal: "3,820 Verified",
        exampleAgentName: "Rajesh (Fraud Operations)",
        exampleScript: "Hello, this is Rajesh calling from security check. We detected an unusual $450 transaction in Dallas. Was this authorized by you?",
        suggestedKpis: ["Fraud Response Rate", "Verification Latency (ms)", "KYC Success Rate"]
      };
    case "Insurance":
      return {
        tagline: "Policy Renewals & Claim Adjuster Dispatch",
        primaryUse: "Help customers renew policies and schedule assessments for recent claims.",
        metricLabel: "Renewals Scheduled",
        metricVal: "492 Renewals",
        exampleAgentName: "Sanya (Policy Advisor)",
        exampleScript: "Hi! It's Sanya here from Star Alliance. Your auto policy is expiring in 12 days. We have a direct benefit update for renewals...",
        suggestedKpis: ["Retention Savings", "Claim Dispatch Speed", "Policy Opt-in Rate"]
      };
    case "Real Estate":
      return {
        tagline: "Lead Qualification & Property Tour Setups",
        primaryUse: "Auto-qualify MLS inquiries and book physical property tours instantly.",
        metricLabel: "Tours Booked via AI",
        metricVal: "340 Tours Done",
        exampleAgentName: "Michael (Villas & Estates)",
        exampleScript: "Hey! Michael here. I saw you requested details on the 4-bedroom property on Hillside Avenue. Are you looking to move in 30 days?",
        suggestedKpis: ["Tour Booking Rate", "Buyer Budget Qual Score", "Lead Reply Latency"]
      };
    case "Healthcare":
      return {
        tagline: "Patient Appointment Bookings & Intake Surveys",
        primaryUse: "Remind patients of upcoming checkups and record initial symptom surveys.",
        metricLabel: "Patients Scheduled",
        metricVal: "829 Booked",
        exampleAgentName: "Dr. Nisha (Intake Co-ordinator)",
        exampleScript: "Hello, this is Dr. Nisha from Apex Clinic. Following up on your specialist referral, let's schedule an appointment this Thursday...",
        suggestedKpis: ["No-Show Reduction %", "Symptom Log Accuracies", "Pre-admission Scores"]
      };
    case "Education":
      return {
        tagline: "Admissions Guidance & Seminar Follow-ups",
        primaryUse: "Qualify student applicants for professional certifications and online courses.",
        metricLabel: "Admissions Interviewed",
        metricVal: "620 Interviews",
        exampleAgentName: "Kabir (EdTech Coordinator)",
        exampleScript: "Hi, I'm Kabir from EduVerse. I saw you signed up for our Machine Learning certification webinar. Did you have any questions on fees?",
        suggestedKpis: ["Seminar Conversion %", "Tuition Qualify Rate", "Student Sat Score"]
      };
    case "E-commerce":
      return {
        tagline: "Cart Abandonment Recovery & VIP Promos",
        primaryUse: "Re-engage abandoned checkouts and offer tailored digital coupons via phone call.",
        metricLabel: "Recovered Cart Revenues",
        metricVal: "$24,500 Recovered",
        exampleAgentName: "Sophia (Shop Support)",
        exampleScript: "Hi there! This is Sophia from ModernThreads. I noticed your cart left behind some incredible shirts. Can I apply a 15% discount for you?",
        suggestedKpis: ["Cart Retrieval Rate", "Coupon Redeem %", "Purchase Lift Factor"]
      };
    case "Travel":
      return {
        tagline: "Booking Confirmations & Flight Flight Rescheduling",
        primaryUse: "Coordinate booking updates, concierge upsells, and emergency trip schedule fixes.",
        metricLabel: "Flights Scheduled",
        metricVal: "1,140 Trips Live",
        exampleAgentName: "Rohan (Travel Concierge)",
        exampleScript: "Hi, this is Rohan from JetStream. Your flight JS-201 to Singapore is slightly adjusted. I can move you to the morning premium seats free...",
        suggestedKpis: ["Concierge Reschedule %", "Upsell Revenue", "Passenger Satisfaction"]
      };
    case "Recruitment":
      return {
        tagline: "Candidate Phone Screening & Pre-Interview Queries",
        primaryUse: "Automate initial resume qualification and filter top-tier software engineers.",
        metricLabel: "Candidates Filtered",
        metricVal: "710 Screens Done",
        exampleAgentName: "Anjali (Recruiting Partner)",
        exampleScript: "Hello, this is Anjali. We reviewed your React Developer application. Fast question: are you comfortable with Node.js and AWS setups?",
        suggestedKpis: ["Filter Speed Ratio", "Reject Rate Accuracy", "Screen Completed %"]
      };
    case "Customer Support":
    default:
      return {
        tagline: "24/7 Ticketing Helpdesk & Level-1 Diagnostics",
        primaryUse: "Instantly resolve Level-1 questions and dispatch complex bugs to engineers.",
        metricLabel: "Active Tickets Resolved",
        metricVal: "9,280 Solved",
        exampleAgentName: "Jarvis (Support Core)",
        exampleScript: "Hello! Thank you for calling Tech Support. I am Jarvis, your digital assistant. Are you facing network failure or password issues?",
        suggestedKpis: ["First Call Resolution", "NPS / CSAT Rating", "Hold Time Kept to 0"]
      };
  }
}

// Generate premium mock leads database
export const MOCK_LEADS = (industry: IndustryType): Lead[] => [
  {
    id: "lead-1",
    name: "Arjun Mehta",
    phone: "+91 98765 43210",
    email: "arjun.mehta@example.com",
    address: "Bandra West, Mumbai, MH",
    leadSource: "Direct Web Request",
    industry: industry,
    assignedAgentId: "agent-1",
    assignedAgentName: "Elena",
    status: "Interested",
    notes: "Requires high-priority response. Wants to schedule a callback for a detailed overview tomorrow.",
    createdAt: "2026-06-08T10:30:00Z"
  },
  {
    id: "lead-2",
    name: "Sarah Jenkins",
    phone: "+1 (555) 019-2834",
    email: "sjenkins@example.com",
    address: "220 Pine St, San Francisco, CA",
    leadSource: "Facebook Ads Form",
    industry: industry,
    assignedAgentId: "agent-1",
    assignedAgentName: "Elena",
    status: "Appointment Booked",
    notes: "AI voice agent scheduled a product demo for Thursday at 3PM. Confirmation SMS triggered.",
    createdAt: "2026-06-09T14:24:00Z"
  },
  {
    id: "lead-3",
    name: "Vikram Malhotra",
    phone: "+91 99887 76655",
    email: "vmalhotra@corp.in",
    address: "DLF Phase 3, Gurgaon, HR",
    leadSource: "LinkedIn Lead Gen",
    industry: industry,
    assignedAgentId: "agent-1",
    assignedAgentName: "Elena",
    status: "Follow Up",
    notes: "Requested budget clarification on pricing tiers. Sent Starter breakdown.",
    createdAt: "2026-06-07T09:12:00Z"
  },
  {
    id: "lead-4",
    name: "John Carter",
    phone: "+1 (415) 309-8811",
    email: "jcarter@enterprise.com",
    address: "101 Market St, San Francisco, CA",
    leadSource: "API Integration Link",
    industry: industry,
    assignedAgentId: "agent-2",
    assignedAgentName: "Rajesh",
    status: "Converted",
    notes: "Successfully verified. Subscription setup completed. Customer highly impressed with sub-50ms synthesis latency.",
    createdAt: "2026-06-05T16:45:00Z"
  },
  {
    id: "lead-5",
    name: "Priyanka Sharma",
    phone: "+91 88776 65544",
    email: "priyanka.s@gmail.com",
    address: "Koramangala, Bengaluru, KA",
    leadSource: "Google Paid Search",
    industry: industry,
    assignedAgentId: "agent-2",
    assignedAgentName: "Rajesh",
    status: "Callback Requested",
    notes: "Voice agent hit interrupt handler. Lead asked to call back in 1 hour due to low network.",
    createdAt: "2026-06-10T07:15:00Z"
  },
  {
    id: "lead-6",
    name: "Emily Thompson",
    phone: "+44 20 7946 0958",
    email: "ethompson@cloud.net",
    address: "Kensington High St, London, UK",
    leadSource: "Referral Program",
    industry: industry,
    assignedAgentId: "agent-3",
    assignedAgentName: "Sanya",
    status: "Qualified",
    notes: "Lead score evaluated as 94/100 by sentiment module. Voice interaction was highly positive.",
    createdAt: "2026-06-09T11:40:00Z"
  },
  {
    id: "lead-7",
    name: "David Vance",
    phone: "+1 (212) 403-9122",
    email: "dvance@financials.com",
    address: "Wall St, New York, NY",
    leadSource: "Direct Sales Outbound",
    industry: industry,
    assignedAgentId: "agent-3",
    assignedAgentName: "Sanya",
    status: "New Lead",
    notes: "Scheduled in automated outbound dialer database. Launching cold qualifier agent Elena.",
    createdAt: "2026-06-10T08:00:00Z"
  },
  {
    id: "lead-8",
    name: "Rajiv Singhania",
    phone: "+91 91234 56789",
    email: "rajiv@singh-holdings.co",
    address: "Salt Lake, Kolkata, WB",
    leadSource: "Inbound Hotline",
    industry: industry,
    assignedAgentId: "agent-4",
    assignedAgentName: "Michael",
    status: "DND",
    notes: "Lead explicitly requested not calling again. Opt-out database flag raised.",
    createdAt: "2026-06-06T12:00:00Z"
  }
];

// Default AI Voice Agents
export const DEFAULT_AGENTS = (industry: IndustryType): AIAgent[] => [
  {
    id: "agent-1",
    name: "Elena (Inbound/Outbound)",
    voice: "English Voice Core (Female - USA)",
    language: "English (US)",
    purpose: "Interactive Lead Qualification & Support",
    systemPrompt: `You are Elena, a premium, low-latency AI Sales Advisor for our ${industry} services. You have a professional, empathetic, and engaging tone. Avoid sounding robotic, pause briefly between ideas, and handle interruptions by saying "Ah, sorry about that, please go on!" before replying. Your goal is to qualify the customer's interest level, answer objections, and schedule follow-ups on Google Calendar.`,
    temperature: 0.6,
    interruptHandling: true,
    sentimentAnalysis: true,
    greetingMessage: "Hi, I'm Elena, calling on behalf of our team. How can I support your project today?",
    callsCount: 1420,
    status: "Active"
  },
  {
    id: "agent-2",
    name: "Rajesh (Regional Outreach)",
    voice: "Hindi Voice Core (Male - India)",
    language: "Hindi / Hinglish",
    purpose: "Follow-up & Regional Onboarding Support",
    systemPrompt: "You are Rajesh, a customer engagement agent specialized in friendly regional conversations. Assist users with payment queries, remind them of renewal deadlines politely, and provide direct solutions with optimal emotional warmth.",
    temperature: 0.5,
    interruptHandling: true,
    sentimentAnalysis: true,
    greetingMessage: "Namaste! Main Rajesh bol raha hoon customer assistance team se. Kya main aapke sawalon ka jawab de sakta hoon?",
    callsCount: 948,
    status: "Active"
  },
  {
    id: "agent-3",
    name: "Sanya (High-sentiment Closer)",
    voice: "English Voice Premium (Female - UK)",
    language: "English (British Accent)",
    purpose: "Customer Retention & Deal Closings",
    systemPrompt: "You are Sanya, a highly trained voice closer. You use high active listening skills, identify negative sentiments immediately and shift tones to de-escalate tension and retain subscriptions.",
    temperature: 0.7,
    interruptHandling: true,
    sentimentAnalysis: true,
    greetingMessage: "Hello, this is Sanya. I noticed your membership is up for renewal and wanted to guarantee your custom premium package remains secure.",
    callsCount: 685,
    status: "Active"
  },
  {
    id: "agent-4",
    name: "Michael (Enterprise Advisor)",
    voice: "English Voice Expert (Male - Australia)",
    language: "English (AU)",
    purpose: "B2B Outreach & Discovery",
    systemPrompt: "You are Michael, a charismatic outbound prospector. You establish immediate rapport using warm greetings and quickly request critical operations details to find opportunities.",
    temperature: 0.65,
    interruptHandling: true,
    sentimentAnalysis: false,
    greetingMessage: "G'day! Michael here. I hope your week is treating you fantastic. Let's explore how we can optimize your regional team operations.",
    callsCount: 312,
    status: "Training"
  }
];

// Call Records
export const MOCK_CALLS = (industry: IndustryType): CallRecord[] => [
  {
    id: "call-1",
    customerName: "Arjun Mehta",
    phoneNumber: "+91 98765 43210",
    duration: "03:15",
    status: "Connected",
    sentiment: "Positive",
    summary: `Customer inquired heavily about the setup time for automated campaigns. Elena clarified that campaigns start within 5 minutes of CSV processing. Lead score qualified as 'Interested'. Priority email triggered.`,
    recordingUrl: "https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg",
    timestamp: "2026-06-10T08:12:00Z",
    transcript: [
      { speaker: "agent", text: "Hello! Am I speaking with Arjun Mehta?" },
      { speaker: "customer", text: "Yes, this is Arjun here. Who is this?" },
      { speaker: "agent", text: "Hi Arjun, this is Elena from the AI operations support desk. I noticed you requested info regarding automated calling configurations!" },
      { speaker: "customer", text: "Ah, fascinating! Is this actually an AI voice agent right now? Your delay is incredibly low!" },
      { speaker: "agent", text: "Yes, indeed! Thank you so much. I use a sub-100 millisecond native streaming architecture. I can definitely help schedule your campaign setup!" },
      { speaker: "customer", text: "That is highly impressive. I'd love to schedule a demo of how to integrate this into our CRM pipeline." },
      { speaker: "agent", text: "Fantastic! I've booked that demo for tomorrow at 11 AM your local time. Looking forward to speaking again, Arjun!" }
    ]
  },
  {
    id: "call-2",
    customerName: "Sarah Jenkins",
    phoneNumber: "+1 (555) 019-2834",
    duration: "01:45",
    status: "Connected",
    sentiment: "Positive",
    summary: "Successfully scheduled property tour/loan session for Thursday at 3 PM. Sent immediate calendar booking alert and automated SMS confirmations.",
    recordingUrl: "",
    timestamp: "2026-06-10T05:22:00Z",
    transcript: [
      { speaker: "agent", text: "Hello Sarah, hope you're having an excellent day. Elena here from assistance desk. Are you still looking to lock down reservations?" },
      { speaker: "customer", text: "Yes, I was! But my schedule is tight. Do you have anything available on Thursday afternoon?" },
      { speaker: "agent", text: "Let me check... Yes, we have slot bookings open at 3:00 PM. Would you like to secure this appointment?" },
      { speaker: "customer", text: "Yes, please confirm that one. That's perfect." }
    ]
  },
  {
    id: "call-3",
    customerName: "Rajiv Singhania",
    phoneNumber: "+91 91234 56789",
    duration: "00:40",
    status: "Connected",
    sentiment: "Negative",
    summary: "Customer was initially busy, expressed slight frustration, and requested placing him in Do-Not-Disturbed status. Policy adhered, status flagged as DND.",
    recordingUrl: "",
    timestamp: "2026-06-09T17:10:00Z",
    transcript: [
      { speaker: "agent", text: "Namaste, Mr. Singhania. I am Rajesh here. Checking if we could follow up on your onboarding application?" },
      { speaker: "customer", text: "Please remove me from this list! I do not want any marketing or setup calls." },
      { speaker: "agent", text: "Ah, hum khed vyakt karte hain. I will immediately put you on our Do Not Call priority list. Have a peaceful day." }
    ]
  },
  {
    id: "call-4",
    customerName: "David Vance",
    phoneNumber: "+1 (212) 403-9122",
    duration: "00:00",
    status: "No Answer",
    sentiment: "Neutral",
    summary: "Outbound agent dialer attempted contact but call went to voicemail. Scheduled for re-dial in tomorrow's morning queue.",
    recordingUrl: "",
    timestamp: "2026-06-10T07:44:00Z",
    transcript: []
  }
];

// Campaign list
export const INITIAL_CAMPAIGNS = (industry: IndustryType): Campaign[] => [
  {
    id: "camp-1",
    name: "Outbound Lead Qualification Q2",
    agentId: "agent-1",
    agentName: "Elena",
    voice: "English Female (USA)",
    status: "Active",
    scheduledTime: "Immediate",
    leadsUploaded: 500,
    leadsProcessed: 342,
    leadsConnected: 288,
    leadsQualified: 120,
    createdAt: "2026-06-05T08:00:00Z"
  },
  {
    id: "camp-2",
    name: "Regional Onboarding Support Mini-Batch",
    agentId: "agent-2",
    agentName: "Rajesh",
    voice: "Hindi Male (India)",
    status: "Scheduled",
    scheduledTime: "2026-06-11T10:00:00Z",
    leadsUploaded: 120,
    leadsProcessed: 0,
    leadsConnected: 0,
    leadsQualified: 0,
    createdAt: "2026-06-09T15:30:00Z"
  },
  {
    id: "camp-3",
    name: "VIP Retention Initiative",
    agentId: "agent-3",
    agentName: "Sanya",
    voice: "English Female (UK)",
    status: "Completed",
    scheduledTime: "Archived",
    leadsUploaded: 300,
    leadsProcessed: 300,
    leadsConnected: 264,
    leadsQualified: 189,
    createdAt: "2026-06-01T09:00:00Z"
  }
];

// Team members list
export const INITIAL_TEAM: TeamMember[] = [
  {
    id: "team-1",
    name: "Amit Patel",
    email: "amit.patel@saascore.net",
    phone: "+91 98111 22233",
    role: "Vendor Admin",
    assignedCampaigns: ["camp-1", "camp-2"],
    status: "Active"
  },
  {
    id: "team-2",
    name: "Roshni Roy",
    email: "roshni.roy@saascore.net",
    phone: "+91 98333 44455",
    role: "Team Member",
    assignedCampaigns: ["camp-1"],
    status: "Active"
  },
  {
    id: "team-3",
    name: "James Anderson",
    email: "j.anderson@saascore.net",
    phone: "+1 (555) 789-0123",
    role: "Team Member",
    assignedCampaigns: ["camp-3"],
    status: "Active"
  }
];
