"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Drawer, DrawerContent, DrawerTrigger, DrawerTitle, DrawerClose } from "@/components/ui/drawer";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Success Stories", href: "#results" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-3" : "bg-white border-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="#" className="flex items-center gap-2 group">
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
        <div className="hidden md:flex items-center gap-8">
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
          <Link href="#contact" className={cn(buttonVariants({ variant: "default" }), "bg-brand-primary hover:bg-brand-accent text-white rounded-full px-6")}>
            Free Consultation
          </Link>
        </div>

        {/* Mobile Nav Drawer */}
        <div className="md:hidden">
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
                <DrawerClose asChild>
                  <Link href="#contact" className={cn(buttonVariants({ variant: "default", size: "lg" }), "bg-brand-primary hover:bg-brand-accent text-white w-full rounded-full py-6 text-lg")}>
                    Get Free Consultation
                  </Link>
                </DrawerClose>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </nav>
  );
}
