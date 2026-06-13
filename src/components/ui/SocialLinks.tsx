"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const SOCIAL_ITEMS = [
  { key: "instagram", href: SOCIAL_LINKS.instagram, label: "Instagram", Icon: FaInstagram },
  { key: "facebook", href: SOCIAL_LINKS.facebook, label: "Facebook", Icon: FaFacebookF },
  { key: "twitter", href: SOCIAL_LINKS.twitter, label: "X (Twitter)", Icon: FaXTwitter },
  { key: "youtube", href: SOCIAL_LINKS.youtube, label: "YouTube", Icon: FaYoutube },
  { key: "linkedin", href: SOCIAL_LINKS.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
] as const;

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
  variant?: "footer" | "default";
}

export function SocialLinks({
  className,
  iconClassName,
  variant = "default",
}: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {SOCIAL_ITEMS.map(({ key, href, label, Icon }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={cn(
            "group flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300",
            variant === "footer"
              ? "border-[var(--footer-border)] bg-[var(--footer-surface)] text-[var(--footer-fg)] hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-[var(--button-primary-fg)] hover:shadow-lg"
              : "border-[var(--border-color)] bg-[var(--surface)] text-[var(--fg)] hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-[var(--button-primary-fg)] hover:shadow-md",
            iconClassName
          )}
        >
          <Icon size={16} className="transition-transform duration-300 group-hover:scale-110" />
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
