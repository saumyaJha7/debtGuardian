"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  LogOut,
  User,
  Shield,
  Upload,
  CheckCircle,
  Clock,
  XCircle,
  AlertTriangle,
  Building,
  Scale
} from "lucide-react";
import {
  getCurrentUser,
  getCaseByUserId,
  submitDocument,
  setCurrentUser,
  verifyPayment,
  ClientCase,
  User as UserType,
  initDb
} from "@/lib/mockDb";
import { Button } from "@/components/ui/button";

const stages = [
  { id: 1, name: "Case Onboarded", desc: "Profile evaluation & case setup completed." },
  { id: 2, name: "Verification & Shield", desc: "Verifying creditor details and issuing harassment protection directives." },
  { id: 3, name: "Dispute Notices Filed", desc: "Dispatched regulatory representations to credit institutions." },
  { id: 4, name: "Negotiation Stage", desc: "Settlement negotiations with bank nodal officers initiated." },
  { id: 5, name: "Debt Settled & Free", desc: "All payment terms executed and legal NOC certificates received." },
];

// Helper to load Razorpay checkout script dynamically
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if ((window as any).Razorpay) return resolve(true);

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function ClientDashboard() {
  const router = useRouter();
  const [currentUser, setLocalCurrentUser] = useState<UserType | null>(null);
  const [clientCase, setClientCase] = useState<ClientCase | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "documents" | "worklog">("overview");
  const [paymentLoading, setPaymentLoading] = useState(false);

  // Load data & verify auth
  const loadData = () => {
    initDb();
    const user = getCurrentUser();
    if (!user) {
      router.push("/auth");
      return;
    }
    if (user.role === "admin") {
      router.push("/admin");
      return;
    }
    setLocalCurrentUser(user);

    const cCase = getCaseByUserId(user.id);
    if (cCase) {
      setClientCase(cCase);
    }
  };

  useEffect(() => {
    loadData();
    // Poll data every 3 seconds to get live updates from Admin changes
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, [router]);

  // Handle URL plan params and trigger payment automatically
  useEffect(() => {
    if (typeof window !== "undefined" && currentUser && clientCase && !clientCase.subscribed) {
      const searchParams = new URLSearchParams(window.location.search);
      const plan = searchParams.get("plan");
      if (plan) {
        // Clear param from URL so it doesn't trigger repeatedly
        window.history.replaceState({}, document.title, window.location.pathname);
        handlePay(plan);
      }
    }
  }, [currentUser, clientCase?.subscribed]);

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/auth");
  };

  const handleFileUpload = (docKey: string) => {
    if (!currentUser) return;
    // Generate a mock file upload
    const mockFileNames: Record<string, string> = {
      aadhaar: "aadhaar_card_scanned.pdf",
      pan: "pan_card_copy.jpg",
      bank_statement: "hdfc_bank_statement_6months.pdf",
      harassment_proof: "call_recording_harassment.mp3",
      loan_agreements: "loan_sanction_letter.pdf",
    };
    const fileName = mockFileNames[docKey] || "uploaded_document.pdf";
    submitDocument(currentUser.id, docKey, fileName);
    loadData();
  };

  const handlePay = async (planId: string) => {
    if (!currentUser) return;
    setPaymentLoading(true);

    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert("Failed to load Razorpay SDK. Please check your internet connection.");
      setPaymentLoading(false);
      return;
    }

    const price = planId === "9" ? 9 : 99;
    const planName = planId === "9" ? "Harassment Shield Plan" : "Full Litigation Representation";

    try {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_TB4lgbp6kqVgWq",
        amount: price * 100, // Razorpay amount in paise (e.g. ₹9 = 900 paise)
        currency: "INR",
        name: "Debt Guardian Legal",
        description: `Retainer Subscription Autopay: ${planName}`,
        handler: function (response: any) {
          verifyPayment(currentUser.id, planName);
          setPaymentLoading(false);
          loadData(); // Re-fetch case state immediately to unlock dashboard
        },
        prefill: {
          name: currentUser.name,
          email: currentUser.email,
          contact: currentUser.phone,
        },
        theme: {
          color: "#1B3A6B",
        },
        modal: {
          ondismiss: function () {
            setPaymentLoading(false);
          },
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Razorpay subscription payment error:", err);
      setPaymentLoading(false);
    }
  };

  if (!currentUser || !clientCase) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg-muted">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>
      </div>
    );
  }

  // Enforce Subscription Paywall
  if (!clientCase.subscribed) {
    return (
      <div className="min-h-screen bg-brand-bg-muted flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
        {/* Decorative Spheres */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-primary/5 blur-[120px]" />
          <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-brand-secondary/10 blur-[100px]" />
        </div>

        <div className="max-w-3xl w-full bg-white rounded-3xl border border-gray-100 shadow-xl p-8 md:p-12 relative z-10 text-center flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-8 w-8 text-brand-primary" />
            <span className="font-heading text-3xl font-bold tracking-tight text-brand-primary">Debt Guardian</span>
          </div>
          <span className="text-[10px] tracking-wider text-brand-secondary font-bold uppercase mb-6">
            Litigation Portal
          </span>

          <h2 className="text-2xl md:text-3xl font-bold font-heading text-brand-primary mb-3">
            Activate Legal Retainer Protection
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mb-8 leading-relaxed">
            Welcome, <strong className="text-gray-800">{currentUser.name}</strong>. To unlock your document submission checklist, advocate activity log, and cease-and-desist protection, please select a plan and activate your retainer subscription.
          </p>

          <div className="grid md:grid-cols-2 gap-6 w-full mb-8 text-left">
            {/* Plan 1 Card */}
            <div className="border border-gray-100 bg-gray-50/50 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-primary/40 transition-all">
              <div>
                <h3 className="font-bold text-gray-800 text-base">Harassment Shield Plan</h3>
                <div className="flex items-baseline gap-1 mt-2 mb-4">
                  <span className="text-3xl font-bold text-gray-900">₹9</span>
                  <span className="text-xs text-gray-400">/ month</span>
                </div>
                <ul className="text-xs text-gray-500 space-y-2 mb-6">
                  <li className="flex items-center gap-2">✓ Stop creditor phone call harassment</li>
                  <li className="flex items-center gap-2">✓ Lawyer cease-and-desist warnings</li>
                  <li className="flex items-center gap-2">✓ Automated WhatsApp evidence logging</li>
                </ul>
              </div>
              <Button
                onClick={() => handlePay("9")}
                disabled={paymentLoading}
                className="w-full bg-brand-primary hover:bg-brand-accent text-white rounded-xl py-2 cursor-pointer text-xs font-semibold"
              >
                {paymentLoading ? "Opening Secure Gateway..." : "Select Plan & Pay ₹9"}
              </Button>
            </div>

            {/* Plan 2 Card */}
            <div className="border border-brand-primary bg-brand-primary/2 rounded-2xl p-6 flex flex-col justify-between relative hover:border-brand-accent transition-all">
              <span className="absolute -top-3 left-6 bg-brand-primary text-white font-bold text-[8px] uppercase tracking-wider px-3 py-0.5 rounded-full">
                Advocate Retainer
              </span>
              <div>
                <h3 className="font-bold text-gray-800 text-base">Full Litigation Representation</h3>
                <div className="flex items-baseline gap-1 mt-2 mb-4">
                  <span className="text-3xl font-bold text-gray-900">₹99</span>
                  <span className="text-xs text-gray-400">/ month</span>
                </div>
                <ul className="text-xs text-gray-500 space-y-2 mb-6">
                  <li className="flex items-center gap-2">✓ Assigned dedicated counsel advocate</li>
                  <li className="flex items-center gap-2">✓ Dispute notice files to RBI Ombudsman</li>
                  <li className="flex items-center gap-2">✓ Direct legal negotiations & settlements</li>
                </ul>
              </div>
              <Button
                onClick={() => handlePay("99")}
                disabled={paymentLoading}
                className="w-full bg-brand-secondary hover:bg-brand-secondary/80 text-white rounded-xl py-2 cursor-pointer text-xs font-semibold"
              >
                {paymentLoading ? "Opening Secure Gateway..." : "Select Plan & Pay ₹99"}
              </Button>
            </div>
          </div>

          <div className="flex justify-between items-center w-full border-t border-gray-100 pt-6 mt-2">
            <span className="text-[11px] text-gray-400 flex items-center gap-1.5">
              Secure payments handled by Razorpay
            </span>
            <button
              onClick={handleLogout}
              className="text-xs font-semibold text-red-650 hover:underline cursor-pointer"
            >
              Sign out of {currentUser.email}
            </button>
          </div>

        </div>
      </div>
    );
  }

  // Subscribed: Render Full Dashboard Content
  return (
    <div className="min-h-screen bg-brand-bg-muted flex flex-col md:flex-row font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-brand-primary text-white flex flex-col justify-between shrink-0 md:sticky md:top-0 md:h-screen">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-brand-secondary" />
              <span className="font-heading text-xl font-bold tracking-tight text-white">Debt Guardian</span>
            </div>
            <p className="text-[10px] tracking-wider text-brand-secondary font-semibold uppercase mt-0.5">
              Client Portal
            </p>
          </div>

          {/* User Profile Summary */}
          <div className="p-4 mx-4 my-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-3">
            <div className="h-10 w-10 bg-brand-secondary rounded-full flex items-center justify-center text-brand-primary font-bold text-sm shrink-0">
              {currentUser.name.split(" ").map(n => n[0]).join("")}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate leading-tight">{currentUser.name}</p>
              <p className="text-[11px] text-white/65 truncate mt-0.5">{currentUser.email}</p>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="px-4 space-y-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "overview" ? "bg-white/10 text-white shadow-inner" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <LayoutDashboard className="h-4.5 w-4.5" />
              Overview & Progress
            </button>
            <button
              onClick={() => setActiveTab("documents")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "documents" ? "bg-white/10 text-white shadow-inner" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <FileText className="h-4.5 w-4.5" />
              Documents Center
              {clientCase.documents.filter((d) => d.required && d.status === "Not Submitted").length > 0 && (
                <span className="ml-auto bg-brand-secondary text-brand-primary font-bold text-[10px] px-2 py-0.5 rounded-full shrink-0">
                  {clientCase.documents.filter((d) => d.required && d.status === "Not Submitted").length} Required
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("worklog")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "worklog" ? "bg-white/10 text-white shadow-inner" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Briefcase className="h-4.5 w-4.5" />
              Work Logs
            </button>
          </nav>
        </div>

        {/* Logout Bottom */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-white/70 hover:text-red-300 hover:bg-white/5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
          >
            <LogOut className="h-4.5 w-4.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-5xl">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200/55">
          <div>
            <h1 className="text-3xl font-bold font-heading text-brand-primary">
              {activeTab === "overview" && "Case Progress Overview"}
              {activeTab === "documents" && "Document Center"}
              {activeTab === "worklog" && "Audit Trails & Work Logs"}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Case Ref: DG-{clientCase.userId.toUpperCase()} | Retainer Plan: {clientCase.subscriptionPlan} | Dedicated Counsel: {clientCase.assignedLawyer}
            </p>
          </div>
        </header>

        {/* Tab Contents */}

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            
            {/* Quick Metrics Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex items-center gap-4">
                <div className="h-12 w-12 bg-blue-50 text-brand-primary rounded-2xl flex items-center justify-center shrink-0">
                  <Scale className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Legal Coverage</p>
                  <p className="text-lg font-bold text-gray-800">100% Secure protection</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex items-center gap-4">
                <div className="h-12 w-12 bg-amber-50 text-brand-secondary rounded-2xl flex items-center justify-center shrink-0">
                  <Building className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Listed Creditors</p>
                  <p className="text-lg font-bold text-gray-800">{clientCase.creditorsCount} Banks/NBFCs</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex items-center gap-4">
                <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
                  <span className="text-lg font-bold">₹</span>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Disputed Debt</p>
                  <p className="text-lg font-bold text-gray-800">{clientCase.totalDebt}</p>
                </div>
              </div>
            </div>

            {/* Timeline Progress */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold font-heading text-brand-primary mb-6">Procedural Legal Steps</h3>
              
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-100 hidden md:block md:left-1/2 md:-ml-0.25"></div>

                <div className="space-y-8">
                  {stages.map((stage, idx) => {
                    const isCompleted = clientCase.stage > stage.id;
                    const isActive = clientCase.stage === stage.id;
                    const isUpcoming = clientCase.stage < stage.id;

                    return (
                      <div
                        key={stage.id}
                        className={`flex flex-col md:flex-row md:items-center relative ${
                          idx % 2 === 0 ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        {/* Timeline Node Icon */}
                        <div className="absolute left-0 md:left-1/2 -ml-2.5 md:-ml-5 h-5 w-5 md:h-10 md:w-10 rounded-full flex items-center justify-center z-10 shrink-0 border-2 bg-white transition-all shadow-xs">
                          {isCompleted && <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-green-500" />}
                          {isActive && <Clock className="h-5 w-5 md:h-6 md:w-6 text-brand-accent animate-pulse" />}
                          {isUpcoming && <div className="h-2 w-2 md:h-3.5 md:w-3.5 rounded-full bg-gray-200"></div>}
                        </div>

                        {/* Content Card */}
                        <div className={`w-full md:w-5/12 pl-8 md:pl-0 ${
                          idx % 2 === 0 ? "md:pr-10 text-left md:text-right" : "md:pl-10 text-left"
                        }`}>
                          <div className={`p-5 rounded-2xl border transition-all ${
                            isActive
                              ? "bg-brand-primary/5 border-brand-accent shadow-xs scale-102"
                              : isCompleted
                              ? "bg-gray-50 border-gray-100 text-gray-700"
                              : "bg-white border-transparent text-gray-400"
                          }`}>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              isActive ? "bg-brand-accent/10 text-brand-accent" : isCompleted ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-400"
                            }`}>
                              Step {stage.id}
                            </span>
                            <h4 className="font-bold text-gray-800 text-base mt-2">{stage.name}</h4>
                            <p className={`text-xs mt-1 leading-relaxed ${isActive ? "text-gray-600" : "text-gray-400"}`}>{stage.desc}</p>
                          </div>
                        </div>

                        {/* Empty spacing item for grid layout */}
                        <div className="hidden md:block w-5/12"></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DOCUMENTS */}
        {activeTab === "documents" && (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-5 rounded-3xl flex items-start gap-4 shadow-xs">
              <AlertTriangle className="h-6 w-6 text-brand-secondary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm">Regulatory Notice Regarding Documents</h4>
                <p className="text-xs text-amber-700/90 mt-1 leading-relaxed">
                  As per guidelines from legal authorities, submitting authentic proof of loans, threat emails, or chat records helps build a ironclad cease-and-desist action against recovery agencies.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-800">Your Documents Checklist</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {clientCase.documents.map((doc) => (
                  <div key={doc.key} className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 shrink-0">
                        {doc.status === "Verified" && <CheckCircle className="h-5 w-5 text-green-500" />}
                        {doc.status === "Pending Review" && <Clock className="h-5 w-5 text-brand-secondary" />}
                        {doc.status === "Rejected" && <XCircle className="h-5 w-5 text-red-500" />}
                        {doc.status === "Not Submitted" && <div className="h-5 w-5 rounded-full border border-gray-200" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-gray-850">{doc.name}</p>
                          {doc.required && (
                            <span className="text-[9px] font-bold text-red-500 bg-red-50 px-1.5 py-0.5 rounded-full uppercase">
                              Required
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">
                          {doc.status === "Not Submitted" && "Upload a clear scanned copy (PDF, JPG or PNG)"}
                          {doc.status === "Pending Review" && `Pending Verification: '${doc.fileName}'`}
                          {doc.status === "Verified" && `Verified successfully: '${doc.fileName}'`}
                          {doc.status === "Rejected" && `Rejected: '${doc.fileName}'`}
                        </p>
                        {doc.feedback && (
                          <div className={`mt-2 text-xs p-2.5 rounded-xl border ${
                            doc.status === "Verified" ? "bg-green-50/50 border-green-100 text-green-700" : "bg-red-50/50 border-red-100 text-red-700"
                          }`}>
                            <strong>Counsel Note:</strong> {doc.feedback}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center justify-end">
                      {doc.status === "Not Submitted" || doc.status === "Rejected" ? (
                        <Button
                          onClick={() => handleFileUpload(doc.key)}
                          variant="outline"
                          size="sm"
                          className="border-gray-200 hover:border-brand-primary text-gray-600 hover:text-brand-primary rounded-xl px-4 py-2 cursor-pointer flex items-center gap-1.5"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          Upload Document
                        </Button>
                      ) : doc.status === "Pending Review" ? (
                        <span className="text-xs font-semibold text-brand-secondary bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
                          Awaiting Review
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-green-600 bg-green-50 border border-green-200 px-3 py-1.5 rounded-xl">
                          Fully Verified
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: WORKLOG */}
        {activeTab === "worklog" && (
          <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
            <h3 className="font-heading text-xl font-bold text-brand-primary mb-6">Activity Audit Trail</h3>
            
            <div className="relative border-l border-gray-100 pl-6 space-y-6 ml-3">
              {clientCase.workLogs
                .slice()
                .reverse()
                .map((log) => (
                  <div key={log.id} className="relative">
                    {/* Bullet */}
                    <div className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-brand-secondary border-2 border-white ring-4 ring-brand-secondary/10"></div>
                    
                    <div>
                      <span className="text-[10px] text-gray-400 font-semibold">{log.date}</span>
                      <h4 className="font-bold text-gray-800 text-sm mt-0.5">{log.title}</h4>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{log.description}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
