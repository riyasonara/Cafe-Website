/**
 * Local photograph paths for Velvet Roast.
 * All product/scene images are stored in /public/images/photos/.
 */

const photo = (name: string) => `/images/photos/${name}.jpg`;

export const SITE_URL = "https://velvetroast.com";

/** Last-resort fallback — real café interior photo, not an illustration */
export const IMAGE_FALLBACK = photo("interior");

export const OG_IMAGE = `${SITE_URL}${photo("og-share")}`;

export const IMAGES = {
  hero: photo("hero"),
  interior: photo("interior"),
  lounge: photo("lounge"),
  roasting: photo("roasting"),
  barista: photo("barista"),
  latte: photo("latte"),
  cappuccino: photo("cappuccino"),
  coldBrew: photo("cold-brew"),
  mocha: photo("mocha"),
  espresso: photo("espresso"),
  americano: photo("americano"),
  pastry: photo("croissant"),
  icedLatte: photo("iced-latte"),
  affogato: photo("affogato"),
  croissant: photo("croissant"),
  pancakes: photo("pancakes"),
  avocadoToast: photo("avocado-toast"),
  cheesecake: photo("cheesecake"),
  brownie: photo("brownie"),
  tiramisu: photo("tiramisu"),
  clubSandwich: photo("club-sandwich"),
  veggieSandwich: photo("veggie-sandwich"),
  greenTea: photo("green-tea"),
  masalaChai: photo("masala-chai"),
  earlGrey: photo("earl-grey"),
} as const;

export const PAGE_HERO_IMAGES = {
  menu: photo("hero-menu"),
  gallery: photo("hero-gallery"),
  about: photo("interior"),
  blog: photo("hero-blog"),
  events: photo("lounge"),
  contact: photo("hero-contact"),
  careers: photo("roasting"),
  faq: photo("hero-faq"),
  reservations: photo("interior"),
  testimonials: photo("hero-testimonials"),
  signatureDrinks: photo("hero-signature"),
} as const;

export const MENU_IMAGES = {
  espresso: IMAGES.espresso,
  americano: IMAGES.americano,
  cappuccino: IMAGES.cappuccino,
  latte: IMAGES.latte,
  mocha: IMAGES.mocha,
  icedLatte: IMAGES.icedLatte,
  coldBrew: IMAGES.coldBrew,
  affogato: IMAGES.affogato,
  greenTea: IMAGES.greenTea,
  masalaChai: IMAGES.masalaChai,
  earlGrey: IMAGES.earlGrey,
  croissant: IMAGES.croissant,
  pancakes: IMAGES.pancakes,
  avocadoToast: IMAGES.avocadoToast,
  cheesecake: IMAGES.cheesecake,
  brownie: IMAGES.brownie,
  tiramisu: IMAGES.tiramisu,
  clubSandwich: IMAGES.clubSandwich,
  veggieSandwich: IMAGES.veggieSandwich,
} as const;

export const GALLERY_IMAGES = {
  g01: photo("gallery-01"),
  g02: photo("gallery-02"),
  g03: photo("gallery-03"),
  g04: photo("gallery-04"),
  g05: photo("gallery-05"),
  g06: photo("gallery-06"),
  g07: photo("gallery-07"),
  g08: photo("gallery-08"),
  g09: photo("gallery-09"),
  g10: photo("gallery-10"),
  g11: photo("gallery-11"),
} as const;

export const AVATARS = {
  a01: photo("avatar-01"),
  a02: photo("avatar-02"),
  a03: photo("avatar-03"),
  a04: photo("avatar-04"),
  a05: photo("avatar-05"),
  a06: photo("avatar-06"),
  a07: photo("avatar-07"),
  a08: photo("avatar-08"),
} as const;

export const SIGNATURE_IMAGES = {
  velvet: photo("signature-velvet"),
  cold: photo("signature-cold"),
  mocha: photo("signature-mocha"),
  espresso: photo("signature-espresso"),
} as const;

export const BLOG_IMAGES = {
  espresso: photo("blog-espresso"),
  origin: photo("blog-origin"),
  morning: photo("blog-morning"),
  sustainable: photo("blog-sustainable"),
} as const;

export const EVENT_IMAGES = {
  latteArt: photo("event-latte-art"),
  cupping: photo("event-cupping"),
  liveMusic: photo("event-live-music"),
  brunch: photo("event-brunch"),
} as const;
