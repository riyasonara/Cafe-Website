"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Variants } from "motion/react";
import { X } from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";
import Link from "next/link";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { CAFE_LOCATION } from "@/config/location";
import { Logo } from "@/components/ui/Logo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0, x: "100%" },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.77, 0, 0.175, 1] as const,
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.6,
        ease: [0.77, 0, 0.175, 1] as const,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--scrim)] backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-md h-full bg-[var(--panel-dark)] border-l border-[var(--on-media-border)] flex flex-col justify-between p-8 md:p-12 z-10 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div
                onClick={onClose}
                className="flex items-center gap-3 cursor-pointer"
              >
                <Logo variant="mark" theme="dark" href="/" />

                <div className="font-heading text-xl font-bold">
                  <span className="text-white">Velvet </span>
                  <span className="text-[var(--color-caramel)]">Roast</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2.5 rounded-full bg-[var(--on-media-bg)] border border-[var(--on-media-border)] text-[var(--on-media)] hover:bg-[var(--on-media-hover-bg)] transition-all cursor-pointer"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Nav list */}
            <nav className="flex flex-col space-y-6 overflow-y-auto my-8 max-h-[60vh] pr-2">
              {NAV_LINKS.map((link) => (
                <motion.div key={link.href} variants={itemVariants}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="font-heading font-bold text-base md:text-l text-[var(--on-media)] hover:text-[var(--color-caramel)] transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Bottom details */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-6 border-t border-[var(--on-media-border)] pt-6"
            >
              <div className="flex flex-col gap-1 text-[var(--on-media-subtle)] text-xs tracking-wider uppercase">
                <span>{CAFE_LOCATION.address}</span>
                <span>{CAFE_LOCATION.email}</span>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-[var(--on-media-bg)] text-[var(--on-media)] hover:bg-[var(--brand)] hover:text-[var(--button-primary-fg)] transition-all hover:scale-110"
                  aria-label="Instagram"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-[var(--on-media-bg)] text-[var(--on-media)] hover:bg-[var(--brand)] hover:text-[var(--button-primary-fg)] transition-all hover:scale-110"
                  aria-label="Facebook"
                >
                  <FaFacebookF size={18} />
                </a>
                <a
                  href={SOCIAL_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-[var(--on-media-bg)] text-[var(--on-media)] hover:bg-[var(--brand)] hover:text-[var(--button-primary-fg)] transition-all hover:scale-110"
                  aria-label="Twitter"
                >
                  <FaXTwitter size={18} />
                </a>
                <a
                  href={SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-[var(--on-media-bg)] text-[var(--on-media)] hover:bg-[var(--brand)] hover:text-[var(--button-primary-fg)] transition-all hover:scale-110"
                  aria-label="Youtube"
                >
                  <FaYoutube size={18} />
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-[var(--on-media-bg)] text-[var(--on-media)] hover:bg-[var(--brand)] hover:text-[var(--button-primary-fg)] transition-all hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default MobileMenu;
