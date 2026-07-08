// Mock database layer backed by localStorage for real-time interaction and persistence

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  role: "admin" | "client";
  subscribed?: boolean;
  subscriptionPlan?: string;
}

export interface DocumentItem {
  key: string;
  name: string;
  required: boolean;
  status: "Not Submitted" | "Pending Review" | "Verified" | "Rejected";
  fileUrl?: string;
  fileName?: string;
  submittedAt?: string;
  feedback?: string;
}

export interface WorkLogItem {
  id: string;
  date: string;
  title: string;
  description: string;
}

export interface MessageItem {
  id: string;
  date: string;
  sender: "lawyer" | "client";
  text: string;
}

export interface ClientCase {
  userId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  stage: number; // 1 to 5
  totalDebt: string;
  creditorsCount: number;
  assignedLawyer: string;
  documents: DocumentItem[];
  workLogs: WorkLogItem[];
  messages: MessageItem[];
  subscribed?: boolean;
  subscriptionPlan?: string;
}

const STORAGE_KEYS = {
  USERS: "dg_users",
  CASES: "dg_cases",
  CURRENT_USER: "dg_current_user",
};

// Initial Default Required Documents list
const defaultDocsList = (): DocumentItem[] => [
  { key: "aadhaar", name: "Aadhaar Card (Front & Back)", required: true, status: "Not Submitted" },
  { key: "pan", name: "PAN Card", required: true, status: "Not Submitted" },
  { key: "bank_statement", name: "Last 6 Months Bank Statement", required: true, status: "Not Submitted" },
  { key: "harassment_proof", name: "Creditor Call Recordings or Threat Chats", required: false, status: "Not Submitted" },
  { key: "loan_agreements", name: "Loan Agreement Letters", required: false, status: "Not Submitted" },
];

export function initDb() {
  if (typeof window === "undefined") return;

  // Check if users already initialized
  let usersStr = localStorage.getItem(STORAGE_KEYS.USERS);
  let casesStr = localStorage.getItem(STORAGE_KEYS.CASES);

  if (!usersStr || !casesStr) {
    // Default Admin User
    const adminUser: User = {
      id: "admin-1",
      name: "Advocate Shreyas Rao",
      email: "admin@debtguardian.in",
      phone: "+91 98888 88888",
      password: "adminpass",
      role: "admin",
    };

    // Default Client User (starts as unsubscribed for testing)
    const clientUser: User = {
      id: "client-1",
      name: "Ramesh Sharma",
      email: "client@gmail.com",
      phone: "+91 98765 43210",
      password: "clientpass",
      role: "client",
      subscribed: false,
      subscriptionPlan: "",
    };

    const initialUsers = [adminUser, clientUser];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialUsers));

    // Default Case for Client
    const clientCase: ClientCase = {
      userId: "client-1",
      clientName: "Ramesh Sharma",
      clientEmail: "client@gmail.com",
      clientPhone: "+91 98765 43210",
      stage: 2, // Verification / Dispute filing stage
      totalDebt: "₹4,85,000",
      creditorsCount: 3,
      assignedLawyer: "Advocate Sandeep Mehta (Debt Settlement Head)",
      subscribed: false,
      subscriptionPlan: "",
      documents: [
        {
          key: "aadhaar",
          name: "Aadhaar Card (Front & Back)",
          required: true,
          status: "Verified",
          fileName: "aadhaar_card_ramesh.pdf",
          submittedAt: "2026-07-06 14:30",
          feedback: "Aadhaar card successfully verified by legal desk.",
        },
        {
          key: "pan",
          name: "PAN Card",
          required: true,
          status: "Pending Review",
          fileName: "pan_card_ramesh.jpg",
          submittedAt: "2026-07-08 10:15",
        },
        {
          key: "bank_statement",
          name: "Last 6 Months Bank Statement",
          required: true,
          status: "Not Submitted",
        },
        {
          key: "harassment_proof",
          name: "Creditor Call Recordings or Threat Chats",
          required: false,
          status: "Verified",
          fileName: "whatsapp_threat_screenshot.png",
          submittedAt: "2026-07-07 11:20",
          feedback: "Harassment proof logged. Cease and desist notice sent to recovery manager.",
        },
        {
          key: "loan_agreements",
          name: "Loan Agreement Letters",
          required: false,
          status: "Not Submitted",
        },
      ],
      workLogs: [
        {
          id: "w-1",
          date: "2026-07-06 11:00",
          title: "Legal Account Setup & Client Onboarding",
          description: "Ramesh Sharma onboarded. Assigned to Advocate Sandeep Mehta. Commenced collection of creditor profiles.",
        },
        {
          id: "w-2",
          date: "2026-07-07 12:30",
          title: "Cease and Desist Notice Issued",
          description: "Dispatched an official legal cease-and-desist warning notice to ABC Bank & Finance Ltd regarding unethical harassment. Logged call recording details as evidence.",
        },
        {
          id: "w-3",
          date: "2026-07-08 10:30",
          title: "PAN Document Received",
          description: "Client submitted PAN card details. Forwarded to validation queue for tax/debt matching.",
        },
      ],
      messages: [
        {
          id: "m-1",
          date: "2026-07-06 11:05",
          sender: "lawyer",
          text: "Welcome to Debt Guardian, Ramesh! I am Advocate Sandeep Mehta, your dedicated debt settlement representative. Please start uploading your required documents under the 'Documents' tab so we can check details and stop recovery agents.",
        },
        {
          id: "m-2",
          date: "2026-07-07 11:45",
          sender: "client",
          text: "Hello sir, I have uploaded the Aadhaar and also a screenshot of the WhatsApp harassment by recovery agents. They are calling my office colleagues as well. Please help!",
        },
        {
          id: "m-3",
          date: "2026-07-07 12:35",
          sender: "lawyer",
          text: "Don't worry Ramesh. We have dispatched a strong legal warning notice to ABC Finance. If they call you or colleagues again, do not answer, send the logs here. We are on it. Please upload your PAN card as soon as possible.",
        },
        {
          id: "m-4",
          date: "2026-07-08 10:15",
          sender: "client",
          text: "Sir, uploaded the PAN. Let me know if that is correct.",
        },
      ],
    };

    localStorage.setItem(STORAGE_KEYS.CASES, JSON.stringify([clientCase]));
  }
}

