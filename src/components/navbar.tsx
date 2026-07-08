"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, LogOut, LayoutDashboard } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Drawer, DrawerContent, DrawerTrigger, DrawerTitle, DrawerClose } from "@/components/ui/drawer";
import { getCurrentUser, setCurrentUser, User, initDb } from "@/lib/mockDb";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "Process", href: "/#process" },
  { name: "Success Stories", href: "/#results" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    initDb();
    setUser(getCurrentUser());

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    
    // Poll the user status to update navbar if user logs in
    const interval = setInterval(() => {
      setUser(getCurrentUser());
    }, 1500);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const handleLogout = () => {
    setCurrentUser(null);
    setUser(null);
    router.push("/");
  };

  const getDashboardLink = () => {
    if (!user) return "/auth";
    return user.role === "admin" ? "/admin" : "/dashboard";
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-3" : "bg-white border-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex flex-col">
            <span className="font-heading text-2xl font-bold text-brand-primary leading-tight group-hover:text-brand-accent transition-colors">
              Debt Guardian
            </span>
            <span className="text-[10px] tracking-widest text-brand-secondary font-medium uppercase">
              Legal Consultancy
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            {user ? (
              <>
                <Link
                  href={getDashboardLink()}
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "bg-brand-primary hover:bg-brand-accent text-white rounded-xl px-4 flex items-center gap-1.5 font-semibold text-xs"
                  )}
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className={cn(
                    buttonVariants({ size: "sm", variant: "ghost" }),
                    "text-gray-500 hover:text-red-650 flex items-center gap-1 cursor-pointer font-semibold text-xs"
                  )}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "bg-brand-primary hover:bg-brand-accent text-white rounded-xl px-5 font-semibold text-xs"
                )}
              >
                Login / Signup
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <div className="md:hidden flex items-center gap-3">
          {user && (
            <Link
              href={getDashboardLink()}
              className={cn(
                buttonVariants({ size: "xs" }),
                "bg-brand-primary text-white rounded-xl px-3 py-1.5 flex items-center gap-1 text-[11px]"
              )}
            >
              <LayoutDashboard className="h-3 w-3" />
              Portal
            </Link>
          )}

          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon" className="text-brand-primary">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-brand-bg-light px-4 pb-8 pt-4">
              <DrawerTitle className="sr-only">Navigation Menu</DrawerTitle>
              <div className="flex flex-col gap-6 mt-4">
                <ul className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <DrawerClose asChild>
                        <Link
                          href={link.href}
                          className="text-lg font-medium text-gray-800 hover:text-brand-primary block py-2"
                        >
                          {link.name}
                        </Link>
                      </DrawerClose>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
                  {user ? (
                    <>
                      <DrawerClose asChild>
                        <Link
                          href={getDashboardLink()}
                          className={cn(
                            buttonVariants({ variant: "default", size: "lg" }),
                            "bg-brand-primary text-white w-full rounded-xl"
                          )}
                        >
                          Go to Dashboard
                        </Link>
                      </DrawerClose>
                      <DrawerClose asChild>
                        <button
                          onClick={handleLogout}
                          className={cn(
                            buttonVariants({ variant: "outline", size: "lg" }),
                            "w-full rounded-xl text-red-650 hover:bg-red-50 cursor-pointer"
                          )}
                        >
                          Sign Out
                        </button>
                      </DrawerClose>
                    </>
                  ) : (
                    <DrawerClose asChild>
                      <Link
                        href="/auth"
                        className={cn(
                          buttonVariants({ variant: "default", size: "lg" }),
                          "bg-brand-primary text-white w-full rounded-xl"
                        )}
                      >
                        Login / Signup
                      </Link>
                    </DrawerClose>
                  )}
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </nav>
  );
}
