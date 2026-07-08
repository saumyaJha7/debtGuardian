"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Users,
  Scale,
  Shield,
  FileCheck,
  CheckCircle,
  XCircle,
  FolderOpen,
  Plus,
  TrendingUp,
  Search,
  Settings,
  LogOut,
  Building,
  ClipboardList
} from "lucide-react";
import {
  getCurrentUser,
  getCases,
  getCaseByUserId,
  updateCaseDetails,
  updateCaseStage,
  updateDocumentStatus,
  addWorkLog,
  setCurrentUser,
  ClientCase,
  User as UserType,
  initDb
} from "@/lib/mockDb";
import { Button } from "@/components/ui/button";

const stages = [
  { id: 1, name: "Case Onboarded" },
  { id: 2, name: "Verification & Shield" },
  { id: 3, name: "Dispute Notices Filed" },
  { id: 4, name: "Negotiation Stage" },
  { id: 5, name: "Debt Settled & Free" },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [currentUser, setLocalCurrentUser] = useState<UserType | null>(null);
  const [cases, setCases] = useState<ClientCase[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedCase, setSelectedCase] = useState<ClientCase | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [adminTab, setAdminTab] = useState<"clients" | "overview" | "stats">("clients");

  // Form states for updates
  const [totalDebt, setTotalDebt] = useState("");
  const [creditorsCount, setCreditorsCount] = useState(0);
  const [assignedLawyer, setAssignedLawyer] = useState("");

  // Form states for new work log
  const [logTitle, setLogTitle] = useState("");
  const [logDesc, setLogDesc] = useState("");

  // Form states for doc feedback
  const [docFeedback, setDocFeedback] = useState<Record<string, string>>({});

  // Load data & verify auth
  const loadData = () => {
    initDb();
    const user = getCurrentUser();
    if (!user) {
      router.push("/auth");
      return;
    }
    if (user.role !== "admin") {
      router.push("/dashboard");
      return;
    }
    setLocalCurrentUser(user);

    const allCases = getCases();
    setCases(allCases);

    if (selectedUserId) {
      const activeCase = allCases.find(c => c.userId === selectedUserId);
      if (activeCase) {
        setSelectedCase(activeCase);
      }
    }
  };

  useEffect(() => {
    loadData();
    // Poll data every 3 seconds to keep dashboards in sync
    const interval = setInterval(loadData, 3000);
    return () => clearInterval(interval);
  }, [router, selectedUserId]);

  useEffect(() => {
    if (selectedCase) {
      setTotalDebt(selectedCase.totalDebt);
      setCreditorsCount(selectedCase.creditorsCount);
      setAssignedLawyer(selectedCase.assignedLawyer);
    }
  }, [selectedUserId]);

  const handleLogout = () => {
    setCurrentUser(null);
    router.push("/auth");
  };

  // Case updates handlers
  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId) return;
    updateCaseDetails(selectedUserId, totalDebt, creditorsCount, assignedLawyer);
    alert("Case details updated successfully!");
    loadData();
  };

  const handleStageChange = (stageId: number) => {
    if (!selectedUserId) return;
    updateCaseStage(selectedUserId, stageId);
    loadData();
  };

  const handleDocApproval = (docKey: string, approve: boolean) => {
    if (!selectedUserId) return;
    const status = approve ? "Verified" : "Rejected";
    const feedbackText = docFeedback[docKey] || "";
    updateDocumentStatus(selectedUserId, docKey, status, feedbackText);
    
    // Clear feedback input
    setDocFeedback(prev => ({ ...prev, [docKey]: "" }));
    loadData();
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId || !logTitle || !logDesc) return;
    addWorkLog(selectedUserId, logTitle, logDesc);
    setLogTitle("");
    setLogDesc("");
    alert("Audit log added successfully!");
    loadData();
  };



  const handleSelectClient = (userId: string) => {
    setSelectedUserId(userId);
    setAdminTab("overview");
  };

  // Filter cases based on search query
  const filteredCases = cases.filter(
    (c) =>
      c.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.clientEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.clientPhone.includes(searchQuery)
  );

  const pendingDocsCount = cases.reduce((acc, curr) => {
    return acc + curr.documents.filter((d) => d.status === "Pending Review").length;
  }, 0);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg-muted">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>
      </div>
    );
  }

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
              Admin Control Desk
            </p>
          </div>

          {/* User Profile Summary */}
          <div className="p-4 mx-4 my-4 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-3">
            <div className="h-10 w-10 bg-brand-secondary text-brand-primary rounded-full flex items-center justify-center font-bold text-sm shrink-0">
              AD
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate leading-tight">Adv. Shreyas Rao</p>
              <p className="text-[11px] text-white/65 truncate mt-0.5">Senior Legal Desk Manager</p>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="px-4 space-y-1">
            <button
              onClick={() => {
                setSelectedUserId(null);
                setSelectedCase(null);
                setAdminTab("clients");
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                adminTab === "clients" ? "bg-white/10 text-white shadow-inner" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Users className="h-4.5 w-4.5" />
              Manage All Clients
              {pendingDocsCount > 0 && (
                <span className="ml-auto bg-brand-secondary text-brand-primary font-bold text-[10px] px-2 py-0.5 rounded-full shrink-0 animate-bounce">
                  {pendingDocsCount} Docs
                </span>
              )}
            </button>

            {selectedUserId && selectedCase && (
              <button
                onClick={() => setAdminTab("overview")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  adminTab === "overview" ? "bg-white/10 text-white shadow-inner" : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Scale className="h-4.5 w-4.5" />
                Active Case: {selectedCase.clientName.split(" ")[0]}
              </button>
            )}

            <button
              onClick={() => {
                setSelectedUserId(null);
                setSelectedCase(null);
                setAdminTab("stats");
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                adminTab === "stats" ? "bg-white/10 text-white shadow-inner" : "text-white/70 hover:bg-white/5 hover:text-white"
              }`}
            >
              <TrendingUp className="h-4.5 w-4.5" />
              System Metrics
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
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200/55">
          <div>
            <h1 className="text-3xl font-bold font-heading text-brand-primary">
              {adminTab === "clients" && "Client Case Directory"}
              {adminTab === "overview" && selectedCase && `Manage Case: ${selectedCase.clientName}`}
              {adminTab === "stats" && "System Metrics & Activity Stats"}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {adminTab === "overview" && selectedCase
                ? `Account ID: ${selectedCase.userId} | Phone: ${selectedCase.clientPhone}`
                : "Active systems oversight and user litigation logs"}
            </p>
          </div>
        </header>

        {/* TAB 1: ALL CLIENTS DIRECTORY */}
        {adminTab === "clients" && (
          <div className="space-y-6">
            
            {/* Search Bar */}
            <div className="relative max-w-md bg-white rounded-2xl border border-gray-150 p-1 flex items-center">
              <div className="p-2 text-gray-400">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Search clients by name, email or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 border-none bg-transparent py-2 px-1 text-sm text-gray-800 outline-none placeholder-gray-400"
              />
            </div>

            {/* Clients Grid */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-brand-primary/5 text-brand-primary border-b border-gray-100 font-semibold">
                    <th className="p-4 pl-6">Client Info</th>
                    <th className="p-4">Subscription Plan</th>
                    <th className="p-4">Assigned Lawyer</th>
                    <th className="p-4">Case Stage</th>
                    <th className="p-4">Disputed Debt</th>
                    <th className="p-4">Documents Status</th>
                    <th className="p-4 pr-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredCases.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-10 text-center text-gray-400">
                        No clients found matching search query.
                      </td>
                    </tr>
                  ) : (
                    filteredCases.map((cCase) => {
                      const pendingCount = cCase.documents.filter(d => d.status === "Pending Review").length;
                      return (
                        <tr key={cCase.userId} className="hover:bg-gray-50/50 transition-colors">
                          <td className="p-4 pl-6">
                            <div className="font-semibold text-gray-800">{cCase.clientName}</div>
                            <div className="text-xs text-gray-400 mt-0.5">{cCase.clientEmail} | {cCase.clientPhone}</div>
                          </td>
                          <td className="p-4">
                            {cCase.subscribed ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-green-50 border border-green-200 px-3 py-1 text-xs font-bold text-green-700">
                                {cCase.subscriptionPlan}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs font-bold text-red-700">
                                Unsubscribed / Unpaid
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-gray-600 font-medium">{cCase.assignedLawyer}</td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-brand-primary/10 text-brand-primary">
                              Stage {cCase.stage} ({stages.find(s => s.id === cCase.stage)?.name})
                            </span>
                          </td>
                          <td className="p-4 text-gray-700 font-semibold">{cCase.totalDebt}</td>
                          <td className="p-4">
                            <div className="flex flex-col gap-1">
                              <span className="text-xs text-gray-500 font-medium">
                                Verified: {cCase.documents.filter(d => d.status === "Verified").length} / {cCase.documents.length}
                              </span>
                              {pendingCount > 0 && (
                                <span className="bg-amber-100 text-brand-secondary font-bold text-[10px] px-2 py-0.5 rounded-full w-fit">
                                  {pendingCount} Pending Approval
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4 pr-6 text-right">
                            <Button
                              onClick={() => handleSelectClient(cCase.userId)}
                              size="sm"
                              className="bg-brand-primary hover:bg-brand-accent text-white rounded-xl px-4 py-2 cursor-pointer font-semibold"
                            >
                              Manage Case File
                            </Button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ACTIVE CLIENT CASE MANAGER */}
        {adminTab === "overview" && selectedCase && (
          <div className="space-y-8">
            
            {/* Stage Selector Timeline controls */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold font-heading text-brand-primary mb-4">Set Case Progress Stage</h3>
              <div className="flex flex-wrap gap-3">
                {stages.map((stage) => {
                  const isActive = selectedCase.stage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => handleStageChange(stage.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isActive
                          ? "bg-brand-primary text-white border-brand-primary shadow-sm"
                          : "bg-white border-gray-200 text-gray-500 hover:border-brand-primary/50"
                      }`}
                    >
                      Stage {stage.id}: {stage.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Profile Config Form */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold font-heading text-brand-primary mb-4">Litigation Profile Details</h3>
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase">Assigned Advocate Counsel</label>
                      <input
                        type="text"
                        value={assignedLawyer}
                        onChange={(e) => setAssignedLawyer(e.target.value)}
                        className="w-full mt-1.5 px-3 py-2 text-sm border border-gray-200 rounded-xl focus:border-brand-primary outline-none"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase">Disputed Debt Amount</label>
                        <input
                          type="text"
                          value={totalDebt}
                          onChange={(e) => setTotalDebt(e.target.value)}
                          className="w-full mt-1.5 px-3 py-2 text-sm border border-gray-200 rounded-xl focus:border-brand-primary outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase">Creditor Count</label>
                        <input
                          type="number"
                          value={creditorsCount}
                          onChange={(e) => setCreditorsCount(parseInt(e.target.value) || 0)}
                          className="w-full mt-1.5 px-3 py-2 text-sm border border-gray-200 rounded-xl focus:border-brand-primary outline-none"
                          required
                          min={0}
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-brand-primary hover:bg-brand-accent text-white rounded-xl py-2 mt-4 font-semibold"
                    >
                      Save Case Configuration
                    </Button>
                  </form>
                </div>
              </div>

              {/* Audit Logger Form */}
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold font-heading text-brand-primary mb-4">Post Official Action/Audit Log</h3>
                  <form onSubmit={handleAddLog} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase">Action Title</label>
                      <input
                        type="text"
                        placeholder="Notice served / Mediation meeting scheduled"
                        value={logTitle}
                        onChange={(e) => setLogTitle(e.target.value)}
                        className="w-full mt-1.5 px-3 py-2 text-sm border border-gray-200 rounded-xl focus:border-brand-primary outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase">Action Description / Logs</label>
                      <textarea
                        placeholder="Details of the action completed by the legal desk..."
                        value={logDesc}
                        onChange={(e) => setLogDesc(e.target.value)}
                        rows={3}
                        className="w-full mt-1.5 px-3 py-2 text-sm border border-gray-200 rounded-xl focus:border-brand-primary outline-none"
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-brand-secondary hover:bg-brand-secondary/80 text-white rounded-xl py-2 mt-2 font-semibold"
                    >
                      Post Action to Client Trail
                    </Button>
                  </form>
                </div>
              </div>
            </div>

            {/* Document Review System */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 bg-brand-primary/5">
                <h3 className="font-bold text-brand-primary">Document Review System</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {selectedCase.documents.map((doc) => (
                  <div key={doc.key} className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          doc.status === "Verified"
                            ? "bg-green-50 text-green-700 border border-green-200"
                            : doc.status === "Pending Review"
                            ? "bg-amber-50 text-brand-secondary border border-amber-200 animate-pulse"
                            : doc.status === "Rejected"
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : "bg-gray-50 text-gray-400"
                        }`}>
                          {doc.status}
                        </span>
                        <h4 className="font-bold text-gray-800 text-sm">{doc.name}</h4>
                      </div>
                      
                      <p className="text-xs text-gray-400 mt-1">
                        {doc.fileName ? `Uploaded file: '${doc.fileName}' on ${doc.submittedAt}` : "No file submitted yet."}
                      </p>
                      
                      {doc.feedback && (
                        <p className="text-xs text-gray-500 mt-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                          <strong>Current Feedback:</strong> {doc.feedback}
                        </p>
                      )}
                    </div>

                    {doc.status === "Pending Review" && (
                      <div className="flex flex-col gap-2 shrink-0 lg:w-80">
                        <input
                          type="text"
                          placeholder="Rejection/Approval feedback comment..."
                          value={docFeedback[doc.key] || ""}
                          onChange={(e) => setDocFeedback(prev => ({ ...prev, [doc.key]: e.target.value }))}
                          className="px-3 py-1.5 text-xs border border-gray-200 rounded-xl focus:border-brand-primary outline-none"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDocApproval(doc.key, true)}
                            className="flex-1 flex items-center justify-center gap-1 bg-green-600 hover:bg-green-700 text-white rounded-xl py-1.5 text-xs font-semibold cursor-pointer"
                          >
                            <CheckCircle className="h-3.5 w-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => handleDocApproval(doc.key, false)}
                            className="flex-1 flex items-center justify-center gap-1 bg-red-650 hover:bg-red-700 text-white rounded-xl py-1.5 text-xs font-semibold cursor-pointer"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Reject
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>



          </div>
        )}

        {/* TAB 3: SYSTEM METRICS */}
        {adminTab === "stats" && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Active Litigations</p>
                <p className="text-3xl font-bold font-heading text-brand-primary mt-2">{cases.length}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Awaiting Document Approval</p>
                <p className="text-3xl font-bold font-heading text-brand-secondary mt-2">{pendingDocsCount}</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Avg Stage progress</p>
                <p className="text-3xl font-bold font-heading text-emerald-600 mt-2">
                  {(cases.reduce((a, b) => a + b.stage, 0) / cases.length || 0).toFixed(1)} / 5.0
                </p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Disputed Assets Shielded</p>
                <p className="text-2xl font-bold font-heading text-gray-800 mt-2">₹12.45 Lakhs</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="font-heading text-xl font-bold text-brand-primary mb-4">Litigation System Overview</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                The Debt Guardian advocacy panel coordinates debt negotiations, dispute notices, and legal representation under standard statutes. All communication histories, documents, and timestamps are archived and secured for client litigation logs.
              </p>
              <div className="flex gap-4 items-center mt-6 text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-green-500" /> Encryption: SSL/Secure LocalStorage</span>
                <span className="flex items-center gap-1.5"><ClipboardList className="h-4 w-4 text-brand-secondary" /> Audit Logging: Enabled</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
