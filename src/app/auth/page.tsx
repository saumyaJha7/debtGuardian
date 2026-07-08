"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Mail, Phone, Lock, User, AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser, getUsers, setCurrentUser, getCurrentUser, initDb } from "@/lib/mockDb";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleStep, setGoogleStep] = useState(0); // 0: Select, 1: Loading, 2: Success

  // Form states
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    initDb();
    
    // Capture plan from URL if present
    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const plan = searchParams.get("plan");
      if (plan) {
        sessionStorage.setItem("pending_plan", plan);
      }
    }

    const current = getCurrentUser();
    if (current) {
      if (current.role === "admin") {
        router.push("/admin");
      } else {
        if (typeof window !== "undefined") {
          const pendingPlan = sessionStorage.getItem("pending_plan");
          if (pendingPlan) {
            router.push(`/dashboard?plan=${pendingPlan}`);
            return;
          }
        }
        router.push("/dashboard");
      }
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      try {
        if (isAdminMode) {
          // Admin login validation
          const users = getUsers();
          const admin = users.find(
            (u) =>
              u.email.toLowerCase() === email.toLowerCase() &&
              u.password === password &&
              u.role === "admin"
          );

          if (admin) {
            setCurrentUser(admin);
            router.push("/admin");
          } else {
            setError("Invalid admin email or password. Default is: admin@debtguardian.in / adminpass");
          }
        } else if (isLogin) {
          // Client login validation
          const users = getUsers();
          const client = users.find(
            (u) =>
              (u.email.toLowerCase() === email.toLowerCase() || u.phone === email) &&
              u.password === password &&
              u.role === "client"
          );

          if (client) {
            setCurrentUser(client);
            let redirectUrl = "/dashboard";
            if (typeof window !== "undefined") {
              const pendingPlan = sessionStorage.getItem("pending_plan");
              if (pendingPlan) {
                redirectUrl = `/dashboard?plan=${pendingPlan}`;
              }
            }
            router.push(redirectUrl);
          } else {
            setError("Invalid credentials. Try client@gmail.com / clientpass or create an account.");
          }
        } else {
          // Client signup validation
          if (!name || !email || !phone || !password) {
            setError("All fields are required.");
            setLoading(false);
            return;
          }
          if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            setLoading(false);
            return;
          }

          const newUser = registerUser(name, email, phone, password);
          if (newUser) {
            setCurrentUser(newUser);
            let redirectUrl = "/dashboard";
            if (typeof window !== "undefined") {
              const pendingPlan = sessionStorage.getItem("pending_plan");
              if (pendingPlan) {
                redirectUrl = `/dashboard?plan=${pendingPlan}`;
              }
            }
            router.push(redirectUrl);
          } else {
            setError("Email already registered. Try logging in.");
          }
        }
      } catch (err) {
        setError("An error occurred during authentication.");
      } finally {
        setLoading(false);
      }
    }, 1200); // Realistic loader
  };

  const handleGoogleLogin = () => {
    setError("");
    setShowGoogleModal(true);
    setGoogleStep(0);
  };

  const proceedGoogleLogin = () => {
    setGoogleStep(1);
    setTimeout(() => {
      setGoogleStep(2);
      setTimeout(() => {
        // Setup Google Client user
        const users = getUsers();
        let googleUser = users.find((u) => u.email === "googleuser@gmail.com");

        if (!googleUser) {
          // Register
          googleUser = registerUser(
            "Sam Wilson (Google)",
            "googleuser@gmail.com",
            "+91 99999 00000",
            "google_pass_generated"
          ) || undefined;
        }

        if (googleUser) {
          setCurrentUser(googleUser);
          setShowGoogleModal(false);
          let redirectUrl = "/dashboard";
          if (typeof window !== "undefined") {
            const pendingPlan = sessionStorage.getItem("pending_plan");
            if (pendingPlan) {
              redirectUrl = `/dashboard?plan=${pendingPlan}`;
            }
          }
          router.push(redirectUrl);
        } else {
          setError("Google login failed. Please register normally.");
          setShowGoogleModal(false);
        }
      }, 1000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-bg-muted flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-primary/5 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-brand-secondary/10 blur-[100px]" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <Link href="/" className="inline-flex flex-col items-center gap-1 group mb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-8 w-8 text-brand-primary group-hover:text-brand-accent transition-colors" />
            <span className="font-heading text-3xl font-bold text-brand-primary leading-tight">
              Debt Guardian
            </span>
          </div>
          <span className="text-[10px] tracking-widest text-brand-secondary font-semibold uppercase">
            Legal Consultancy
          </span>
        </Link>
        <h2 className="mt-2 text-2xl font-bold font-heading text-gray-900">
          {isAdminMode
            ? "Admin Portal Access"
            : isLogin
            ? "Access Your Legal Dashboard"
            : "Protect Yourself Legally Today"}
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          {isAdminMode
            ? "Enter official credential keys"
            : isLogin
            ? "Stop harassment and start fresh"
            : "Onboard with India's trusted debt advocates"}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <motion.div
          layout
          className="bg-white py-8 px-4 shadow-xl rounded-3xl border border-gray-100 sm:px-10"
        >
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-2xl flex items-start gap-2.5 text-sm"
            >
              <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <AnimatePresence mode="popLayout">
              {!isLogin && !isAdminMode && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-1"
                >
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <User className="h-4.5 w-4.5" />
                    </div>
                    <Input
                      id="name"
                      type="text"
                      required
                      placeholder="Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 h-11 rounded-xl border-gray-200 focus:border-brand-primary"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1">
              <Label htmlFor="email">
                {isAdminMode ? "Admin Email" : isLogin ? "Email or Phone Number" : "Email Address"}
              </Label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <Input
                  id="email"
                  type={isAdminMode || !isLogin ? "email" : "text"}
                  required
                  placeholder={isAdminMode ? "admin@debtguardian.in" : isLogin ? "email@gmail.com or 9876543210" : "name@example.com"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-11 rounded-xl border-gray-200 focus:border-brand-primary"
                />
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {!isLogin && !isAdminMode && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-1"
                >
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Phone className="h-4.5 w-4.5" />
                    </div>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10 h-11 rounded-xl border-gray-200 focus:border-brand-primary"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                {isLogin && !isAdminMode && (
                  <a href="#" className="text-xs text-brand-primary hover:underline">
                    Forgot password?
                  </a>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-11 rounded-xl border-gray-200 focus:border-brand-primary"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-primary hover:bg-brand-accent text-white h-11 rounded-xl font-medium mt-6 shadow-md shadow-brand-primary/10 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : isAdminMode ? (
                "Authenticate Admin"
              ) : isLogin ? (
                "Log In Securely"
              ) : (
                "Create Legal Account"
              )}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </Button>
          </form>

          {/* Social Sign-in / Separator (Only for normal Client auth) */}
          {!isAdminMode && (
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-200 rounded-xl bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 active:bg-gray-100 transition-colors shadow-sm cursor-pointer"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      fill="#EA4335"
                    />
                  </svg>
                  Google Account
                </button>
              </div>
            </div>
          )}

          {/* Toggle Modes */}
          <div className="mt-6 text-center text-sm">
            {!isAdminMode ? (
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
                className="font-medium text-brand-primary hover:text-brand-accent cursor-pointer"
              >
                {isLogin ? "New to Debt Guardian? Register" : "Already have an account? Log In"}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsAdminMode(false);
                  setError("");
                }}
                className="font-medium text-brand-primary hover:text-brand-accent cursor-pointer"
              >
                Return to Client Login
              </button>
            )}
          </div>

          {/* Admin Mode Trigger */}
          {!isAdminMode && (
            <div className="mt-8 pt-4 border-t border-gray-100 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsAdminMode(true);
                  setError("");
                  setEmail("");
                  setPassword("");
                }}
                className="text-xs font-medium text-gray-400 hover:text-brand-primary"
              >
                Lawyer & Administrator Portal
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Google OAuth Loading Modal Mock */}
      <AnimatePresence>
        {showGoogleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 text-center relative overflow-hidden"
            >
              {googleStep === 0 && (
                <div>
                  <div className="flex justify-center mb-4">
                    <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        fill="#EA4335"
                      />
                    </svg>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">Sign in with Google</h3>
                  <p className="text-sm text-gray-500 mb-6">Choose an account to continue to Debt Guardian</p>

                  <button
                    onClick={proceedGoogleLogin}
                    className="w-full flex items-center justify-between p-3 border border-gray-150 rounded-2xl hover:bg-gray-50 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-brand-primary text-white font-bold flex items-center justify-center text-sm">
                        S
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">Sam Wilson</p>
                        <p className="text-xs text-gray-500">sam.wilson@gmail.com</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 font-medium">Logged in</span>
                  </button>

                  <button
                    onClick={() => setShowGoogleModal(false)}
                    className="mt-6 text-sm text-gray-400 hover:text-gray-600 block mx-auto font-medium"
                  >
                    Cancel
                  </button>
                </div>
              )}

              {googleStep === 1 && (
                <div className="py-8 flex flex-col items-center">
                  <Loader2 className="h-10 w-10 text-brand-primary animate-spin mb-4" />
                  <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">Authenticating</h3>
                  <p className="text-xs text-gray-500">Connecting secure API to google accounts...</p>
                </div>
              )}

              {googleStep === 2 && (
                <div className="py-8 flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-4 text-2xl font-bold">
                    ✓
                  </div>
                  <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">Signed in</h3>
                  <p className="text-xs text-gray-500">Redirecting to Debt Guardian case portal...</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