// User Operations
export function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  initDb();
  const usersStr = localStorage.getItem(STORAGE_KEYS.USERS);
  return usersStr ? JSON.parse(usersStr) : [];
}

export function registerUser(name: string, email: string, phone: string, pass: string): User | null {
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return null; // Email already exists
  }

  const newUser: User = {
    id: "client-" + Date.now(),
    name,
    email,
    phone,
    password: pass,
    role: "client",
    subscribed: false,
    subscriptionPlan: "",
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

  // Initialize empty case file for client
  const cases = getCases();
  const newCase: ClientCase = {
    userId: newUser.id,
    clientName: newUser.name,
    clientEmail: newUser.email,
    clientPhone: newUser.phone,
    stage: 1, // Onboarding
    totalDebt: "₹0 (Pending evaluation)",
    creditorsCount: 0,
    assignedLawyer: "Pending Assignment",
    subscribed: false,
    subscriptionPlan: "",
    documents: defaultDocsList(),
    workLogs: [
      {
        id: "w-init",
        date: new Date().toISOString().replace("T", " ").substring(0, 16),
        title: "Account Created",
        description: "Welcome to Debt Guardian. Your legal account has been established. Please complete document uploading to get assigned a senior legal advocate.",
      },
    ],
    messages: [
      {
        id: "m-init",
        date: new Date().toISOString().replace("T", " ").substring(0, 16),
        sender: "lawyer",
        text: "Welcome to Debt Guardian! Our team is reviewing your registration. Please complete your profile and upload your documents (Aadhaar & PAN) under the Documents tab so we can assign an advocate and analyze your debts.",
      },
    ],
  };

  cases.push(newCase);
  localStorage.setItem(STORAGE_KEYS.CASES, JSON.stringify(cases));

  return newUser;
}

// Case Operations
export function getCases(): ClientCase[] {
  if (typeof window === "undefined") return [];
  initDb();
  const casesStr = localStorage.getItem(STORAGE_KEYS.CASES);
  return casesStr ? JSON.parse(casesStr) : [];
}

export function getCaseByUserId(userId: string): ClientCase | undefined {
  const cases = getCases();
  return cases.find((c) => c.userId === userId);
}

export function updateCase(updatedCase: ClientCase) {
  const cases = getCases();
  const idx = cases.findIndex((c) => c.userId === updatedCase.userId);
  if (idx !== -1) {
    cases[idx] = updatedCase;
    localStorage.setItem(STORAGE_KEYS.CASES, JSON.stringify(cases));
  }
}

// Client specific case updates
export function submitDocument(userId: string, docKey: string, fileName: string) {
  const userCase = getCaseByUserId(userId);
  if (!userCase) return;

  const docIdx = userCase.documents.findIndex((d) => d.key === docKey);
  if (docIdx !== -1) {
    userCase.documents[docIdx].status = "Pending Review";
    userCase.documents[docIdx].fileName = fileName;
    userCase.documents[docIdx].submittedAt = new Date().toISOString().replace("T", " ").substring(0, 16);
    userCase.documents[docIdx].fileUrl = "#"; // Simulated upload url
    userCase.documents[docIdx].feedback = undefined;

    // Add to work logs
    userCase.workLogs.push({
      id: "w-upload-" + Date.now(),
      date: new Date().toISOString().replace("T", " ").substring(0, 16),
      title: `${userCase.documents[docIdx].name} Submitted`,
      description: `Client submitted file '${fileName}' for verification.`,
    });

    updateCase(userCase);
  }
}

