"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, Coffee } from "lucide-react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const closeSearch = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeSearch]);

  const filteredLinks = NAV_LINKS.filter((link) =>
    link.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0f0a07]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <div className="flex min-h-full items-start justify-center p-4 pt-16 md:pt-28">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] shadow-2xl"
            >
              {/* Header Input */}
              <div className="relative border-b border-[var(--border-color)] p-4 flex items-center gap-3">
                <Search size={22} className="text-[var(--muted-color)]" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search pages, menu items, drinks..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-[var(--fg)] placeholder-[var(--muted-color)] focus:outline-none text-base"
                />
                <button
                  onClick={closeSearch}
                  className="p-1 rounded-full hover:bg-[var(--surface-hover)] text-[var(--muted-color)] transition-colors cursor-pointer"
                  aria-label="Close search"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Results */}
              <div className="max-h-[350px] overflow-y-auto p-4">
                {query ? (
                  <div>
                    <h5 className="text-[var(--muted-color)] text-xs font-semibold uppercase tracking-wider mb-3 px-2">
                      Search Results ({filteredLinks.length})
                    </h5>
                    {filteredLinks.length > 0 ? (
                      <div className="space-y-1">
                        {filteredLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={closeSearch}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[var(--surface-hover)] text-[var(--fg)] hover:text-[var(--color-caramel)] transition-colors"
                          >
                            <Coffee size={16} />
                            <span className="text-sm font-medium">{link.label}</span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-sm text-[var(--muted-color)]">
                        No pages found matching &quot;{query}&quot;.
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <h5 className="text-[var(--muted-color)] text-xs font-semibold uppercase tracking-wider mb-3 px-2">
                      Quick Links
                    </h5>
                    <div className="grid grid-cols-2 gap-2">
                      {NAV_LINKS.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={closeSearch}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[var(--surface-hover)] text-sm text-[var(--fg)] hover:text-[var(--color-caramel)] transition-colors"
                        >
                          <Coffee size={14} className="text-[var(--color-caramel)]" />
                          <span>{link.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default SearchModal;
