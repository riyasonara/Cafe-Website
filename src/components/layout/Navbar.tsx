"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Sun, Moon, Menu } from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";
import { NAV_LINKS } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";
import { SearchModal } from "../forms/SearchModal";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Show only first 6 links on desktop navigation, other pages will be accessible via gallery/blog/contact or links
  const visibleLinks = NAV_LINKS.slice(0, 8);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 h-20 z-50 flex items-center transition-all duration-500",
          isScrolled
            ? "bg-[var(--header-bg)] border-b border-[var(--border-color)] shadow-md backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Logo variant="full" theme="auto" onMedia={!isScrolled} />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            {visibleLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium tracking-wide uppercase transition-colors relative py-1 hover:text-[var(--color-caramel)]",
                    isActive ? "text-[var(--color-caramel)]" : "text-[var(--fg)]"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--color-caramel)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-full hover:bg-[var(--surface-hover)] text-[var(--fg)] transition-all cursor-pointer"
              aria-label="Open search"
            >
              <Search size={20} />
            </button>

            {/* Dark Mode Toggle */}
            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-[var(--surface-hover)] text-[var(--fg)] transition-all cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            )}

            {/* Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2.5 rounded-full hover:bg-[var(--surface-hover)] text-[var(--fg)] transition-all cursor-pointer"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}

export default Navbar;