export function postMessage(userId: string, sender: "lawyer" | "client", text: string) {
  const userCase = getCaseByUserId(userId);
  if (!userCase) return;

  userCase.messages.push({
    id: "m-" + Date.now(),
    date: new Date().toISOString().replace("T", " ").substring(0, 16),
    sender,
    text,
  });

  updateCase(userCase);
}

// Admin Case Management
export function updateDocumentStatus(userId: string, docKey: string, status: "Verified" | "Rejected", feedback?: string) {
  const userCase = getCaseByUserId(userId);
  if (!userCase) return;

  const docIdx = userCase.documents.findIndex((d) => d.key === docKey);
  if (docIdx !== -1) {
    userCase.documents[docIdx].status = status;
    userCase.documents[docIdx].feedback = feedback || (status === "Verified" ? "Verified and approved." : "Please re-upload standard document.");

    // Add to work logs
    userCase.workLogs.push({
      id: "w-doc-" + Date.now(),
      date: new Date().toISOString().replace("T", " ").substring(0, 16),
      title: `Document ${status}: ${userCase.documents[docIdx].name}`,
      description: status === "Rejected" ? `Feedback: ${feedback}` : "Document verified and approved by advocate desk.",
    });

    updateCase(userCase);
  }
}

export function updateCaseDetails(userId: string, totalDebt: string, creditorsCount: number, assignedLawyer: string) {
  const userCase = getCaseByUserId(userId);
  if (!userCase) return;

  userCase.totalDebt = totalDebt;
  userCase.creditorsCount = creditorsCount;
  userCase.assignedLawyer = assignedLawyer;

  userCase.workLogs.push({
    id: "w-details-" + Date.now(),
    date: new Date().toISOString().replace("T", " ").substring(0, 16),
    title: "Case Profile Updated",
    description: `Assigned lawyer set to ${assignedLawyer}. Total debt registered as ${totalDebt} for ${creditorsCount} creditors.`,
  });

  updateCase(userCase);
}

export function updateCaseStage(userId: string, stage: number) {
  const userCase = getCaseByUserId(userId);
  if (!userCase) return;

  const prevStage = userCase.stage;
  userCase.stage = stage;

  const stageNames = [
    "",
    "Client Onboarding",
    "Verification & Shield Setup",
    "Dispute Notices Filed",
    "Settlement Negotiations",
    "Debt Cleared / Free Fresh Start"
  ];

  userCase.workLogs.push({
    id: "w-stage-" + Date.now(),
    date: new Date().toISOString().replace("T", " ").substring(0, 16),
    title: `Case Stage Changed`,
    description: `Advanced case progress from Stage ${prevStage} (${stageNames[prevStage] || "Unknown"}) to Stage ${stage} (${stageNames[stage]}).`,
  });

  updateCase(userCase);
}

export function addWorkLog(userId: string, title: string, description: string) {
  const userCase = getCaseByUserId(userId);
  if (!userCase) return;

  userCase.workLogs.push({
    id: "w-log-" + Date.now(),
    date: new Date().toISOString().replace("T", " ").substring(0, 16),
    title,
    description,
  });

  updateCase(userCase);
}

// Subscription Activation Helper
export function verifyPayment(userId: string, planName: string) {
  const users = getUsers();
  const userIdx = users.findIndex((u) => u.id === userId);
  if (userIdx !== -1) {
    users[userIdx].subscribed = true;
    users[userIdx].subscriptionPlan = planName;
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

    const current = getCurrentUser();
    if (current && current.id === userId) {
      current.subscribed = true;
      current.subscriptionPlan = planName;
      setCurrentUser(current);
    }
  }

  const userCase = getCaseByUserId(userId);
  if (userCase) {
    userCase.subscribed = true;
    userCase.subscriptionPlan = planName;

    userCase.workLogs.push({
      id: "w-payment-" + Date.now(),
      date: new Date().toISOString().replace("T", " ").substring(0, 16),
      title: "Subscription Activated",
      description: `Successfully subscribed to the '${planName}' plan. Automated creditor cease-and-desist protection initialized.`,
    });

    updateCase(userCase);
  }
}

// Session Helpers
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  const userStr = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return userStr ? JSON.parse(userStr) : null;
}

export function setCurrentUser(user: User | null) {
  if (typeof window === "undefined") return;
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
}
