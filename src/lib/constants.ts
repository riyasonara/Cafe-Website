import type { NavLink } from "@/types";
import { CAFE_LOCATION } from "@/config/location";

export const SITE_NAME = "Velvet Roast";
export const SITE_TAGLINE = "Crafted Moments, Perfectly Brewed.";
export const SITE_URL = "https://velvetroast.com";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Signature Drinks", href: "/signature-drinks" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Events", href: "/events" },
  { label: "Reservations", href: "/reservations" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const CONTACT_INFO = {
  phone: CAFE_LOCATION.phone,
  email: CAFE_LOCATION.email,
  address: CAFE_LOCATION.address,
  mapEmbedUrl: CAFE_LOCATION.mapEmbedUrl,
  googleMapsUrl: CAFE_LOCATION.googleMapsUrl,
  coordinates: CAFE_LOCATION.coordinates,
  hours: CAFE_LOCATION.hours,
};

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/velvetroast",
  facebook: "https://facebook.com/velvetroast",
  twitter: "https://x.com/velvetroast",
  youtube: "https://youtube.com/@velvetroast",
  linkedin: "https://linkedin.com/company/velvetroast",
};

export const BRAND_COLORS = {
  coffee: "#1a0f0a",
  espresso: "#2c1810",
  caramel: "#c8965d",
  gold: "#d4a574",
  cream: "#faf5ef",
  warmGray: "#8b7e74",
  mocha: "#3d2b1f",
  latte: "#e8ddd3",
};
